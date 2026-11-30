import fs from 'node:fs'

import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat.js'

import { type BlawConfig } from './blaw.types.ts'

dayjs.extend(customParseFormat)

const err = (msg: string) => {
  console.error(msg)
  process.exit(1)
}

export interface Config {
  minWait: number
  maxWait: number
  windowStart: dayjs.Dayjs
  windowEnd: dayjs.Dayjs
  verses: { reference: string; text: string }[]
}

export const getConfig = (path = 'blaw.json'): Config => {
  if (!fs.existsSync(path)) {
    return err(`${path} config file not found`)
  }

  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const config = JSON.parse(fs.readFileSync(path, 'utf-8')) as BlawConfig

  const windowStart = dayjs(config.windowStart, 'h:mm A', true)
  const windowEnd = dayjs(config.windowEnd, 'h:mm A', true)

  if (!windowStart.isValid()) {
    return err(`invalid window start: ${config.windowStart}`)
  } else if (!windowEnd.isValid()) {
    return err(`invalid window end: ${config.windowEnd}`)
  } else if (!windowStart.isBefore(windowEnd)) {
    return err(
      `window start is after end (${config.windowStart}, ${config.windowEnd})`
    )
  }

  const minWait = config.minWaitMinutes
  const maxWait = config.maxWaitMinutes

  if (isNaN(minWait) || minWait < 1 || minWait > 180) {
    return err(`invalid minWaitMinutes: ${config.minWaitMinutes}`)
  } else if (isNaN(maxWait) || maxWait < 1 || maxWait > 180) {
    return err(`invalid maxWaitMinutes: ${config.maxWaitMinutes}`)
  } else if (minWait > maxWait) {
    return err(
      `minWaitMinutes > maxWaitMinutes (${config.minWaitMinutes}, ${config.maxWaitMinutes})`
    )
  } else if (maxWait > windowEnd.diff(windowStart, 'm')) {
    return err('maxWait exceeds window duration')
  }

  if (config.verses.length < 3) {
    return err(`must specify at least 3 verses, found ${config.verses.length}`)
  }

  return { minWait, maxWait, windowStart, windowEnd, verses: config.verses }
}
