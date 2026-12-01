import { exec } from 'node:child_process'
import fs from 'node:fs'
import * as os from 'node:os'

export const playAlarm = (alarmFilePath = 'alarm.mp3') => {
  if (!fs.existsSync(alarmFilePath)) {
    console.error(`\nAlarm file ${alarmFilePath} not found\n`)
    return null
  }

  const osName = os.platform()

  if (osName !== 'darwin') {
    console.warn(`\nAlarm not supported for ${osName}\n`)
    return null
  }

  return exec(`afplay ${alarmFilePath}`)
}
