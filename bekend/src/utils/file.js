import { readFile, writeFile } from "node:fs/promises"

export async function readData() {
  const data = await readFile("./src/data/products.json", "utf-8")
  return JSON.parse(data)
}

export async function writeData(data) {
  await writeFile("./src/data/products.json", JSON.stringify(data, null, 2))
}
