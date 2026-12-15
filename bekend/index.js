import express from "express"

import userRoutes from "./src/routes/user.routes.js"

const app = express()

app.use(express.json())

app.use("/api/users", userRoutes)

app.listen(5000, () => {
  console.log("server port 5000")
})
