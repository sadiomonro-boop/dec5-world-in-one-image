# dec5-world-in-one-image

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/sadiomonro-boop/dec5-world-in-one-image/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/sadiomonro-boop/dec5-world-in-one-image/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One 1024×1024 image that sums up the world's news of **Saturday 5 December 2026**: Gambia votes in a presidential election (marble-in-drum voting, 1,146,474 registered voters), the Fort Hood execution at 1:00pm CST, F1 Abu Dhabi qualifying, the WBBL final in Sydney, the Doha Forum opening (6,750 delegates from 126 countries), Lucy Bronze's 150th England cap at Wembley, the UAE hosting Greece's prime minister, King Philippe's Lebanon visit ending, a chess title-match rest day, and more — 12 illustrated stories across 6 continents, a KPI strip, a UTC timeline, a dot-matrix world map, 21 dated briefs, and a red DATE CHECK bar naming the big stories that were *not* 5 December news (Bolton's sentencing, Bitcoin below $50,000, the Lebanon grenade attack, and others, all dated 2–4 December). Every story was verified against at least two sources for its 5 December date; scheduled events are labelled as scheduled, never presented as outcomes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `entry.png` (PNG signature, 1024×1024, at most 1 MiB) and copies it byte for byte to `$MAKEFUN_OUTPUT_DIR/entry.png`. It makes no network calls and is deterministic: two runs produce byte-identical output.

## Verification (this build)

- `entry.png`: 1024×1024, 344,589 bytes, sha256 `995525f9e64dcc135eb12b74cc2b92fbe475bb3d2597093aade69a469f3617da`
- `main.ts` run twice: byte-identical output (same sha256 both runs)
- Local `makefun check` (fresh kit CLI): 5 passed, 1 failed, 15 skipped, 3 checked at submission — the only failure is `transcripts_present` (expected: the transcript bundle is made by the coordinator at bundle time). Kit copy is level 119; the site is at level 120 (see BUILD-REPORT.json notes for the coordinator).
- Rendered from `entry.html` (HTML + inline SVG, no photos) with headless Chromium; the image was inspected visually: masthead date, all 12 cards, KPI strip, map + pins, timeline, 21 briefs, DATE CHECK bar and sources footer are all present and legible.

## Files

- `entry.png` — the image, 1024×1024 (344,589 bytes)
- `main.ts` — the entry program (Node 22, standard library only)
- `LICENSE` — MIT

---

<sub>Entered on [make.fun](https://make.fun/?ref=kpeyh02w&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
