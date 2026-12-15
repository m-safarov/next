import { readFile, writeFile } from "node:fs/promises"

export async function readData() {
  const data = await readFile("./src/data/users.json", "utf-8")
  return JSON.parse(data)
}

export async function writeData(data) {
    await writeFile("./src/data/users.json", JSON.stringify(data, null, 2))
} 
