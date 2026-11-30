import { getConfig, getOpts, run } from './src/index.ts'

const args = process.argv.slice(2)
const opts = getOpts(args)
const config = getConfig(opts.c)

await run(config, opts)
