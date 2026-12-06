// @ts-nocheck
/* WINGRA reminders (adapted from AEKSION) (Web Push + reminder rules). No secrets in this file. */
const enc = new TextEncoder();
const b64u = (buf) => { const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = (s) => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const r = atob(s); const o = new Uint8Array(r.length); for (let i = 0; i < r.length; i++) o[i] = r.charCodeAt(i); return o; };
const cat = (...a) => { let n = 0; a.forEach((x) => n += x.length); const o = new Uint8Array(n); let p = 0; a.forEach((x) => { o.set(x, p); p += x.length; }); return o; };
async function hkdf(salt, ikm, info, len) { const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']); return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8)); }

// RFC 8291 (aes128gcm) encryption of a payload for one browser subscription.
async function encryptPayload(sub, text) {
  const uaPub = unb64u(sub.p256dh), auth = unb64u(sub.auth);
  const eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const secret = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, eph.privateKey, 256));
  const ikm = await hkdf(auth, secret, cat(enc.encode('WebPush: info\0'), uaPub, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, cat(enc.encode(text), new Uint8Array([2]))));
  return cat(salt, new Uint8Array([0, 0, 16, 0, 65]), asPub, ct);
}

// VAPID (RFC 8292) header value.
async function vapidHeader(endpoint, env, nowSec) {
  const pub = unb64u(env.VAPID_PUBLIC);
  const jwk = { kty: 'EC', crv: 'P-256', x: b64u(pub.slice(1, 33)), y: b64u(pub.slice(33, 65)), d: env.VAPID_PRIVATE };
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const head = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const claims = b64u(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: (nowSec || Math.floor(Date.now() / 1000)) + 12 * 3600, sub: env.VAPID_SUBJECT || 'mailto:admin@example.com' })));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(head + '.' + claims)));
  return 'vapid t=' + head + '.' + claims + '.' + b64u(sig) + ', k=' + env.VAPID_PUBLIC;
}

// Sends one push. Returns the HTTP status (404/410 mean the subscription is dead).
async function sendPush(sub, payload, env, fetchFn) {
  const body = await encryptPayload(sub, JSON.stringify(payload));
  const r = await (fetchFn || fetch)(sub.endpoint, { method: 'POST', headers: { Authorization: await vapidHeader(sub.endpoint, env), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '86400', Urgency: 'normal' }, body });
  return r.status;
}


/* ---------------- WINGRA reminder rules ----------------
   Runs every 15 minutes (from the database timer) or when the app asks for a test.
   First reminder at the chosen time, second one 2 hours later, only if today's tasks are not all done. */
import { createClient } from "npm:@supabase/supabase-js@2";
const VAPID = { get VAPID_PRIVATE() { return Deno.env.get('VAPID_PRIVATE'); }, VAPID_PUBLIC: 'BPPYkYcLTmh65eez6_iTotCRSuHwr5Zht_GlP0XCHT3qxjSw9j-hK5CrrZVI4XHYxqI8IGUkSAc3-ZnDxRoiepk', VAPID_SUBJECT: 'mailto:khalifaiqbal185@gmail.com' };
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const J = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { ...CORS, 'Content-Type': 'application/json' } });
function local(now, tz) {
  let f; try { f = new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); }
  catch (e) { f = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); }
  const p = {}; f.formatToParts(now).forEach((x) => { p[x.type] = x.value; });
  return { date: p.year + '-' + p.month + '-' + p.day, mins: (+p.hour) * 60 + (+p.minute) };
}
function message(left, total, second) {
  const t = left === total ? 'Today’s training is waiting' : left + ' of ' + total + ' tasks left today';
  return { title: 'WINGRA', body: second ? t + '. Still time to keep your streak ✈️' : t + '. Keep your streak going ✈️', tag: 'wingra-daily', url: './' };
}
let lastNotes = [];
async function deliver(admin, uid, payload) {
  const subs = await admin.from('push_subs').select('*').eq('user_id', uid); let sent = 0; const notes = [];
  if (!VAPID.VAPID_PRIVATE) notes.push('VAPID_PRIVATE secret is missing');
  if (subs.error) notes.push('db ' + subs.error.message);
  if (!subs.error && !(subs.data || []).length) notes.push('no phone registered');
  for (const s of subs.data || []) {
    try { const st = await sendPush(s, payload, VAPID); notes.push('status ' + st); console.log('push', st);
      if (st === 404 || st === 410) await admin.from('push_subs').delete().eq('id', s.id); else if (st >= 200 && st < 300) sent++; }
    catch (e) { notes.push('error ' + String(e && e.message || e)); console.error('push error', e); }
  }
  lastNotes = notes;
  return sent;
}
async function runAll(admin, now) {
  const prefs = await admin.from('push_prefs').select('*').eq('active', true); if (prefs.error) throw prefs.error; let total = 0;
  for (const p of prefs.data || []) {
    const L = local(now, p.tz), hm = String(p.remind || '19:00').split(':'), at = (+hm[0]) * 60 + (+hm[1] || 0);
    const firstDue = L.mins >= at && p.first_sent !== L.date, secondDue = L.mins >= at + 120 && p.second_sent !== L.date && p.first_sent === L.date;
    if (!firstDue && !secondDue) continue;
    const pr = await admin.from('progress').select('data').eq('user_id', p.user_id).maybeSingle();
    const td = pr.data && pr.data.data && pr.data.data.today, tot = (td && td.total) || 6, done = td && td.d === L.date ? (td.done || 0) : 0;
    const upd = firstDue ? { first_sent: L.date } : { second_sent: L.date };
    if (done >= tot) { await admin.from('push_prefs').update(firstDue ? { first_sent: L.date, second_sent: L.date } : upd).eq('user_id', p.user_id); continue; }
    total += await deliver(admin, p.user_id, message(tot - done, tot, !firstDue));
    await admin.from('push_prefs').update(upd).eq('user_id', p.user_id);
  }
  return { ok: true, sent: total };
}
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return J({ ok: true });
  try {
    let sk = ''; try { const ks = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}'); sk = ks.default || Object.values(ks)[0] || ''; } catch (e) {}
    const admin = createClient(Deno.env.get('SUPABASE_URL'), sk || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false, autoRefreshToken: false } });
    let body = {}; try { body = await req.json(); } catch (e) {}
    if (body && body.test) {
      const tok = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
      const u = await admin.auth.getUser(tok); if (u.error || !u.data.user) return J({ error: 'sign in' }, 401);
      const sent = await deliver(admin, u.data.user.id, { title: 'WINGRA', body: 'Test notification. Reminders are working ✈️', tag: 'wingra-test', url: './' });
      return J({ ok: true, sent, notes: lastNotes });
    }
    return J(await runAll(admin, new Date()));
  } catch (e) { return J({ error: String(e && e.message || e) }, 500); }
});
