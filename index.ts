import { getOpts } from './opts.ts'
import { getConfig } from './config.ts'

const args = process.argv.slice(2)
const opts = getOpts(args)
const config = getConfig(opts.p)

console.log(config)
