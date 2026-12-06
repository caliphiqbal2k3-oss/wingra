import asyncio,json
from playwright.async_api import async_playwright
OUT='/home/claude/build/shots/'
SHIM="""window.__back=null;window.__min=0;window.Capacitor={isNativePlatform:()=>true,Plugins:{
 App:{addListener:(n,f)=>{if(n==='backButton')window.__back=f;return Promise.resolve({remove(){}})},minimizeApp:()=>{window.__min++;return Promise.resolve()}},
 AppLauncher:{openUrl:()=>Promise.resolve({completed:true})},
 TextToSpeech:{speak:()=>Promise.resolve(),stop:()=>Promise.resolve(),getSupportedVoices:()=>Promise.resolve({voices:[]})},
 LocalNotifications:{requestPermissions:()=>Promise.resolve({display:'granted'}),getPending:()=>Promise.resolve({notifications:[]}),cancel:()=>Promise.resolve(),schedule:()=>Promise.resolve()}}};"""
SEED="""(()=>{S.name='Awais';S.start=dkey(new Date(Date.now()-9*864e5));const secs=['reading','grammar','vocab','listening','numbers','writing','video'];
 for(let d=9;d>=0;d--){if(d===4)continue;const k=dkey(new Date(Date.now()-d*864e5));secs.forEach((s,i)=>{const to=s==='video'||s==='writing'?100:10;
  const base=.38+.05*(9-d)+(i%3)*.06;S.att.push({t:Date.now()-d*864e5+i*1000,d:k,s,sc:Math.min(to,Math.round(to*base)),to})})}save();render()})()"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for scheme in ['light','dark']:
      ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,color_scheme=scheme);await ctx.add_init_script(SHIM)
      pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto('file:///home/claude/capapp/www/index.html');await pg.wait_for_timeout(700)
      w1=await pg.evaluate("!!document.querySelector('.welcome')")
      await pg.click('#go-b');await pg.wait_for_timeout(800)
      await pg.evaluate(SEED);await pg.wait_for_timeout(200)
      # reload: welcome must show again (every launch)
      await pg.reload();await pg.wait_for_timeout(700);w2=await pg.evaluate("!!document.querySelector('.welcome')")
      await pg.screenshot(path=OUT+f'x_{scheme}_welcome.png')
      await pg.click('#go-b');await pg.wait_for_timeout(1000)
      await pg.screenshot(path=OUT+f'x_{scheme}_today.png')
      if scheme=='light':
        # back button journey
        await pg.click('.nav--bottom a[data-r="airlines"]');await pg.wait_for_timeout(600)
        await pg.click('.ac[data-id="etihad"]');await pg.wait_for_timeout(600)
        await pg.click('.nav--bottom a[data-r="results"]');await pg.wait_for_timeout(900)
        await pg.screenshot(path=OUT+'x_light_results.png')
        await pg.evaluate("document.querySelector('#main').scrollTop=620");await pg.wait_for_timeout(200)
        await pg.screenshot(path=OUT+'x_light_results2.png')
        await pg.evaluate("document.querySelector('#main').scrollTop=1250");await pg.wait_for_timeout(200)
        await pg.screenshot(path=OUT+'x_light_results3.png')
        trail=[]
        for i in range(5):
          await pg.evaluate("__back()");await pg.wait_for_timeout(600)
          trail.append(await pg.evaluate("U.route+(U.air.open?':'+U.air.open:'')"))
        print('back trail',trail,'minimized',await pg.evaluate('__min'))
        await pg.click('.nav--bottom a[data-r="settings"]');await pg.wait_for_timeout(700)
        await pg.screenshot(path=OUT+'x_light_settings.png')
        await pg.evaluate("go('english')");await pg.wait_for_timeout(700);await pg.evaluate("Quiz.start({title:'t',questions:[{q:'a',o:['x','y'],a:0}]})");await pg.wait_for_timeout(300)
        await pg.evaluate("__back()");await pg.wait_for_timeout(200);q1=await pg.evaluate("!!(U.quiz&&U.quiz.exit)")
        await pg.evaluate("__back()");await pg.wait_for_timeout(200);q2=await pg.evaluate("!U.quiz")
        print('quiz back: asks first',q1,'then leaves',q2)
        await pg.evaluate("go('today')");await pg.wait_for_timeout(600);await pg.click('.hello');await pg.wait_for_timeout(500)
      else:
        await pg.evaluate("go('results')");await pg.wait_for_timeout(900)
        await pg.screenshot(path=OUT+'x_dark_results.png')
      print(scheme,'welcome first',w1,'again on reopen',w2,'errs',errs)
      await ctx.close()
    await b.close()
asyncio.run(main())
