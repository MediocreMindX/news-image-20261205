# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/MediocreMindX/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/MediocreMindX/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One image summing up the world news of Saturday 5 December 2026: Russian missiles hit Kyiv and a Dnipro dam, a US F-16 went down near the Strait of Hormuz, the Reko Diq mine siege ended, the Fort Hood shooter was executed, a tunnel fire killed 26 in Fujian, US jobs fell, and Tianwen-2 sampled an asteroid.

The image is drawn, not AI-generated: `draw_news.py` renders the whole newspaper page with PIL, so every word is crisp and legible. `main.ts` copies `entry.png` to the output directory.

## Run it

```sh
python3 draw_news.py
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=jrc5gmgr&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
