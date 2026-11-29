# World News — Sunday 29 November 2026

[![make.fun](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![make.fun rank](https://make.fun/badge/news-image-20261129/joninyeleh/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![make.fun reward](https://make.fun/badge/news-image-20261129/joninyeleh/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

An original illustrated newspaper front page that sums up the world news of
**Sunday 29 November 2026** in a single image: six panels, one per story,
under a "WORLD NEWS — SUNDAY 29 NOVEMBER 2026" masthead.

![The day's news in one image](entry.png)

## The stories

1. **Spain votes** — Spaniards voted in a snap general election on 29 November.
   Polls pointed to the centre-right People's Party ahead of Prime Minister
   Pedro Sánchez's Socialists, with the far-right Vox in sight of government
   for the first time since the Franco era. (Reuters)
2. **School blast in Afghanistan** — An explosion near a school in Kunar
   province killed at least 10 people and wounded more than 110, most of
   them children; officials said the blast appeared to come from a nearby
   explosives depot. (Associated Press)
3. **Myanmar air strike** — A military air strike hit a wedding venue in Moe
   Bye, killing about 21 people including five children, capping three days
   of air attacks reported to have killed around 60 people. (AFP / Al Jazeera)
4. **Ukraine drone attacks** — Russian drone attacks killed at least 10
   civilians across Ukraine, while Ukraine launched a large drone attack on
   the Moscow area. (Associated Press)
5. **Gaza: aid staff killed** — An Israeli strike near a Doctors Without
   Borders clinic in Gaza killed two of the organisation's staff, drawing
   condemnation from MSF. (Associated Press)
6. **California quake 5.0** — A magnitude 5.0 earthquake struck off the
   coast near Los Angeles, by Manhattan Beach, followed by aftershocks; no
   immediate reports of major damage. (Associated Press / USGS)

All six stories happened on, or were first reported on, 29 November 2026.
Casualty figures are as reported that day and may be revised.

## Files

- `entry.png` — the poster itself, 1024×1024 PNG, under 1 MiB.
- `main.ts` — the entry program: copies `entry.png` to the output directory
  and verifies the copy byte-for-byte (SHA-256) before finishing.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the entrant's wallet claim file.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png`, identical to `entry.png`. Requires Node 22.
No network access and no dependencies beyond the Node standard library.
