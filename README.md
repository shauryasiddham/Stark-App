# Stark

Five minutes a day to find out what you don't really understand.

People feel they know how a zip, a fridge or a bank works until someone asks them to explain it. Psychologists call it the *illusion of explanatory depth* (Rozenblit and Keil, 2002). Stark puts you through their experiment once a day:

1. **Rate** how well you understand something, 1 to 7
2. **Explain** it, every step, in your own words
3. **Explore** a 3D model: tap a line of the explanation to watch it happen, turn it, push the sliders until it breaks
4. **Compare** your explanation with the five steps it needed
5. **Rate again**, honestly, and see the gap
6. **Use it** on a new problem
7. **Improve it**: one rough idea for your workshop

Topics return after 3, 10, 30 and 90 days to check they stuck. There are 120, thirty each on everyday things, nature, society, and thinking traps.

## How it's built

| Folder | What's in it |
|---|---|
| `web/` | The app: React, TypeScript and three.js. Every model is built from code |
| `android/` | A thin Kotlin shell: reminders, home screen widget, backups, back button |
| `tutor/` | The Claude tutor, a private page on claude.ai that runs on your own plan |
| `tools/` | Installs the APK from a Mac over USB |

The app has no internet permission, no account and no tracking. Claude opens in a Chrome sheet on top, so Stark never sees your login. To use your own tutor, publish `tutor/out/index.html` as an artifact with the `sample` capability and put its link in `web/src/lib/native.ts`.

## Install and update

Every version is under [Releases](https://github.com/shauryasiddham/Stark-App/releases) as a signed APK. To be told about new ones, install [Obtainium](https://github.com/ImranR98/Obtainium) (free, open source), add `https://github.com/shauryasiddham/Stark-App` and install from there. Updates keep your streak and answers. Stark itself never goes online.

To release one: raise `versionCode` and `versionName`, build a signed APK with the same key as before, and attach it to a new release. Android refuses an update signed with a different key.

## Work on it

```bash
cd web && npm install && npm run dev
```

```bash
cd web && npm test && npm run build && node scripts/tutor.mjs
```

Themes are in `web/src/data/themes.ts` and `web/src/styles/themes.css`. Lessons are in `web/src/data/`. With `npm run dev -- --port 5199` running, this draws what every line of every lesson shows:

```bash
cd web && node scripts/lines.mjs shots
```

```bash
cd android && ./gradlew :app:assembleDebug
```

Build `web` before `android`. For a signed release, set `STARK_KEYSTORE_FILE` and `STARK_KEYSTORE_PASSWORD`. The key is never kept here.

To add a topic: write it in `web/src/data/`, build its model in `web/src/three/scenes/`, and add its id to `ORDER` in `topics.ts`. The tests check the rest.

## Limits

- The explanations are simplified and were written without a source for each fact. Topics say where they cut corners, and the tutor can check things on the web.
- Built for one phone: Android 14 or later, tested on an Android 16 emulator.
