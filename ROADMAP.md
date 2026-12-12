# Bannerfall feature roadmap

Bannerfall is an original desktop browser battle studio. Its soldiers, factions, maps, names, colors and interface were made for this project. The December 10, 2026 *Send More Men* Early Access announcement was used only as a feature scope benchmark: https://store.steampowered.com/news/app/5571410/view/719049969795859769

## Delivered in this build

| Area | Playable flow |
|---|---|
| Battle sandbox | Quick, custom and three original scenario battles; deploy up to 1,000 independent fighters; click a fighter to control it, use WASD and Space, rally, pause, change speed, pan, zoom, watch results |
| Armies and battle rules | 112 original army variants; four maps; weapon reach, armor, stamina, morale, routing; weather, season, time, cover, stealth and gore controls |
| Long-form modes | Persistent Roll Your Rabble waves, six-tier Hero Gauntlet, 4/8/16 fighter bracket, and Veteran's Journey company record |
| Creation studio | Unit pixel painter, stats, mounts and traits; army assembler with crafted gear; weapon and shield maker; emblem painter; terrain map painter |
| Online | Browser WebSocket rooms for 1v1, ranked 1v1 and two-player co-op; synchronized host battle positions; server-local ladder, room code and preset signals |
| Community and progress | Publish/subscribe on the running server, browser-local saved progress, JSON export/import, achievements, replay timeline, six playable field-guide lessons |
| Languages | Seven selectable language preferences. Full interface translation remains a roadmap item below. |

## Next milestones

1. **Deeper combat and terrain.** Deepen how cover, stealth, season and time affect AI decisions and damage, add height and water movement, improve formation orders and collision handling, and validate balance for every faction. Current rule controls and most terrain types are represented visually; morale, weather, season, time, cover and stealth affect the battle directly.
2. **Complete localization.** Translate every interface, tutorial and scenario into Simplified Chinese and Russian, then German, Spanish, Brazilian Portuguese and Polish. Add language switching without leaving the current screen and native-language QA.
3. **Online hardening.** Add authenticated profiles, backed-up hosted storage, reconnect, authoritative input validation, latency compensation, and trustworthy competitive ranking. The current room service is suitable for a local or trusted server session; community content and ratings are stored on the server disk; rooms reset on restart.
4. **Content depth.** Add more handcrafted units, maps, scenario objectives, artillery and mount combat, richer equipment effects, siege systems, and persistence of per-fighter wounds in careers. The current 112 armies are generated variants built from eight original faction families.
5. **Replay and creative tools.** Persist compressed replays on the server, add director camera cuts and export, expand painting tools, and permit sharing of complete scenario packages.
6. **Accessibility and polish.** Add remappable controls, a keyboard navigable battle HUD, audio, performance settings, visual feedback for commands and route changes, and cross-browser QA.

## Verification target

The 1,000-fighter test constructs 500 per side, advances 300 steps (10 simulated seconds), checks finite positions, casualties and a complete snapshot. Browser checks cover setup, deployment, battle, results, editors, saving, replays, sharing and a two-client room. See `proof/verification.txt` for actual output and `proof/` for screenshots and a short battle recording.
