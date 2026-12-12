// From D:/next after a production build: node .agent/experience.cjs
const fs = require("node:fs")
const path = require("node:path")
const assert = require("node:assert/strict")
const { spawn } = require("node:child_process")
const { randomUUID } = require("node:crypto")
const { chromium } = require(process.env.PW || "C:/Users/ms/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright")

const backend = "D:/bekend/src"
const tmp = path.join(require("node:os").tmpdir(), randomUUID() + ".json")
const data = JSON.parse(fs.readFileSync(path.join(backend, "nodes.json"), "utf8"))
data[0].fixtureId = randomUUID()
const fixture = JSON.stringify(data)
const children = []
const errors = []
let browser, page
const shot = name => page.screenshot({ path: path.join(__dirname, "experience-" + name + ".jpg"), quality: 88 })
const first = selector => page.locator(selector).first()
const sharp = require("sharp")

async function start(args, env, url) {
  const child = spawn(process.execPath, args, {
    cwd: path.dirname(__dirname), env, windowsHide: true, stdio: "ignore",
  })
  children.push(child)
  for (let i = 0; i < 90; ++i) {
    assert.equal(child.exitCode, null, "Test process exited for " + url)
    const response = await fetch(url, { signal: AbortSignal.timeout(3000) }).catch(() => null)
    if (response?.ok) {
      await response.body.cancel()
      return
    }
    await new Promise(resolve => setTimeout(resolve, 150))
  }
  throw Error("Failed to start " + url)
}

async function width() {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Horizontal overflow")
  assert(await first(".frame").evaluate(el => el.getBoundingClientRect().width <= innerWidth + 1))
}


// Compare actual rendered frames without relying on WebGL drawing buffer preservation.
async function frame(canvas) {
  const pixels = await sharp(await canvas.screenshot()).resize(96,54).greyscale().raw().toBuffer()
  assert(Math.max(...pixels) - Math.min(...pixels) > 20, "Blank viewer")
  return pixels
}

function delta(a,b) {
  return a.reduce((sum,value,i) => sum + Math.abs(value-b[i]),0) / a.length
}

async function drag(canvas, mobile, reverse = false) {
  const {x,y,width,height} = await canvas.boundingBox()
  const point = i => ({x:x+width*(0.28+(reverse ? 12-i : i)*0.035),y:y+height*0.48})
  if (mobile) {
    const input = await page.context().newCDPSession(page)
    const send = (type,touchPoints) => input.send("Input.dispatchTouchEvent",{type,touchPoints})
    await send("touchStart",[point(0)])
    for (let i=1; i<=12; ++i) await send("touchMove",[point(i)])
    await send("touchEnd",[])
    await input.detach()
  } else {
    await page.mouse.move(point(0).x,point(0).y)
    await page.mouse.down()
    await page.mouse.move(point(12).x,point(12).y,{steps:12})
    await page.mouse.up()
  }
}

