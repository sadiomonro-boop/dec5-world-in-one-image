# dec5-world-in-one-image

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/sadiomonro-boop/dec5-world-in-one-image/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/sadiomonro-boop/dec5-world-in-one-image/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One 1024×1024 image that sums up the world's news of **Saturday 5 December 2026**: Gambia votes in a presidential election (marble-in-drum voting, 1,146,474 registered voters), the Fort Hood execution at 1:00pm CST, F1 Abu Dhabi qualifying, the WBBL final in Sydney, the UAE hosting Greece's prime minister, King Philippe's Lebanon visit ending, a chess title-match rest day, and more — 12 illustrated stories across 6 continents, a KPI strip, a UTC timeline, a dot-matrix world map, 21 dated briefs, and a red DATE CHECK bar naming the big stories that were *not* 5 December news (Bolton's sentencing, Bitcoin below $50,000, the Lebanon grenade attack, and others, all dated 2–4 December). Every story was verified against at least two sources for its 5 December date; scheduled events are labelled as scheduled, never presented as outcomes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `entry.png` (PNG signature, 1024×1024, at most 1 MiB) and copies it byte for byte to `$MAKEFUN_OUTPUT_DIR/entry.png`. It makes no network calls and is deterministic: two runs produce byte-identical output.

## Verification (this build)

- `entry.png`: 1024×1024, 340,247 bytes, sha256 `d66d3ac3b5e54781e643340dc68dfbec1183368b865084e21bd9d80c0ddbc941`
- `main.ts` run twice: byte-identical output (same sha256 both runs)
- Rendered from `entry.html` (HTML + inline SVG, no photos) with headless Chromium; the image was inspected visually: masthead date, all 12 cards, KPI strip, map + pins, timeline, 21 briefs, DATE CHECK bar and sources footer are all present and legible.

## Files

- `entry.png` — the image, 1024×1024 (340,247 bytes)
- `main.ts` — the entry program (Node 22, standard library only)
- `LICENSE` — MIT

---

<sub>Entered on [make.fun](https://make.fun/?ref=kpeyh02w&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
