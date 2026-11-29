const KNOWN_FLAGS = ['p'] as const

export type Opts = Record<(typeof KNOWN_FLAGS)[number], string>

const isFlag = (x: any): x is (typeof KNOWN_FLAGS)[number] =>
  KNOWN_FLAGS.includes(x)

export const getOpts = (args: string[]) => {
  const opts: Partial<Opts> = { p: 'blaw.json' }

  for (let i = 0; i < args.length; i += 2) {
    const flag = args[i].slice(1)

    if (!isFlag(flag)) {
      console.error(`unknown option ${flag}`)
      process.exit(1)
    }

    opts[flag] = args[i + 1]
  }

  return opts
}
