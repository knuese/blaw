import { type Config } from './config.ts'
import dayjs from 'dayjs'
import readline from 'node:readline'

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

    let nextWait = Math.floor(Math.random() * (maxWait - minWait + 1)) + minWait

    if (now.isBefore(todayStart)) {
      nextWait += todayStart.diff(now, 'm')
    } else if (
      now.isAfter(todayEnd) ||
      now.add(nextWait, 'm').isAfter(todayEnd)
    ) {
      nextWait += todayStart.add(1, 'd').diff(now, 'm')
    }

    await new Promise((resolve) => setTimeout(resolve, nextWait * 60 * 1000))

    console.log('\nREMINDER\n')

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
