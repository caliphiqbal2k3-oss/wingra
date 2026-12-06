import asyncio,json
from playwright.async_api import async_playwright
URL='file:///home/claude/build/out/index.html'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'])
    ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,permissions=['camera','microphone'])
    pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)))
    pg.on('console',lambda m:errs.append('CONSOLE '+m.type+': '+m.text) if m.type=='error' else None)
    await pg.goto(URL); await pg.wait_for_timeout(600)
    await pg.evaluate('Welcome.close()'); await pg.wait_for_timeout(700)
    await pg.screenshot(path='/home/claude/build/shots/01_today.png')
    for r in ['airlines','english','listening','numbers','video','results']:
      await pg.evaluate(f"go('{r}')"); await pg.wait_for_timeout(250)
      await pg.screenshot(path=f'/home/claude/build/shots/02_{r}.png',full_page=False)
    # run every quiz type, answering via correct answers
    async def run_quiz(start_js,label,wrong_every=0):
      await pg.evaluate(start_js); await pg.wait_for_timeout(150)
      n=await pg.evaluate("U.quiz?U.quiz.cfg.questions.length:0")
      for i in range(n):
        q=await pg.evaluate("(()=>{const z=U.quiz,q=z.cfg.questions[z.i];return {kind:q.kind||'mc',a:q.a,o:q.o,q:q.q}})()")
        wrong = wrong_every and i%wrong_every==0
        if q['kind'] in ('num','text'):
          val = (q['a'][0] if isinstance(q['a'],list) else q['a'])
          if wrong: val = 'zzz' if q['kind']=='text' else (float(val)+7)
          await pg.fill('#qin',str(val)); await pg.click('[data-act="q-check"]')
        else:
          idx=q['a'] if not wrong else (q['a']+1)%len(q['o'])
          await pg.click(f'[data-act="q-pick"][data-i="{idx}"]')
        nx=await pg.query_selector('#qnext')
        if nx: await nx.click()
      res=await pg.evaluate("U.quiz&&U.quiz.res?{s:U.quiz.res.score,t:U.quiz.res.total,p:U.quiz.res.pct}:null")
      print(label,res)
      await pg.screenshot(path=f'/home/claude/build/shots/q_{label}.png')
      await pg.evaluate("U.quiz=null;render()")
    await run_quiz("go('english');ACT['read-test']()","reading")
    await run_quiz("grammarExam(0)","grammar0",wrong_every=4)
    await run_quiz("grammarExam(5)","grammar5")
    await run_quiz("wordsExam()","words")
    await run_quiz("mockExam()","mock",wrong_every=3)
    await run_quiz("go('listening');U.lis.clip=makeClip();U.lis.plays=1;ACT['lis-answer']()","listening",wrong_every=2)
    await run_quiz("go('numbers');numTopicQuiz(7)","num_zones")
    await run_quiz("numDrill()","num_drill")
    await run_quiz("numExam()","num_exam",wrong_every=5)
    await pg.evaluate("go('results')"); await pg.wait_for_timeout(300)
    await pg.screenshot(path='/home/claude/build/shots/03_results.png',full_page=True)
    await pg.evaluate("go('today')"); await pg.wait_for_timeout(300)
    await pg.screenshot(path='/home/claude/build/shots/04_today_after.png',full_page=True)
    print('ERRORS',errs[:20])
    await b.close()
asyncio.run(main())
