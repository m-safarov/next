// node D:/next/.agent/order-api.cjs
// A separate server on an OS-assigned port reads only sanitized test data.
const test = require("node:test")
const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const { tmpdir } = require("node:os")
const { pathToFileURL } = require("node:url")
const { randomUUID } = require("node:crypto")
const { once } = require("node:events")

test("Кадр · HTTP orders", async t => {
  const src = "D:/bekend/src"
  const dir = fs.mkdtempSync(path.join(tmpdir(), "kadr-order-"))
  const file = path.join(dir, "fixture.json")
  const source = JSON.parse(fs.readFileSync(path.join(src, "nodes.json"), "utf8"))
  const movie = source.find(m => m.id === 1)
  const show = movie.sessions.find(s => s.id === 101)
  delete show.bookings
  show.date = "2099-01-01"
  show.tickets = show.tickets.map(({ id, row, seat }, i) => ({
    id, row, seat, price: [25, 50, 1, 75, 30, 19.99, 35.02][i] ?? 50,
    type: "standard", isBooked: i === 2
  }))
  movie.sessions = [show]
  movie.fixtureId = randomUUID()
  fs.writeFileSync(file, JSON.stringify([movie]), { flag: "wx" })
  const pass = randomUUID(), alice = randomUUID(), bob = randomUUID()
  Object.assign(process.env, {
    ADMIN_PASSWORD: pass, ADMIN_CODE: "admin", PORT: "0",
    MOVIE_DATA_FILE: file, LOCALAPPDATA: dir
  })
  const { default: server } = await import(pathToFileURL(path.join(src, "server.js")).href)
  t.after(() => server.close())
  if (!server.address()) await once(server, "listening")
  const { port, address } = server.address()
  assert.equal(address, "127.0.0.1")
  assert.notEqual(port, 999)
  async function http(method, route, body, headers = {}, status = 200) {
    const res = await fetch("http://127.0.0.1:" + port + route, {
      method, headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body), redirect: "error", signal: AbortSignal.timeout(7000)
    })
    assert.equal(res.status, status, method + " " + route + " expected " + status + " got " + res.status)
    const text = await res.text()
    return text ? JSON.parse(text) : null
  }
  const get = (route, headers, status) => http("GET", route, undefined, headers, status)
  assert.ok((await get("/users/1")).fixtureId === movie.fixtureId)
  const token = (await http("POST", "/login", { code: "admin", password: pass })).token
  const admin = { Authorization: "Bearer " + token }
  const adminShow = async () => (await get("/admin", admin))[0].sessions[0]
  const orders = visitor => get("/users", { "x-kadr-visitor": visitor })
  const ticket = i => ({ id: show.tickets[i].id, price: show.tickets[i].price })
  const payload = {
    sessionId: 101, visitor: alice, customerName: "Санҷиши Фарҳод",
    tickets: [ticket(0), ticket(1)]
  }
  const book = (fields = {}, status = 200) =>
    http("POST", "/users/1/book", { ...payload, ...fields }, {}, status)
  const cancel = (bookingId, visitor, status, legacy) =>
    http("POST", "/users/1/book", { sessionId: 101, action: "cancel", bookingId, visitor, legacy }, {}, status)
  const patch = (i, fields, status, auth = admin) =>
    http("PATCH", "/users/1", { sessionId: 101, ticketId: ticket(i).id, price: ticket(i).price, ...fields }, auth, status)
  const publicShow = async () => (await get("/users/1")).sessions[0]
  const noPrivate = value => {
    const text = JSON.stringify(value)
    for (const word of ["bookings", "customerName", "owner", payload.customerName, "Тестовый Гость", alice, bob]) {
      assert.ok(!text.includes(word), "private data must be absent")
    }
  }
  await t.test("CORS allows the two local origins and answers OPTIONS without writing", async () => {
    for (const origin of ["http://localhost:3000", "http://127.0.0.1:3000", "https://example.org"]) {
      const response = await fetch("http://127.0.0.1:" + port + "/users/1", {
        method: "OPTIONS", headers: { Origin: origin, "Access-Control-Request-Method": "PATCH" }
      })
      assert.equal(response.status, 204)
      assert.equal(response.headers.get("vary"), "Origin")
      assert.equal(response.headers.get("access-control-allow-origin"), origin.includes("example") ? null : origin)
      assert.match(response.headers.get("access-control-allow-methods"), /PATCH/)
      assert.match(response.headers.get("access-control-allow-headers"), /Content-Type/i)
    }
    assert.equal((await adminShow()).bookings, undefined)
  })
  await t.test("server checks name, code, amount, stale prices and occupied seats", async () => {
    await get("/admin", {}, 401)
    await patch(0, { isBooked: true }, 401, {})
    for (const fields of [
      { customerName: "" }, { customerName: "123" }, { customerName: "<script>" },
      { customerName: "Я".repeat(61) }, { promoCode: "SOFTCLUB1" },
      { total: 0 }, { total: 75 }, { total: "37.50" }, { payment: "card" },
      { promoCode: "SOFTCLUB" }, { payment: "demo" }, { payment: "demo", total: 75 },
      { visitor: "invalid" }, { tickets: [] }, { tickets: [ticket(0), ticket(0)] }
    ]) await book(fields, 400)
    await book({ tickets: [{ ...ticket(0), price: 1 }] }, 409)
    await book({ tickets: [ticket(0), ticket(2)] }, 409)
    const saved = await adminShow()
    assert.equal(saved.tickets[0].isBooked, false)
    assert.equal(saved.bookings?.length ?? 0, 0)
  })
  let first
  await t.test("25 + 50 = 75, persistent single receipt without payment, browser isolation", async () => {
    first = await book()
    assert.equal(first.total, 75)
    assert.ok(first.bookingId && first.code)
    const stored = (await adminShow()).bookings
    assert.equal(stored.length, 1)
    assert.equal(stored[0].total, 75)
    assert.equal(stored[0].customerName, payload.customerName)
    assert.equal(stored[0].owner, undefined)
    assert.equal(stored[0].payment, undefined)
    assert.equal(stored[0].promoCode, undefined)
    noPrivate(await book({}, 409))
    for (const route of ["/", "/users", "/users/1"]) noPrivate(await get(route))
    const mine = await orders(alice)
    noPrivate(mine)
    assert.equal(mine.length, 1)
    assert.ok(mine[0].id === first.bookingId)
    assert.equal((await orders(bob)).length, 0)
    assert.equal((await get("/users", { "x-kadr-receipt": first.bookingId })).length, 0)
    assert.equal((await cancel(first.bookingId, bob, 404, first.bookingId)).cancelled, false)
    assert.equal((await cancel(first.bookingId, undefined, 404)).cancelled, false)
    assert.equal((await publicShow()).tickets[0].isBooked, true)
    await http("DELETE", "/users/1", undefined, admin, 409)
  })
  await t.test("owner cancellation without a payment or refund, replay protection", async () => {
    const start = Date.now()
    assert.equal((await cancel(first.bookingId, alice, 200)).cancelled, true)
    const [order] = await orders(alice)
    assert.equal(order.originalTotal, 75)
    assert.equal(order.total, 0)
    assert.equal(order.refunds, undefined)
    assert.equal(order.refundAt, undefined)
    assert.ok(Date.parse(order.cancelledAt) >= start)
    assert.deepEqual(order.releasedIds, [ticket(0).id,ticket(1).id])
    await cancel(first.bookingId, alice, 409)
    assert.deepEqual((await orders(alice))[0], order)
    assert.deepEqual((await publicShow()).tickets.slice(0, 2).map(t => t.isBooked), [false, false])
    await http("DELETE", "/users/1", undefined, admin, 409)
  })
  await t.test("manual occupancy, private guest, rejected stale change and release", async () => {
    const occupy = { isBooked: true, customerName: "Тестовый Гость", expectedBooking: "" }
    await patch(3, { ...occupy, customerName: "123" }, 400)
    const patched = await patch(3, occupy)
    assert.ok(!JSON.stringify(patched).includes('"owner"'))
    const seat = (await adminShow()).tickets[3]
    assert.equal(seat.isBooked, true)
    assert.equal(seat.customerName, occupy.customerName)
    await patch(3, occupy, 409)
    for (const route of ["/", "/users", "/users/1"]) noPrivate(await get(route))
    noPrivate(await book({ tickets: [ticket(3)] }, 409))
    await patch(3, { isBooked: false, expectedBooking: first.bookingId }, 409)
    await patch(3, { isBooked: false, expectedBooking: "" })
    const released = (await adminShow()).tickets[3]
    assert.equal(released.isBooked, false)
    assert.equal(released.customerName, undefined)
  })
  await t.test("partial release, rebooking and cancellation preserve the new owner's ticket", async () => {
    const original = await book()
    await patch(0, { isBooked: false, expectedBooking: first.bookingId }, 409)
    await patch(0, { isBooked: false, expectedBooking: original.bookingId })
    const partial = (await orders(alice)).find(order => order.id === original.bookingId)
    assert.equal(partial.total, 50)
    assert.equal(partial.originalTotal, 75)
    assert.deepEqual(partial.releasedIds, [ticket(0).id])
    assert.equal(partial.refunds, undefined)
    assert.equal(partial.tickets.length, 2)
    assert.ok(!partial.cancelledAt)
    const other = await book({ visitor: bob, tickets: [ticket(0)] })
    await patch(0, { isBooked: false, expectedBooking: original.bookingId }, 409)
    await cancel(original.bookingId, alice, 200)
    const final = (await orders(alice)).find(order => order.id === original.bookingId)
    assert.deepEqual(final.releasedIds, [ticket(0).id, ticket(1).id])
    assert.equal(final.total, 0)
    assert.deepEqual((await publicShow()).tickets.slice(0, 2).map(t => t.isBooked), [true, false])
    assert.ok((await orders(bob))[0].id === other.bookingId)
    await patch(0, { isBooked: false, expectedBooking: other.bookingId })
    assert.ok((await orders(bob))[0].cancelledAt)
    assert.equal((await publicShow()).tickets[0].isBooked, false)
  })
  await t.test("older receipt works only with its own random identifier", async () => {
    const prior = await http("POST", "/users/1/book", { sessionId: 101, tickets: [ticket(4)] })
    assert.equal(prior.total, ticket(4).price)
    assert.ok(!(await orders(alice)).some(o => o.id === prior.bookingId))
    const history = await get("/users", { "x-kadr-receipt": prior.bookingId })
    assert.equal(history.length, 1)
    assert.ok(history[0].id === prior.bookingId)
    await cancel(prior.bookingId, alice, 404, first.bookingId)
    await cancel(prior.bookingId, undefined, 200, prior.bookingId)
  })
  await t.test("concurrent buyers get one seat, preserve odd cents", async () => {
    const send = visitor => fetch("http://127.0.0.1:" + port + "/users/1/book", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, visitor, tickets: [ticket(5), ticket(6)] })
    })
    const responses = await Promise.all([send(alice), send(bob)])
    assert.deepEqual(responses.map(r => r.status).sort(), [200, 409])
    const result = await responses.find(r => r.ok).json()
    assert.equal(result.total, 55.01)
    noPrivate(await responses.find(r => !r.ok).json())
    const winner = responses[0].ok ? alice : bob
    await cancel(result.bookingId, winner, 200)
    const order = (await orders(winner)).find(o => o.id === result.bookingId)
    assert.equal(order.originalTotal, 55.01)
    assert.equal(order.refunds, undefined)
  })
  await t.test("previously discounted order keeps its original balance when a seat is released", async () => {
    const data = JSON.parse(fs.readFileSync(file))
    const session = data[0].sessions[0]
    const prior = {id: randomUUID(), total: 37.5, createdAt:new Date().toISOString(), tickets: [ticket(0), ticket(1)]}
    session.bookings.push(prior)
    session.tickets[0].isBooked = session.tickets[1].isBooked = true
    fs.writeFileSync(file, JSON.stringify(data))
    await patch(0, { isBooked: false, expectedBooking: prior.id })
    const saved = (await adminShow()).bookings.at(-1)
    assert.equal(saved.originalTotal, 37.5)
    assert.equal(saved.total, 25)
  })
})
