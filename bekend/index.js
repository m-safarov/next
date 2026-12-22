import express from "express"

import todoRoutes from "./src/routes/todo.routes.js"

const app = express()

app.use(express.json())

app.use("/api/todos", todoRoutes)

app.listen(5000, () => {
  console.log("server port 5000")
})
