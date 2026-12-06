import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await (await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2)).new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/build/out/index.html'); await pg.wait_for_timeout(300)
    await pg.evaluate("""(()=>{S.start=dkey(new Date(Date.now()-9*864e5));['reading','grammar','vocab','listening','numbers'].forEach((s,i)=>{for(let d=9;d>=0;d--){const to=10;S.att.push({t:Date.now()-d*864e5+i,d:dkey(new Date(Date.now()-d*864e5)),s,sc:Math.min(10,3+Math.round((9-d)*0.6)+(i%2)),to})}});save();go('results')})()""")
    await pg.wait_for_timeout(300)
    await pg.evaluate("document.querySelector('#main').scrollTop=880"); await pg.wait_for_timeout(200)
    await pg.screenshot(path='/home/claude/build/shots/r2.png')
    await pg.set_viewport_size({'width':1280,'height':820}); await pg.wait_for_timeout(200)
    await pg.evaluate("document.querySelector('#main').scrollTop=0"); await pg.screenshot(path='/home/claude/build/shots/d3.png')
    # stress: 300 generated questions per generator; check mc has exactly one correct option & no dup options; num answers finite
    bad=await pg.evaluate("""(()=>{const bad=[];for(let k=0;k<300;k++){const r=fresh();
      NUM.forEach(T=>{const q=T.gen(r);if(q.kind==='num'){if(!isFinite(q.a))bad.push(['num',T.id,q.q])}else{if(q.o.length<3||new Set(q.o).size!==q.o.length||q.a<0)bad.push(['mc',T.id,q.q,q.o])}});
      Object.keys(GGEN).forEach(g=>{const q=GGEN[g](r);if(q.o.length<3||new Set(q.o.map(x=>x.toLowerCase())).size!==q.o.length||q.a<0)bad.push(['g',g,q.q,q.o])});
      PASSAGES.forEach((P,i)=>{const p=P(r);p.qs.forEach(q=>{if(q.o.length<3||new Set(q.o).size!==q.o.length||q.a<0)bad.push(['p',i,q.q,q.o])})});
      CLIPS.forEach((C,i)=>{const c=C(r);c.qs.forEach(q=>{if(q.o.length<3||new Set(q.o).size!==q.o.length||q.a<0)bad.push(['c',i,q.q,q.o])})});}
      GRAMMAR.forEach(L=>L.qs.forEach(q=>{if(q[2]<0||q[2]>=q[1].length)bad.push(['gr',L.id,q[0]])}));return bad.slice(0,15).concat([bad.length])})()""")
    print('generator problems',bad)
    print('errs',errs)
    await b.close()
asyncio.run(main())
