import app from "./app.js"
import { logger } from "./logger.js"

const port = Number(process.env.PORT) || 5000

app.listen(port, () => {
  logger.info(`Server started on http://localhost:${port}`)
})
