import { readdir, stat } from "node:fs/promises"
import path from "node:path"

async function printTree(folder, prefix = "") {
  const entries = await readdir(folder, { withFileTypes: true })

  for (const entry of entries) {
    if (entry.name === "node_modules") {
      continue
    }

    const fullPath = path.join(folder, entry.name)

    if (entry.isDirectory()) {
      console.log(prefix + entry.name + "/")
      await printTree(fullPath, prefix + "  ")
    } else {
      const info = await stat(fullPath)
      console.log(prefix + entry.name + " (" + info.size + " B)")
    }
  }
}

const folder = process.argv[2]

if (!folder) {
  console.error("Usage: node tree.js <folder>")
  process.exitCode = 2
} else {
  try {
    const fullPath = path.resolve(folder)
    const info = await stat(fullPath)

    if (!info.isDirectory()) {
      throw new Error("Argument must be a folder.")
    }

    console.log(fullPath)
    await printTree(fullPath)
  } catch (error) {
    if (error.code === "ENOENT") {
      console.error("Folder does not exist.")
    } else {
      console.error(error.message)
    }
    process.exitCode = 1
  }
}
