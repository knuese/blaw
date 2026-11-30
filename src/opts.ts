const KNOWN_FLAGS = ['a', 'c', 'm'] as const

export type Opts = Partial<Record<(typeof KNOWN_FLAGS)[number], string>>

const isFlag = (x: any): x is (typeof KNOWN_FLAGS)[number] =>
  KNOWN_FLAGS.includes(x)

export const getOpts = (args: string[]) => {
  const opts: Opts = { a: 'alarm.mp3', c: 'blaw.json' }

  for (let i = 0; i < args.length; i++) {
    const flag = args[i].slice(1)

    if (!isFlag(flag)) {
      console.error(`unknown option ${flag}`)
      process.exit(1)
    }

    const next = args[i + 1]

    if (!next?.startsWith('-')) {
      opts[flag] = next
      i++
    }
  }

  return opts
}
