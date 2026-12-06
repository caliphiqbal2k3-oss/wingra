import asyncio,json
from playwright.async_api import async_playwright
SHIM=open('/home/claude/tests/t10.py').read().split('SHIM="""')[1].split('"""')[0]
SEED=open('/home/claude/tests/t10.py').read().split('SEED="""')[1].split('"""')[0]
DET="""(()=>{const out=[];const B=/\\b(card|note|ph|plan|prog|gpills|frost|skills|tblwrap|list|acc-card|rep-hero|carousel|banner|tile|box|panel|sheet__|review|spell|score)\\b/;
 document.querySelectorAll('#view *, .sheet *').forEach(e=>{const p=e.previousElementSibling;if(!p||!e.offsetHeight||!p.offsetHeight)return;
  if(!B.test(e.className&&e.className.baseVal===undefined?e.className:'')||!B.test(p.className&&p.className.baseVal===undefined?p.className:''))return;
  const a=p.getBoundingClientRect(),b=e.getBoundingClientRect();if(Math.abs(a.left-b.left)>30)return;const g=b.top-a.bottom;
  if(g<6&&g>-2)out.push((e.parentElement.id?'#'+e.parentElement.id:e.parentElement.className)+' :: '+p.className+' -> '+e.className+' gap '+g.toFixed(0))});return out})()"""
FAKE="""wriCard(cleanW({transcript:'I like crative work, I like listing the story of them and I enjoy to do it.',spelling_list:[{wrong:'crative',right:'creative'}],grammar_list:[{wrong:'listing the story of them',right:'listen to their stories',rule:'r'}],answered:'yes',task:4,grammar:3,spelling:3,vocab:4,organisation:4,hand:5,better_words:[{word:'do',better:'create'}],good:['Neat handwriting.'],top:['one','two'],level:'B1',model:'Model.'},''),{lvl:1,q:'Q'})"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=await b.new_context(viewport={'width':390,'height':844});await ctx.add_init_script(SHIM)
    pg=await ctx.new_page();await pg.goto('file:///home/claude/capapp/www/index.html');await pg.wait_for_timeout(500);await pg.evaluate('Welcome.close()');await pg.evaluate(SEED)
    steps=[('today',''),('airlines',''),('airlines-detail',"U.air.open='emirates';render()"),('english',''),('english-tests',"U.eng.tab='tests';render()"),('english-course',"U.eng.tab='course';render()"),
      ('listening',''),('numbers',''),('numbers-topic',"U.num.open=0;render()"),('video',''),('writing',''),('writing-result',"U.wri.mode='today';render();document.querySelector('#wri-out')&&(document.querySelector('#wri-out').innerHTML="+FAKE+")"),('results',''),('settings','')]
    for name,js in steps:
      r=name.split('-')[0]
      await pg.evaluate(f"go('{r}')");await pg.wait_for_timeout(500)
      if js:
        try: await pg.evaluate(js)
        except Exception as e: print(name,'ERR',str(e)[:80])
        await pg.wait_for_timeout(300)
      res=await pg.evaluate(DET)
      print(name,len(res));[print('   ',x) for x in sorted(set(res))]
    await b.close()
asyncio.run(main())
