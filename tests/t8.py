import asyncio
from playwright.async_api import async_playwright
OUT='/home/claude/build/shots/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    for scheme in ['light','dark']:
      ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,color_scheme=scheme)
      pg=await ctx.new_page(); errs=[]
      pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto('file:///home/claude/build/out/index.html'); await pg.wait_for_timeout(1500)
      await pg.screenshot(path=OUT+f'w_{scheme}_welcome.png')
      if scheme=='light':
        # swipe up on Go
        bb=await pg.locator('#go-b').bounding_box(); x=bb['x']+bb['width']/2; y=bb['y']+bb['height']/2
        await pg.mouse.move(x,y); await pg.mouse.down(); await pg.mouse.move(x,y-60,steps=5); await pg.mouse.move(x,y-120,steps=5); await pg.mouse.up()
      else:
        await pg.click('#go-b')
      await pg.wait_for_timeout(800)
      print(scheme,'welcome gone',await pg.evaluate("!document.querySelector('.welcome')"))
      await pg.evaluate("S.name='Awais';save();render()"); await pg.wait_for_timeout(200)
      await pg.screenshot(path=OUT+f'w_{scheme}_today.png')
      await pg.evaluate("document.querySelector('#main').scrollTop=700"); await pg.wait_for_timeout(150)
      await pg.screenshot(path=OUT+f'w_{scheme}_today2.png')
      for r in ['airlines','english','video','writing','results','listening']:
        await pg.evaluate(f"go('{r}')"); await pg.wait_for_timeout(250)
        await pg.screenshot(path=OUT+f'w_{scheme}_{r}.png')
      await pg.evaluate("go('airlines');U.air.open='emirates';render()"); await pg.wait_for_timeout(250)
      await pg.screenshot(path=OUT+f'w_{scheme}_airdetail.png')
      print(scheme,'errs',errs)
      await ctx.close()
    await b.close()
asyncio.run(main())
