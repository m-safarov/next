const fs = require("node:fs")
const path = require("node:path")
const ts = require("typescript")
const assert = require("node:assert/strict")

const root = path.resolve(__dirname, "../src")
const violations = []
let screens = 0

for (const file of fs.readdirSync(root, { recursive: true })) {
  if (!file.endsWith(".tsx") || file.startsWith(path.join("components", "ui") + path.sep)) continue
  screens++
  const code = fs.readFileSync(path.join(root, file), "utf8")
  const tree = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  function visit(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText()
      if (/^[a-z]/.test(tag)) {
        const { line } = tree.getLineAndCharacterOfPosition(node.getStart())
        violations.push(file + ":" + (line + 1) + " <" + tag + ">")
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(tree)
}

assert.ok(screens > 0)
assert.deepEqual(violations, [])
console.log("PASS", screens, "TSX files outside components/ui, 0 native JSX tags")
