// From D:/next after a production build: node .agent/catalog-check.cjs
const fs = require("node:fs")
const path = require("node:path")
const assert = require("node:assert/strict")
const { spawn } = require("node:child_process")
const { randomUUID } = require("node:crypto")
const { chromium } = require(process.env.PW || "C:/Users/ms/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright")

const backend = "D:/bekend/src"
const tmp = path.join(require("node:os").tmpdir(), randomUUID() + ".json")
const data = JSON.parse(fs.readFileSync(path.join(backend, "nodes.json"), "utf8"))
const fixture = JSON.stringify(data)
const children = []
const errors = []
let browser, page
const shot = name => page.screenshot({ path: path.join(__dirname, "catalog-" + name + ".jpg"), quality: 88 })
const first = selector => page.locator(selector).first()
const idFrom = async link => Number(new URL(await link.getAttribute("href"), page.url()).searchParams.get("id"))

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

async function openDetail(link) {
  const id = await idFrom(link)
  const movie = data.find(m => m.id === id)
  assert(movie, "Invalid film ID")
  await link.click()
  await page.waitForURL(url => Number(url.searchParams.get("id")) === id)
  await first(".timeRow").waitFor()
  assert((await first("h1").innerText()).includes(movie.titleRu || movie.name))
  await width()
  await first(".back").click()
  await first(".movieCard").waitFor()
  assert(!new URL(page.url()).searchParams.has("id"))
}

async function run() {
  fs.writeFileSync(tmp, fixture, { flag: "wx" })
  const base = "http://127.0.0.1:39232"
  const env = { ...process.env, ADMIN_CODE: "admin", ADMIN_PASSWORD: randomUUID(),
    PORT: "39231", MOVIE_DATA_FILE: tmp, USERS_API_URL: "http://127.0.0.1:39231/users" }
  await start([backend + "/server.js"], env, env.USERS_API_URL)
  await start(["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "39232"], env, base)
  browser = await chromium.launch({ channel: "msedge", headless: true })
  for (const mobile of [false, true]) {
    const label = mobile ? "mobile" : "desktop"
    page = await browser.newPage({
      viewport: mobile ? { width: 360, height: 800 } : { width: 1440, height: 960 },
      isMobile: mobile, hasTouch: mobile, reducedMotion: mobile ? "reduce" : "no-preference",
    })
    page.on("pageerror", error => errors.push(error.message.slice(0, 180)))
    page.setDefaultTimeout(8000)
    await page.goto(base, { waitUntil: "domcontentloaded" })
    const cards = page.locator(".movieCard")
    const hero = first(".feature h1")
    const search = first(".search input")
    const cta = first('.feature a[href*="id="]')
    await cards.first().waitFor()
    await hero.waitFor()
    await width()
    const count = await cards.count()
    assert(count > 1, "Need multiple films")
    const card = cards.first()
    const firstId = await idFrom(card)
    const film = data.find(m => m.id === firstId)
    assert(film, "Unknown film")
    await page.waitForFunction(() => document.querySelector(".movieCard img")?.naturalWidth > 0, null, { timeout: 16000 })
    await shot(label)
    console.log(label, count, "cards")

    const title = await hero.innerText()
    await first("button[data-next]").click()
    await page.waitForFunction(old => {
      const text = document.querySelector(".feature h1")?.innerText
      return text && text !== old
    }, title)
    if (mobile) {
      assert(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches))
      assert(await hero.evaluate(el => !el.getAnimations().some(a => a.playState === "running")), "Title moves in reduced motion")
    }
    await width()
    await openDetail(cta)
    await search.fill("xx_no_matching_movie_29097")
    await card.waitFor({ state: "detached" })
    await search.fill(film.titleRu || film.name)
    await card.waitFor()
    assert(await cards.evaluateAll((links, id) => links.some(a =>
      Number(new URL(a.href).searchParams.get("id")) === id), firstId))
    await search.fill("")
    await page.waitForFunction(n => document.querySelectorAll(".movieCard").length === n, count)

    await first("[data-fold]").click()
    await width()
    await first("button[data-save]").click()
    const fav = first("button[data-favorites]")
    await fav.click()
    await page.waitForFunction(() => document.querySelectorAll(".movieCard").length === 1)
    assert.equal(await idFrom(card), firstId)
    await fav.click()
    await page.waitForFunction(n => document.querySelectorAll(".movieCard").length === n, count)
    await card.scrollIntoViewIfNeeded()
    if (!mobile) {
      await card.focus()
      await page.keyboard.press("Tab")
      await page.keyboard.press("Shift+Tab")
      assert(await card.evaluate(el => el.matches(":focus-visible") &&
        (getComputedStyle(el).outlineStyle !== "none" || getComputedStyle(el).boxShadow !== "none")), "Card keyboard focus")
    }
    await shot(label + "-grid")
    await openDetail(card)
    await width()
    console.log(label + " PASS: poster, hero, search, favorites, detail, return")
  }
  assert.deepEqual(errors, [])
  assert.equal(fs.readFileSync(tmp, "utf8"), fixture, "Unexpected write on test copy")
}

run().catch(async error => {
  console.error(error.message.slice(0, 400), page?.url())
  if (page) await shot("fail").catch(() => {})
  process.exitCode = 1
}).finally(async () => {
  children.forEach(child => child.kill())
  await browser?.close()
})
