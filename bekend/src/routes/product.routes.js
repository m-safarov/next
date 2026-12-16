import { Router } from "express"
import { readData, writeData } from "../utils/file.js"
import { requireJson } from "../middleware/requireJson.js"

const router = Router()

function validateProduct(req, res, next) {
  const { name, price, category, color, size, status } = req.body ?? {}

  for (const value of [name, category, color, size]) {
    if (typeof value !== "string" || !value.trim()) {
      const err = new Error("Name, category, color and size are required")
      err.status = 400
      return next(err)
    }
  }

  if (!Number.isFinite(price) || price < 0) {
    const err = new Error("Price must be a non-negative number")
    err.status = 400
    return next(err)
  }

  if (status !== undefined && typeof status !== "boolean") {
    const err = new Error("Status must be boolean")
    err.status = 400
    return next(err)
  }

  next()
}

async function findProduct(req, res, next) {
  const products = await readData()
  const product = products.find((item) => item.id === Number(req.params.id))

  if (!product) {
    const err = new Error("Product not found")
    err.status = 404
    return next(err)
  }

  req.products = products
  req.product = product
  next()
}

router.get("/", async (req, res) => {
  const products = await readData()
  res.status(200).json(products)
})

router.post("/", requireJson, validateProduct, async (req, res) => {
  const products = await readData()
  const { name, price, category, color, size, status } = req.body

  const newProduct = {
    id: Math.max(0, ...products.map((product) => product.id)) + 1,
    name,
    price,
    category,
    color,
    size,
    status: status ?? true,
  }

  products.push(newProduct)
  await writeData(products)
  res.status(201).json(newProduct)
})

router.get("/:id", findProduct, (req, res) => {
  res.status(200).json(req.product)
})

router.put("/:id", requireJson, validateProduct, findProduct, async (req, res) => {
  const { product, products } = req
  const { name, price, category, color, size, status } = req.body

  product.name = name
  product.price = price
  product.category = category
  product.color = color
  product.size = size
  product.status = status ?? true

  await writeData(products)
  res.status(200).json(product)
})

router.delete("/:id", findProduct, async (req, res) => {
  const products = req.products.filter((item) => item.id !== req.product.id)
  await writeData(products)
  res.status(204).send()
})

router.patch("/:id/status", requireJson, findProduct, async (req, res, next) => {
  const { status } = req.body ?? {}

  if (typeof status !== "boolean") {
    const err = new Error("Status must be boolean")
    err.status = 400
    return next(err)
  }

  req.product.status = status
  await writeData(req.products)
  res.status(200).json(req.product)
})

export default router
