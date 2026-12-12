const assert=require("node:assert/strict")
const {chromium}=require(process.env.PW || 'C:/Users/ms/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright')
;(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true})
 const p=await b.newPage({viewport:{width:1440,height:900}, reducedMotion:"reduce"})
 p.setDefaultTimeout(7500)
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message.slice(0,90)))
 const loc=s=>p.locator(s).first()
 const click=s=>loc(s).click()
 const press=async s=>loc(s+'[aria-pressed=true]').waitFor({state:"attached"})
 const home=async()=>{await p.goto('http://localhost:3000/',{waitUntil:'domcontentloaded'});await loc('.movieCard').waitFor()}
 async function trailer(s){
  const target=await loc(s).getAttribute('href')
  const [popup]=await Promise.all([p.waitForEvent("popup",{timeout:13000}),click(s)])
  assert.equal(popup.url(),target)
  console.log('PASS trailer tab',s)
  await popup.close()
 }
 try{
  await home()
  await loc('.deck').waitFor()
  assert.equal(await loc('.deck').evaluate(e=>getComputedStyle(e).pointerEvents),'none')
  await p.waitForLoadState('networkidle',{timeout:5000}).catch(()=>{})
  await click('.controls > button')
  await press('.dots button:last-child')
  await click('.dots button:nth-child(2)')
  await press('.dots button:nth-child(2)')
  for(const dir of [1,-1]){
    const poster=loc('.sleeve[data-offset="'+dir+'"] button')
    const title=await poster.getAttribute('aria-label')
    const rect=await poster.boundingBox()
    await p.mouse.click(rect.x+rect.width*(dir===1?.76:.24),rect.y+rect.height*.5)
    await p.waitForTimeout(650)
    const active=await loc('.dots [aria-pressed=true]').getAttribute('aria-label')
    console.log(title===active?'PASS':'FAIL','neighbor poster',dir,title,active)
    if(title!==active)process.exitCode=1
  }
  await click('[data-fold]')
  await click('[data-fold]')
  assert.equal(await loc('[data-fold]').getAttribute('aria-expanded'),'true')
  console.log('PASS prev, dot, collapse/expand')
 for(const width of [375,1440]){
  const touch=width===375
  const p=await b.newPage({viewport:{width,height:880},hasTouch:touch,isMobile:touch})
  await p.goto('http://localhost:3000/',{waitUntil:'domcontentloaded'})
  await p.locator('.dots button').nth(2).click()
  await p.waitForTimeout(850)
  for(const dir of [1,-1]){
   const poster=p.locator('.sleeve[data-offset="'+dir+'"] button')
   const title=await poster.getAttribute('aria-label')
   const r=await poster.boundingBox()
   const x=r.x+r.width*(dir===1?.73:.27),y=r.y+r.height*.5
   if(touch)await p.touchscreen.tap(x,y)
   else {await p.mouse.move(x,y); await p.waitForTimeout(550);await p.mouse.click(x,y)}
   await p.waitForTimeout(850)
   const active=await p.locator('.dots [aria-pressed=true]').getAttribute('aria-label')
   console.log(width,dir,title,active,active===title?'PASS':'FAIL')
   assert.equal(active,title)
  }
  await p.close()
 }
  await trailer('.feature .glass')
  for(const selector of ['.sleeve[data-offset="0"] a','.feature .btn','.discovery .preview:first-child','.discovery .preview:last-child']){
   const href=await loc(selector).getAttribute('href')
   const params=new URL(href,p.url()).searchParams
   await click(selector)
   await loc('.back').waitFor()
   assert.equal(new URL(p.url()).searchParams.get('id'),params.get('id'))
   if(params.has('session'))await loc('.timeRow[aria-pressed=true]').waitFor()
   if(selector==='.feature .btn'){
    await trailer('article a.glass')
    await click('[aria-label="Кинотеатр"] button')
    await press('[aria-label="Кинотеатр"] button')
    await click('[aria-label="Кинотеатр"] button:nth-child(2)')
    await press('[aria-label="Кинотеатр"] button:nth-child(2)')
   }
   console.log('PASS',selector)
   await click('.back')
   await loc('.movieCard').waitFor()
  }
  await click('footer a[href="#catalog"]')
  await p.waitForURL('**/#catalog')
  await click('.filters .pills button:nth-child(2)')
  await click('.filters .pills button')
  await press('.filters .pills button')
  await loc('input[type=search]').fill('noSuchFilm555')
  await click('.notice .btn')
  assert.equal(await loc('input[type=search]').inputValue(),'')
  await click('[data-save]')
  await p.reload({waitUntil:'domcontentloaded'})
  await loc('[data-save][aria-pressed=true]').waitFor()
  await click('[data-favorites]')
  await click('[data-save]')
  await loc('.notice').waitFor()
  await click('button:has-text("Афиша")')
  await loc('.movieCard').waitFor()
  console.log('PASS footer, dates, reset empty results, persist/remove favorites, grid')
  for(const s of ['main a.btn','a.brand','header a[href="/"]:has-text("К афише")']){
   await click('a.ordersLink')
   await p.waitForURL('**/orders')
   await click(s)
   await loc('.movieCard').waitFor()
   console.log('PASS orders and home via',s)
  }
 }catch(e){console.log('error',String(e.stack).slice(0,580),p.url(),await p.locator('a').evaluateAll(all=>all.slice(0,3).map(a=>[a.className,a.innerText.slice(0,20)])));process.exitCode=1}
 finally{console.log('runtime errors',errors);await b.close()}
})()