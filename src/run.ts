import readline from 'node:readline'

import dayjs from 'dayjs'

import { playAlarm } from './alarm.ts'
import { type Config } from './config.ts'
import { getPassage } from './getPassage.ts'
import { type Opts } from './opts.ts'

const randBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min)) + min

export const run = async (config: Config, opts: Opts) => {
  const testMode = 't' in opts

  if (testMode) {
    console.log('running in test mode\n')
  }

  let availableVerses = [...config.verses]

  while (true) {
    console.log('Running Brother Lawrence reminders...')

    const now = dayjs()

    const todayStart = dayjs()
      .hour(config.windowStart.hour())
      .minute(config.windowStart.minute())
      .second(0)
      .millisecond(0)

    const todayEnd = dayjs()
      .hour(config.windowEnd.hour())
      .minute(config.windowEnd.minute())
      .second(0)
      .millisecond(0)

    const minWait = testMode ? 1 : config.minWait
    const maxWait = testMode ? 5 : config.maxWait
    let nextWait = randBetween(minWait, maxWait)

    if (now.isBefore(todayStart)) {
      nextWait += todayStart.diff(now, 'm')
    } else if (
      now.isAfter(todayEnd) ||
      now.add(nextWait, 'm').isAfter(todayEnd)
    ) {
      nextWait += todayStart.add(1, 'd').diff(now, 'm')
    }

    // convert minutes to milliseconds if not in test mode
    nextWait *= (testMode ? 1 : 60) * 1000

    await new Promise((resolve) => setTimeout(resolve, nextWait))

    const vIndex = randBetween(0, availableVerses.length)
    const reference = availableVerses[vIndex]
    const { text } = await getPassage(reference)

    const alarmProcess = playAlarm(opts.a)

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    })

    // memory mode
    if ('m' in opts) {
      console.log('\n' + reference + '\n')

      await new Promise((resolve) =>
        rl.question('Press any key to reveal the verse: ', resolve)
      )

      console.log('\n' + text + '\n')
    } else {
      console.log(`\n${text} (${reference})\n`)
    }

    const answer = await new Promise((resolve) =>
      rl.question('Press <q> to quit, any other key to continue: ', (ans) => {
        rl.close()
        resolve(ans)
      })
    )

    if (answer === 'q') {
      alarmProcess?.kill()
      return null
    }

    availableVerses.splice(vIndex, 1)

    if (availableVerses.length === 0) {
      // cycled through all the verses, reset the list
      availableVerses = [...config.verses]
    }

    console.clear()
  }
}
