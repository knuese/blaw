import { type Config } from './config.ts'
import dayjs from 'dayjs'
import readline from 'node:readline'

const randBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min)) + min

export const run = async (config: Config) => {
  console.log('Running Brother Lawrence reminders...')

  while (true) {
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

    const vIndex = randBetween(0, config.verses.length)

    console.log(config.verses[vIndex])

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    })

    const answer = await new Promise((resolve) =>
      rl.question('Press <q> to quit, any other key to continue: ', (ans) => {
        rl.close()
        resolve(ans)
      })
    )

    if (answer === 'q') {
      return null
    }
  }
}
