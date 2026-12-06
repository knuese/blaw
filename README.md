# blaw

Send random Bible verse reminders, inspired by Brother Lawrence's "Practicing the Presence of God".

## API

Verses specified in the config file are looked up using [bible-api.com](https://bible-api.com/).

## Usage

1. Create a config file to set up the alert windows and verses to use. The default is a file named `blaw.json` in the
   project root.
2. Start the script using `npm start`.

### Options

Use the following flags to configure the script.

- `-a`: specify an audio file to play as the alarm. The default is the `alarm.mp3` file included in the project.
- `-c`: specify a config file path. The default is `blaw.json` in the project root.
- `-m`: enables memory mode, where only the verse reference is displayed initially.
- `-t`: enables test mode, where the wait time is between one and five seconds.
