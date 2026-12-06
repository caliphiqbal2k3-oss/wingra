import asyncio,glob,os
from playwright.async_api import async_playwright
SEED=open('/home/claude/tests/t10.py').read().split('SEED="""')[1].split('"""')[0]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,record_video_dir='/home/claude/demo',record_video_size={'width':390,'height':844})
    pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/capapp/www/index.html');await pg.wait_for_timeout(600)
    await pg.evaluate("Welcome.close()");await pg.evaluate(SEED);await pg.wait_for_timeout(300)
    await pg.reload();await pg.wait_for_timeout(1500);await pg.click('#go-b');await pg.wait_for_timeout(1400)
    for r in ['airlines','english','results']:
      await pg.click(f'.nav--bottom a[data-r="{r}"]');await pg.wait_for_timeout(1700)
    for i in [3,1,5]:
      await pg.evaluate("document.querySelector('#repchart').scrollIntoView({block:'center'})");await pg.wait_for_timeout(300)
      await pg.click(f'.wday[data-i="{i}"]');await pg.wait_for_timeout(700)
    await pg.click('.nav--bottom a[data-r="today"]');await pg.wait_for_timeout(1500)
    await pg.evaluate("document.querySelector('#main').scrollTop=420");await pg.wait_for_timeout(600)
    await pg.click('.plan__row >> nth=1');await pg.wait_for_timeout(1800)
    print('errs',errs);await ctx.close();await b.close()
asyncio.run(main())
