import asyncio,json
from playwright.async_api import async_playwright
SHIM="""window.__opened=[];window.Capacitor={isNativePlatform:()=>true,Plugins:{AppLauncher:{openUrl:o=>{__opened.push(o.url);return Promise.resolve({completed:true})}},
 TextToSpeech:{speak:()=>Promise.resolve(),stop:()=>Promise.resolve(),getSupportedVoices:()=>Promise.resolve({voices:[]})},
 LocalNotifications:{requestPermissions:()=>Promise.resolve({display:'granted'}),getPending:()=>Promise.resolve({notifications:[]}),cancel:()=>Promise.resolve(),schedule:()=>Promise.resolve()}}};"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=await b.new_context(viewport={'width':390,'height':844});await ctx.add_init_script(SHIM)
    pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/capapp/www/index.html');await pg.wait_for_timeout(500)
    await pg.evaluate('Welcome.close()');await pg.wait_for_timeout(700)
    await pg.evaluate('ACT.settings()');await pg.wait_for_timeout(200)
    await pg.click('text=Get the newest version');await pg.wait_for_timeout(300)
    await pg.evaluate("closeSheet();go('airlines');U.air.open='etihad';render()");await pg.wait_for_timeout(200)
    await pg.click('text=Open the official careers page');await pg.wait_for_timeout(300)
    print('opened',await pg.evaluate('__opened'),'url still app:',pg.url.startswith('file:'),'errs',errs)
    await b.close()
asyncio.run(main())
