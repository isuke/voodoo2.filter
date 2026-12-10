// Compile Voodoo2.advancedfilter into dist/<name>_<script>.filter.
import fs from "node:fs"
import path from "node:path"
import { compile } from "advanced-poe-filter"

const MAX_BYTES = 2097152
const root = path.resolve(import.meta.dirname, "..")
const distDir = path.join(root, "dist")

const readJson = (name) => JSON.parse(fs.readFileSync(path.join(root, name), "utf8"))

const hexToRgb = (hex) => {
  const h = hex.replace("#", "")
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(" ")
}

const variables = {}
for (const v of readJson("variables.json")) variables[v.name] = v.items.length <= 1 ? v.items[0] : v.items
for (const c of readJson("colors.json")) variables[c.name] = hexToRgb(c.hex)

const p = readJson("properties.json")
const properties = {}
p.scriptNames.forEach((scriptName, i) => {
  properties[scriptName] = {}
  p.propNames.forEach((propName, j) => (properties[scriptName][propName] = p.values[i][j]))
})

const filterInfo = readJson("filterInfo.json")
const options = readJson("options.json")
const source = fs.readFileSync(path.join(root, "Voodoo2.advancedfilter"), "utf8")

const results = compile(source, variables, properties, filterInfo, options)

fs.mkdirSync(distDir, { recursive: true })
let tooLarge = false
for (const [scriptName, text] of Object.entries(results)) {
  const file = path.join(distDir, `${filterInfo.name}_${scriptName}.filter`)
  fs.writeFileSync(file, text)
  const bytes = Buffer.byteLength(text)
  const over = bytes > MAX_BYTES
  if (over) tooLarge = true
  console.log(`${path.relative(root, file)}: ${bytes.toLocaleString()} bytes${over ? ` (over ${MAX_BYTES.toLocaleString()})` : ""}`)
}

if (tooLarge) {
  console.error("Some filters exceed the size limit of PoE.")
  process.exit(1)
}
