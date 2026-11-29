const KNOWN_FLAGS = ['p'] as const

export type Opts = Record<(typeof KNOWN_FLAGS)[number], string>

export const isFlag = (x: any): x is (typeof KNOWN_FLAGS)[number] =>
  KNOWN_FLAGS.includes(x)