async function check(base,mobile) {
  const label = mobile ? "mobile" : "desktop"
  page = await browser.newPage({
    viewport: mobile ? {width:375,height:812} : {width:1400,height:1024},
    isMobile:mobile,hasTouch:mobile,reducedMotion:"no-preference",
  })
  page.on("pageerror",e => errors.push(e.message.slice(0,180)))
  page.on("console",msg => {
    if (msg.type() === "error" && (!msg.location().url || msg.location().url.startsWith(base))) errors.push(msg.text().slice(0,180))
  })
  page.setDefaultTimeout(12000)
  await page.goto(base+"/?id=1",{waitUntil:"domcontentloaded"})
  const shows = page.locator(".timeRow:not(:disabled)")
  const viewer = page.locator("section[data-viewer]")
  const canvas = viewer.locator("canvas").first()
  const turn = () => mobile ? canvas.tap() : canvas.click()
  const spinning = active => page.locator('section[data-viewer][data-spinning="'+active+'"]').waitFor()
  const reset = first("[data-reset-view]")
  const mode = first("[data-view-mode]")
  const buy = page.getByRole("button",{name:"Забронировать",exact:true})
  const seats = page.locator('button[aria-label^="Ряд "][aria-pressed]')
  const seat = t => first('button[aria-label^="Ряд '+t.row+', место '+t.seat+',"]')
  const focus = t => page.waitForFunction(id => {
    const el = document.querySelector("section[data-viewer]")
    return el && (el.dataset.focusId || "") === String(id)
  },t?.id ?? "")
  const sum = value => page.getByText(value+" сомони",{exact:true}).last().waitFor()
  const [one,two] = data[0].sessions[0].tickets.filter(t=>!t.isBooked)
  await shows.first().click()
  await viewer.waitFor()
  await viewer.scrollIntoViewIfNeeded()
  await canvas.waitFor()
  await page.locator('section[data-viewer][data-ready="true"]').waitFor()
  assert(await mode.isDisabled())
  assert(await buy.isDisabled())
  const columns = data[0].sessions[0].tickets.filter(t => t.row === 1).length
  assert([8,9].includes(columns))
  assert.equal(await seats.count(), columns*5)
  assert.equal(await viewer.locator("button[data-spin]").count(), 0)
  if (columns === 9) {
    for (let row=1;row<=5;row++) {
      const bounds = await Promise.all([1,5,9].map(n=>seat({row,seat:n}).boundingBox()))
      const [left,center,right] = bounds.map(b=>b.x+b.width/2)
      assert(Math.abs(center-(left+right)/2)<1.5, "Seat five not centered")
    }
  }
  await width()
  if (!mobile && await page.evaluate(()=>document.fullscreenEnabled)) {
    await viewer.getByRole("button",{name:"На весь экран"}).click()
    await page.waitForFunction(()=>document.fullscreenElement?.hasAttribute("data-viewer"))
    await viewer.getByRole("button",{name:"Свернуть"}).click()
    await page.waitForFunction(()=>!document.fullscreenElement)
  }
  await seat(one).click()
  await focus(one)
  await sum(one.price)
  await canvas.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}))
  await page.waitForTimeout(1350)
  await shot(label+"-seat")
  const firstSeat = await frame(canvas)
  await seat(two).click()
  await focus(two)
  await sum((Math.round(one.price*100)+Math.round(two.price*100))/100)
  assert(await buy.isEnabled())
  await width()
  assert(await seats.evaluateAll(list=>list.every(el=>{
    const bounds=el.getBoundingClientRect()
    return bounds.left >= -1 && bounds.right <= innerWidth+1
  })), "Seat row outside screen")
  await page.locator('section[aria-label="Выбор мест"]').screenshot({
    path:path.join(__dirname,"experience-"+label+"-hall.jpg"),quality:88
  })
  await seat(two).click()
  await focus(one)
  await sum(one.price)
  assert.equal(await seat(two).getAttribute("aria-pressed"),"false")
  await canvas.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}))
  await page.waitForTimeout(1000)
  assert.equal(await mode.getAttribute("aria-pressed"),"true")
  await mode.click()
  assert.equal(await mode.getAttribute("aria-pressed"),"false")
  await page.waitForTimeout(1200)
  const back = await frame(canvas)
  assert(delta(firstSeat,back)>0.5, "Back-row view did not change")
  await mode.click()
  await focus(one)
  assert.equal(await mode.getAttribute("aria-pressed"),"true")
  await page.waitForTimeout(1200)
  const front = await frame(canvas)
  await drag(canvas,mobile)
  await page.waitForTimeout(400)
  const moved = await frame(canvas)
  assert(delta(front,moved)>0.5,"Drag did not change the view")
  assert.equal(await viewer.getAttribute("data-spinning"),"false","Drag triggered click")
  await drag(canvas,mobile,true)
  assert.equal(await viewer.getAttribute("data-spinning"),"false","Reverse drag triggered click")
  await page.waitForTimeout(250)
  const reversed = await frame(canvas)
  assert(delta(front,reversed)<delta(front,moved), "Reverse drag did not approach front")
  await canvas.press("ArrowLeft")
  await page.waitForTimeout(220)
  assert(delta(reversed,await frame(canvas))>.5,"Keyboard turn did not move camera")
  await reset.click()
  await page.waitForTimeout(1200)
  const restored = await frame(canvas)
  assert(delta(front,restored)<delta(front,moved),"Reset did not restore camera")

  await turn()
  await spinning(true)
  await page.waitForTimeout(800)
  await turn()
  await spinning(false)
  await reset.click()
  await page.waitForTimeout(1100)
  await turn()
  await spinning(true)
  await page.waitForTimeout(2750)
  await shot(label+"-spin")
  const half = await frame(canvas)
  assert(delta(restored,half)>0.5,"Spin did not turn the camera")
  await spinning(false)
  await seat(one).click()
  assert(await mode.isDisabled())
  assert(await buy.isDisabled())
  assert.equal(await seats.evaluateAll(list=>list.filter(el=>el.getAttribute("aria-pressed")==="true").length),0)
  const rear = data[0].sessions[0].tickets.find(t=>t.row===5 && t.seat===5 && !t.isBooked)
  assert(rear,"Need an open seat in row five")
  await seat(rear).click()
  await focus(rear)
  await sum(rear.price)
  await viewer.evaluate(el=>el.scrollIntoView({block:"start",behavior:"instant"}))
  await page.waitForTimeout(1250)
  await shot(label+"-back-row")
  console.log(label,columns,"columns PASS modes, focus, sums, reset, rotation, drag. Pixel deltas",
    delta(front,moved).toFixed(2),delta(restored,half).toFixed(2))
  await page.emulateMedia({reducedMotion:"reduce"})
  await shows.nth(1).click()
  await page.locator('section[data-viewer][data-ready="true"]').waitFor()
  assert(await buy.isDisabled())
  assert(await mode.isDisabled())
  assert.equal(await seats.evaluateAll(list=>list.filter(el=>el.getAttribute("aria-pressed")==="true").length),0)
  assert(await page.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches))
  await canvas.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}))
  await page.waitForTimeout(400)
  const beforeStep = await frame(canvas)
  await turn()
  await page.waitForTimeout(160)
  assert.equal(await viewer.getAttribute("data-spinning"),"false","Reduced motion must not autoplay")
  const afterStep = await frame(canvas)
  assert(delta(beforeStep,afterStep)>0.5,"Reduced motion turn did not take place")
  await reset.click()
  await width()
  console.log(label,"PASS session reset and reduced-motion turn")
  await page.close()
}

async function run(){
  fs.writeFileSync(tmp,fixture,{flag:"wx"})
  const base="http://127.0.0.1:39852"
  const env={...process.env,ADMIN_PASSWORD:randomUUID(),ADMIN_CODE:"admin",MOVIE_DATA_FILE:tmp,
    PORT:"39851",USERS_API_URL:"http://127.0.0.1:39851/users"}
  await start([backend+"/server.js"],env,env.USERS_API_URL)
  assert.equal((await (await fetch(env.USERS_API_URL+"/1")).json()).fixtureId,data[0].fixtureId)
  await start(["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","39852"],env,base)
  browser=await chromium.launch({channel:"msedge",headless:true})
  for(const mobile of [false,true]) await check(base,mobile)
  assert.equal(fs.readFileSync(tmp,"utf8"),fixture,"Unexpected fixture change")
  assert.deepEqual(errors,[])
  console.log("PASS no runtime errors or writes")
}

run().catch(async error=>{
  console.error(error.stack.slice(0,640),errors.slice(0,3))
  if(page && !page.isClosed()) await shot("fail").catch(()=>{})
  process.exitCode=1
}).finally(async()=>{
  children.forEach(child=>child.kill())
  await browser?.close()
})
