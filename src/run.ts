import readline from 'node:readline'

import dayjs from 'dayjs'

import { playAlarm } from './alarm.ts'
import { type Config } from './config.ts'
import { type Opts } from './opts.ts'

const randBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min)) + min

export const run = async (config: Config, opts: Opts) => {
  while (true) {
    console.log('Running Brother Lawrence reminders...')

    const now = dayjs()

    const { minWait, maxWait, windowStart, windowEnd } = config

    const todayStart = dayjs()
      .hour(windowStart.hour())
      .minute(windowStart.minute())
      .second(0)
      .millisecond(0)

    const todayEnd = dayjs()
      .hour(windowEnd.hour())
      .minute(windowEnd.minute())
      .second(0)
      .millisecond(0)

    let nextWait = randBetween(minWait, maxWait)

    if (now.isBefore(todayStart)) {
      nextWait += todayStart.diff(now, 'm')
    } else if (
      now.isAfter(todayEnd) ||
      now.add(nextWait, 'm').isAfter(todayEnd)
    ) {
      nextWait += todayStart.add(1, 'd').diff(now, 'm')
    }

    await new Promise((resolve) => setTimeout(resolve, nextWait * 60 * 1000))

    playAlarm(opts.a)

    const vIndex = randBetween(0, config.verses.length)
    const verse = config.verses[vIndex]

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    })

    // memory mode
    if ('m' in opts) {
      console.log('\n' + verse.reference + '\n')

      await new Promise((resolve) =>
        rl.question('Press any key to reveal the verse: ', resolve)
      )

      console.log('\n' + verse.text + '\n')
    } else {
      console.log(`\n${verse.text} (${verse.reference})\n`)
    }

    const answer = await new Promise((resolve) =>
      rl.question('Press <q> to quit, any other key to continue: ', (ans) => {
        rl.close()
        resolve(ans)
      })
    )

    if (answer === 'q') {
      return null
    }

    console.clear()
  }
}
