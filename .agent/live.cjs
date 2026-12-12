const assert = require('node:assert/strict')
const { chromium }=require(process.env.PW || 'C:/Users/ms/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright')
;(async()=>{
const b=await chromium.launch({channel:'msedge',headless:true})
try {
  const p=await b.newPage({viewport:{width:1536,height:900}})
  const errors=[]
  p.on("pageerror", e=>errors.push(e.message.slice(0,80)))
  p.setDefaultTimeout(8000)
  const go=path=>p.goto("http://localhost:3000"+path,{waitUntil:'domcontentloaded'})
  async function language(lang){
    await p.locator('.locale [role=combobox]').click()
    await p.getByRole('option',{name:lang==='tg'?'TJ':lang.toUpperCase(),exact:true}).click()
    await p.locator('html[lang="'+lang+'"]').waitFor()
  }
  const shot=async n=>{await p.waitForTimeout(750);await p.screenshot({path:'.agent/'+n+'.jpg',quality:90})}
  await go('/')
  await p.locator('.feature').waitFor()
  assert.equal(await p.locator('a[href*="/login"]').count(),0)
  await p.waitForFunction(()=>Array.from(document.querySelectorAll('.feature img,.movieCard img')).slice(0,15).every(i=>i.complete),null,{timeout:15000})
  await shot('live')
  for(const width of [1280,1024,768,375,320]){
    await p.setViewportSize({width,height:850})
    await p.waitForTimeout(730)
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+width)
    if(width===375)await shot('live-phone')
  }
  for(const lang of ['en','tg','ru']) {
    await language(lang)
    assert.equal(p.url(),'http://localhost:3000/')
    for(let i=0;i<5;i++) {
      await p.click('[data-next]')
      await p.waitForTimeout(130)
      const fits=await p.evaluate(()=>document.querySelector('.actions').getBoundingClientRect().bottom <= document.querySelector('.feature').getBoundingClientRect().bottom + 1)
      if(!fits)console.log('overlap',lang,await p.locator('.feature h1').textContent())
    }
  }
  await p.setViewportSize({width:1440,height:938})
  await p.click('[data-schedule]')
  await p.locator('.showLine').first().waitFor()
  await p.locator('.pills button').nth(1).click()
  for(const i of [0,1]){
    const trigger=p.locator('.filters [role=combobox]').nth(i)
    await trigger.click()
    const list=p.getByRole('listbox')
    const option=list.getByRole('option').nth(1)
    const value=await option.innerText()
    await option.click()
    await list.waitFor({state:'hidden'})
    assert.equal((await trigger.innerText()).trim(),value.trim())
  }
  await p.waitForTimeout(650)
  await shot('schedule')
  await p.locator('.showLine').first().click()
  await p.locator('.timeRow[aria-pressed=true]').waitFor()
  await p.locator('button[aria-label^="Ряд"]:enabled').first().click()
  const orig=p.url()
  await language('en')
  assert.equal(p.url(),orig)
  assert(await p.locator('button[aria-pressed=true][aria-label^="Row"]').count())
  await language('ru')
  await p.locator('button[aria-pressed=true][aria-label^="Ряд"]').first().evaluate(e=>e.scrollIntoView({block:"center"}))
  await shot("theater")
  await p.click('.back')
  await p.locator('.showLine').first().waitFor()
  await go('/login')
  await p.locator('[name=code]').waitFor()
  assert.deepEqual(errors,[])
  console.log('PASS live 320–1536, nav hidden, login direct, slider, schedule, filters, language with selection, back')
}finally{await b.close()}
})()