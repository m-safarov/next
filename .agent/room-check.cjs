const {chromium} = require(process.env.PW || "C:/Users/ms/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright")
const assert = require("node:assert/strict")
const path = require("node:path")

async function test(browser) {
  const page = await browser.newPage({viewport:{width:1440,height:980}})
  page.setDefaultTimeout(12000)
  const errors = []
  page.on("pageerror",error => errors.push(error.message))
  const url = "http://localhost:3000/?id=1&session=105"
  await page.goto(url,{waitUntil:"domcontentloaded"})
  const hall = page.locator('section[aria-label="Выбор мест"]')
  const view = page.locator('section[data-viewer][data-ready="true"]')
  await view.waitFor()
  await hall.scrollIntoViewIfNeeded()
  await page.waitForTimeout(1500)
  const snap = name => hall.screenshot({path:path.join(__dirname,name+".jpg"),quality:93})
  await snap("3d-luxe")
  const seat = page.locator('button[aria-label^="Ряд 4, место "]:enabled').nth(3)
  await seat.click()
  await page.waitForTimeout(1200)
  await snap("3d-seat")
  await view.getByRole("button",{name:"На весь экран"}).click()
  await page.waitForFunction(()=>!!document.fullscreenElement)
  await page.waitForTimeout(400)
  await page.screenshot({path:path.join(__dirname,"3d-full.jpg"),quality:92})
  await view.locator('canvas').press('ArrowLeft')
  await view.getByRole("button",{name:"Свернуть"}).click()
  await page.waitForFunction(()=>!document.fullscreenElement)
  console.log("PASS fullscreen and exit")
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function(name,...args) {
      return name === "webgl2" ? null : getContext.call(this,name,...args)
    }
  })
  await page.reload({waitUntil:"domcontentloaded"})
  await page.getByText("3D недоступно",{exact:false}).waitFor()
  await seat.click()
  assert(await page.getByRole("button",{name:"Забронировать"}).isEnabled())
  assert.deepEqual(errors,[])
  console.log("PASS WebGL2 unavailable, regular seat selection still works")
}
chromium.launch({channel:"msedge",headless:true}).then(async browser => {
  try { await test(browser) } finally { await browser.close() }
}).catch(e=>{console.log(e.message.slice(0,500));process.exitCode=1})
