import { getConfig, getOpts } from './src/index.ts'

const args = process.argv.slice(2)
const opts = getOpts(args)
const config = getConfig(opts.p)

console.log(config)
