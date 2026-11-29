import { isFlag, type Opts } from './opts.ts'
import { getConfig } from './config.ts'

const args = process.argv.slice(2)
const opts: Partial<Opts> = { p: 'blaw.json' }

for (let i = 0; i < args.length; i += 2) {
  const flag = args[i].slice(1)

  if (!isFlag(flag)) {
    console.error(`unknown option ${flag}`)
    process.exit(1)
  }

  opts[flag] = args[i + 1]
}

const config = getConfig(opts.p)

console.log(config)
