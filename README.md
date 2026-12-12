# Bannerfall — Battle Studio

An original desktop browser battle game with pixel-style graphics and a distinct setting. The scope benchmark is the [December 10, 2026 Early Access announcement](https://store.steampowered.com/news/app/5571410/view/719049969795859769) for *Send More Men*. No assets or names from that game are used.

## Run locally

```sh
npm ci --include=dev
npm start
```

Open http://localhost:4173 in a desktop browser. `PORT` can override the default port. To try multiplayer, open the same server in a second browser, host a room, and enter its code in the other browser.

## Play

Choose quick or custom battle, or a scenario. Set armies, map, fighter count and rules, deploy, then start the battle. Click a fighter to control it with WASD and Space. Use the mouse wheel to zoom; drag the field to pan or reposition a formation during deployment. End a battle to see the result and save a replay.

The side navigation also offers Roll Your Rabble, Hero Gauntlet and bracket tournaments, Veteran's Journey, creation tools, a community library, online rooms, replays, tutorials, achievements, and save export/import. Progress is stored in browser local storage. Community posts and ratings are stored in `.runtime/` on the server; rooms reset on restart.

## Verify

```sh
npm run build
npm test
node tests/flows.test.js
node tests/editor.test.js
node tests/ranked.test.js
node scripts/browser-proof.js
node scripts/record-battle.js
```

The browser scripts require Google Chrome at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` and Playwright's ffmpeg helper. Set `CHROME_PATH` for `tests/flows.test.js` if Chrome is elsewhere. The proof scripts use that macOS Chrome path directly. Screenshots, a recording and captured verification output are in `proof/`. The roadmap and known limitations are in [ROADMAP.md](ROADMAP.md).
