import asyncio,json,base64,struct,math
from playwright.async_api import async_playwright
pcm=b''.join(struct.pack('<h',int(8000*math.sin(i/12))) for i in range(24000))
B64=base64.b64encode(pcm).decode()
WRI={"readable":True,"transcript":"My name is Awais. I am from Pakistan and I live in Sharjah. I studys mass comunication at univercity. I like helping peoples and travel.",
 "spelling_list":[{"wrong":"comunication","right":"communication"},{"wrong":"univercity","right":"university"},{"wrong":"aeroplane","right":"airplane"}],
 "grammar_list":[{"wrong":"I studys","right":"I study","rule":"With I, the verb has no -s."},{"wrong":"helping peoples","right":"helping people","rule":"People is already plural."}],
 "corrected":"My name is Awais. I am from Pakistan and I live in Sharjah. I study mass communication at university. I like helping people and travelling.",
 "answered":"partly","answer_note":"You did not say one thing you enjoy in detail.","task":3,"grammar":2,"spelling":2,"vocab":3,"organisation":3,"hand":4,
 "better_words":[{"word":"like","better":"enjoy"}],"good":["Clear sentences."],"top":["Check verbs after I.","Learn university and communication.","Add one more detail."],"level":"A2","model":"My name is Awais..."}
SHIM="""
window.__calls=[];
window.Capacitor={isNativePlatform:()=>true,Plugins:{
 TextToSpeech:{speak:o=>{__calls.push(['speak',o.text.slice(0,24),o.lang,o.voice]);return new Promise(r=>setTimeout(r,20))},stop:()=>Promise.resolve(),
   getSupportedVoices:()=>Promise.resolve({voices:[{name:'en-us-x-net-network',lang:'en-US',localService:false},{name:'en-us-x-sfg-local',lang:'en-US',localService:true},{name:'en-gb-x-gba-local',lang:'en-GB',localService:true},{name:'de-x',lang:'de-DE',localService:true}]})},
 LocalNotifications:{requestPermissions:()=>Promise.resolve({display:'granted'}),getPending:()=>Promise.resolve({notifications:[]}),cancel:()=>Promise.resolve(),schedule:()=>Promise.resolve()}}};
localStorage.setItem('acc.gkey','AIzaFAKEKEYFAKEKEYFAKEKEYFAKEKEY123');
"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2)
    await ctx.add_init_script(SHIM)
    reqs=[]
    async def gem(route):
      body=json.loads(route.request.post_data); url=route.request.url; reqs.append(url.split('/models/')[1].split(':')[0])
      gc=body.get('generationConfig',{})
      if 'responseModalities' in gc:
        await route.fulfill(status=200,content_type='application/json',body=json.dumps({"candidates":[{"content":{"parts":[{"inlineData":{"mimeType":"audio/L16;codec=pcm;rate=24000","data":B64}}]}}]})); return
      parts=body['contents'][0]['parts']; txt=parts[0]['text']
      kinds=[x['inline_data']['mime_type'] for x in parts[1:]]
      reqs.append('media:'+','.join(kinds))
      if 'handwritten' in txt or 'wrote an answer by hand' in txt: out=WRI
      elif '"ok":true' in txt: out={"ok":True}
      else: out={"said":"My name is Awais","content":3,"english":2,"voice":3,"smile":2,"eye":3,"posture":4,"look":4,"notes":{},"fixes":[["I am agree","I agree"]],"top":["Smile more"],"good":["Clear voice"],"model":"..."}
      await route.fulfill(status=200,content_type='application/json',body=json.dumps({"candidates":[{"content":{"parts":[{"text":json.dumps(out)}]}}]}))
    await ctx.route('**/generativelanguage.googleapis.com/**',gem)
    pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/build/out/index.html'); await pg.wait_for_timeout(600)
    await pg.evaluate('Welcome.close()'); await pg.wait_for_timeout(700)
    print('ai on',await pg.evaluate("AI.on"),'gem',await pg.evaluate("AI.gem"),'natV',await pg.evaluate("Voice.natV.map(v=>v.name)"))
    await pg.screenshot(path='/home/claude/build/shots/n2_today.png',full_page=False)
    # writing
    await pg.evaluate("go('writing')"); await pg.wait_for_timeout(200)
    await pg.screenshot(path='/home/claude/build/shots/n3_writing.png')
    await pg.set_input_files('#wfile-any','/home/claude/tests/page.jpg'); await pg.wait_for_timeout(800)
    await pg.click('#wri-mark'); await pg.wait_for_timeout(1500)
    print('writing marked',await pg.evaluate("U.wri.res&&{pct:wPct({ai:U.wri.res.a}),spell:U.wri.res.a.spell.map(x=>x.wrong),gram:U.wri.res.a.gram.length,words:U.wri.res.a.words}"))
    await pg.evaluate("document.querySelector('#wri-out').scrollIntoView()"); await pg.wait_for_timeout(200)
    await pg.screenshot(path='/home/claude/build/shots/n4_wresult.png')
    await pg.click('[data-act="wri-save"]'); await pg.wait_for_timeout(800)
    print('saved writing',await pg.evaluate("({n:S.wri.length,pages:S.wri[0].pages,att:S.att.filter(a=>a.s==='writing').length})"))
    # listening with natural voice
    await pg.evaluate("go('listening')"); await pg.wait_for_timeout(200)
    await pg.click('[data-act="lis-along"]'); await pg.wait_for_timeout(100)
    await pg.click('[data-act="lis-new"]'); await pg.wait_for_timeout(2500)
    print('lis plays',await pg.evaluate("U.lis.plays"),'audioUrl',await pg.evaluate("!!(U.lis.clip&&U.lis.clip.audioUrl)"))
    await pg.screenshot(path='/home/claude/build/shots/n5_lis.png')
    # device voice path (turn off AI voice)
    await pg.evaluate("S.set.aivoice=false;U.lis.clip=null;render()"); await pg.click('[data-act="lis-new"]'); await pg.wait_for_timeout(1500)
    print('device voice plays',await pg.evaluate("U.lis.plays"))
    # settings
    await pg.evaluate("ACT.settings()"); await pg.wait_for_timeout(200)
    await pg.click('[data-act="key-test"]'); await pg.wait_for_timeout(500)
    print('key test',await pg.evaluate("document.querySelector('#key-out').innerText"))
    await pg.screenshot(path='/home/claude/build/shots/n6_settings.png')
    await pg.evaluate("closeSheet();go('airlines')"); await pg.wait_for_timeout(200)
    await pg.screenshot(path='/home/claude/build/shots/n7_air.png')
    await pg.evaluate("go('results')"); await pg.wait_for_timeout(200)
    await pg.screenshot(path='/home/claude/build/shots/n8_res.png')
    print('models called',reqs[:12])
    print('speak calls',json.loads(await pg.evaluate("JSON.stringify(__calls.slice(0,6))")))
    print('errs',errs)
    await b.close()
asyncio.run(main())
