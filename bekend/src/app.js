import express from "express"
import { httpLogger } from "./middleware/httpLogger.js"
import { notFound } from "./middleware/notFound.js"
import { errorHandler } from "./middleware/errorHandler.js"
import productRoutes from "./routes/product.routes.js"

const app = express()
app.use(httpLogger)
app.use(express.json())
// <><><><><><><>routes<><><><><><><><><><>
app.use("/api/products", productRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
