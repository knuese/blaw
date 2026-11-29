import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'

// 1. Recursive function to map JSON Schema nodes to TS type strings
function schemaToTs(node, indent = '') {
  if (!node || typeof node !== 'object') return 'any'

  // Handle enums
  if (Array.isArray(node.enum)) {
    return node.enum.map((v) => JSON.stringify(v)).join(' | ')
  }

  // Handle unions (anyOf / oneOf)
  if (Array.isArray(node.anyOf || node.oneOf)) {
    const variants = node.anyOf || node.oneOf
    return variants.map((v) => schemaToTs(v, indent)).join(' | ')
  }

  // Handle primitives
  const primitives = {
    string: 'string',
    number: 'number',
    integer: 'number',
    boolean: 'boolean',
    null: 'null'
  }

  if (primitives[node.type]) {
    return primitives[node.type]
  }

  // Handle arrays
  if (node.type === 'array') {
    const itemType = node.items ? schemaToTs(node.items, indent) : 'any'
    return `(${itemType})[]`
  }

  // Handle objects
  if (node.type === 'object' || node.properties) {
    const props = node.properties || {}
    const required = new Set(node.required || [])
    const nextIndent = indent + '  '

    const lines = Object.entries(props).map(([key, propSchema]) => {
      const isOptional = !required.has(key)
      // Wrap keys with special characters in quotes
      const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : `'${key}'`
      const propType = schemaToTs(propSchema, nextIndent)
      return `${nextIndent}${safeKey}${isOptional ? '?' : ''}: ${propType};`
    })

    if (lines.length === 0) return 'Record<string, unknown>'
    return `{\n${lines.join('\n')}\n${indent}}`
  }

  return 'any'
}

// 2. Read the JSON file and write the TypeScript file
const inputPath = path.resolve('./blaw.schema.json')
const outputPath = path.resolve('./blaw.types.ts')

const rawSchema = fs.readFileSync(inputPath, 'utf-8')
const schema = JSON.parse(rawSchema)
const typeName = schema.title
  ? schema.title.replace(/\s+/g, '')
  : 'GeneratedSchema'

const output = `// Auto-generated from ${path.basename(inputPath)}\nexport type ${typeName} = ${schemaToTs(schema)};\n`

fs.writeFileSync(outputPath, output, 'utf-8')
console.log(`Generated ${outputPath}`)

execSync('npm run format')
