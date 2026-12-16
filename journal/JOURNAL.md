# Evidence Desk journal

Last updated by the daily run: **16 Dec 2026 16:55 IST**, market data as of the close of **2026-12-16**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,666.7 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 49, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1505 (541 closed, 964 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.7% | 3.0 | +2.2% | 4033 | +0.9% (t 1.65) | ASTERDM, DATAPATTNS, GLENMARK, MINDACORP, SUNPHARMA, TORNTPHARM |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.4% | 2.68 | +1.9% | 2784 | +1.0% (t 1.94) | ETERNAL, MINDACORP |
| Factor: top 10% by closeness to the 52-week high | leaning | +1.2% | 1.81 | +2.2% | 676 | +0.9% (t 2.2) | ANANDRATHI, ANURAS, APOLLOHOSP, ASAHIINDIA, ASTERDM, ATHERENERG, AUROPHARMA, AXISBANK, BOSCHLTD, CIPLA, COFORGE, CYIENT +37 |
| Up 10%+ in 10 days | leaning | +0.9% | 2.88 | +1.3% | 3913 | +0.5% (t 2.23) | BBOX, BLS, COHANCE, CRAFTSMAN, DATAPATTNS, FORTIS, PARADEEP, SAMMAANCAP |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.12 | +1.5% | 2961 | +0.6% (t 1.74) | BOSCHLTD, MCX, PRESTIGE, SHYAMMETL, UNOMINDA |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.55 | +1.0% | 8056 | +0.6% (t 2.73) | BELRISE, BERGEPAINT, BLS, CHOICEIN, CONCOR, CRAFTSMAN, CRISIL, DATAPATTNS, GLENMARK, KIRLOSENG, MINDACORP, PARADEEP +8 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.6% | -2.36 | -0.3% | 2466 | -0.4% (t -0.71) | ADANIPORTS, AWL, JSWINFRA, KAJARIACER, KIRLOSENG, RITES, SUPREMEIND, USHAMART, VMM, ZYDUSWELL |
| Close crosses below the 200-day average | avoid | -1.0% | -2.42 | -0.1% | 1718 | -0.3% (t -1.05) | FINCABLES, INFY, KIMS, SBILIFE, SYNGENE |
| Close above a rising 200-day average, first day | avoid | -1.0% | -1.88 | -0.1% | 1216 | -0.1% (t -0.25) | FSL, POWERINDIA |
| Close crosses above the 200-day average | avoid | -0.8% | -1.6 | +0.0% | 1812 | -0.5% (t -1.66) | BLS, EMAMILTD, FORTIS, POWERINDIA |
| OBV crosses above its 20-day EMA | avoid | -0.4% | -2.04 | +0.5% | 6574 | -0.2% (t -1.65) | CRISIL, DMART, GVT&D, HFCL, ICICIGI, KAJARIACER, KIRLOSENG, NESTLEIND, OLAELEC, PFOCUS, RAINBOW, RHIM +7 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-16: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 474 Nifty 500 stocks, Dhan daily data 2015-11-19 to 2026-12-16. In-sample: before 2023-12-17. Out-of-sample: 2023-12-17 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.58% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 4.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3083 | +1.8% (t 4.82) | 1533 | +1.0% (t 1.95) | +1.5% | 0.497 | 0.025588 | **near** |
| MACD crosses below its signal line | 24428 | +0.1% (t 0.57) | 13183 | +0.2% (t 1.94) | +0.8% | 0.474 | 0.02619 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10870 | +0.6% (t 2.33) | 6522 | +0.7% (t 1.9) | +1.1% | 0.517 | 0.028717 | **near** |
| Factor: top 10% by closeness to the 52-week high | 3174 | +0.7% (t 1.95) | 1593 | +0.8% (t 1.86) | +1.2% | 0.526 | 0.031443 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3751 | -0.0% (t -0.02) | 1823 | +1.5% (t 1.68) | +2.5% | 0.552 | 0.046479 | **drop** |
| Narrowest range in 7 days | 82167 | +0.0% (t 1.25) | 40983 | +0.1% (t 1.64) | +0.6% | 0.474 | 0.050503 | **drop** |
| Gap up 3%+ that holds into the close | 3129 | +0.1% (t 0.14) | 1597 | +0.7% (t 1.64) | +1.6% | 0.601 | 0.050503 | **drop** |
| Down 10%+ in 5 days | 7319 | +0.4% (t 1.01) | 3327 | +0.6% (t 1.5) | +1.8% | 0.535 | 0.066807 | **drop** |
| New 52-week closing high | 15694 | -0.0% (t -0.01) | 7807 | +0.5% (t 1.36) | +0.8% | 0.518 | 0.086915 | **drop** |
| Within 3% of the 52-week high, first day | 14565 | +0.2% (t 0.62) | 7519 | +0.4% (t 1.1) | +0.8% | 0.524 | 0.135666 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14407 | -0.2% (t -1.32) | 6795 | +0.2% (t 1.03) | +0.6% | 0.485 | 0.151505 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3083 | +1.4% (t 3.92) | 1533 | +0.6% (t 1.02) | +1.0% | 0.465 | 0.153864 | **drop** |
| New 52-week closing high on 1.5x average volume | 14965 | +0.3% (t 1.07) | 6460 | +0.5% (t 0.94) | +0.8% | 0.528 | 0.173609 | **drop** |
| Up day on 2x the 50-day average volume | 41455 | +0.2% (t 1.12) | 18312 | +0.1% (t 0.93) | +0.6% | 0.471 | 0.176186 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3705 | +0.4% (t 0.57) | 1738 | +0.7% (t 0.92) | +1.2% | 0.534 | 0.178786 | **drop** |
| Factor: highest 10% 60-day volatility | 3083 | +0.9% (t 1.86) | 1533 | +0.5% (t 0.86) | +1.0% | 0.456 | 0.194895 | **drop** |
| Down day on 3x the 50-day average volume | 8017 | -0.0% (t -0.2) | 3727 | +0.2% (t 0.85) | +0.9% | 0.474 | 0.197663 | **drop** |
| Close above the prior 100-day high | 12455 | +0.0% (t 0.1) | 6065 | +0.3% (t 0.82) | +0.6% | 0.506 | 0.206108 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61543 | +0.3% (t 2.3) | 31508 | +0.1% (t 0.8) | +0.5% | 0.475 | 0.211855 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8570 | +0.3% (t 1.11) | 3559 | +0.1% (t 0.6) | +0.5% | 0.477 | 0.274253 | **drop** |
| Up 10%+ in 10 days | 17202 | +0.1% (t 0.4) | 8223 | +0.1% (t 0.58) | +0.5% | 0.49 | 0.280957 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13675 | +0.2% (t 0.82) | 6471 | +0.2% (t 0.54) | +0.4% | 0.488 | 0.294599 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5089 | -0.1% (t -0.42) | 2301 | +0.2% (t 0.52) | +0.5% | 0.485 | 0.301532 | **drop** |
| Three down closes in a row above the 200-day average | 21629 | +0.5% (t 3.13) | 10918 | +0.1% (t 0.48) | +0.6% | 0.474 | 0.315614 | **drop** |
| Close above the prior 55-day high | 15809 | -0.1% (t -0.31) | 7631 | +0.1% (t 0.44) | +0.4% | 0.5 | 0.329969 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6837 | +0.1% (t 0.51) | 3198 | +0.1% (t 0.44) | +0.3% | 0.467 | 0.329969 | **drop** |
| New 52-week closing low | 5979 | -0.2% (t -0.44) | 3008 | +0.2% (t 0.33) | +1.1% | 0.515 | 0.3707 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3083 | +0.3% (t 0.78) | 1533 | +0.1% (t 0.19) | +0.5% | 0.472 | 0.424655 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 9036 | +0.5% (t 2.12) | 3840 | +0.0% (t 0.14) | +0.4% | 0.46 | 0.44433 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24523 | +0.1% (t 1.69) | 13298 | +0.0% (t 0.04) | +0.7% | 0.478 | 0.484047 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 16023 | -0.0% (t -0.14) | 7413 | +0.0% (t 0.01) | +0.2% | 0.485 | 0.496011 | **drop** |
| CCI(20) crosses above +100 | 32395 | +0.1% (t 1.15) | 15561 | -0.0% (t -0.04) | +0.4% | 0.48 | 0.515953 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1768 | -0.4% (t -0.81) | 851 | -0.0% (t -0.05) | +0.5% | 0.497 | 0.519939 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22640 | +0.0% (t 0.12) | 10152 | -0.0% (t -0.08) | +0.3% | 0.484 | 0.531881 | **drop** |
| Close above the prior 20-day high | 25028 | -0.2% (t -1.03) | 12235 | -0.0% (t -0.1) | +0.3% | 0.486 | 0.539828 | **drop** |
| RSI(14) crosses back above 30 | 7075 | -0.3% (t -1.06) | 4275 | -0.1% (t -0.13) | +0.9% | 0.467 | 0.551717 | **drop** |
| Narrowest range in 4 days and an inside bar | 67589 | +0.1% (t 1.46) | 29005 | -0.0% (t -0.28) | +0.5% | 0.465 | 0.610261 | **drop** |
| RSI(14) falls back below 70 | 13493 | +0.1% (t 0.65) | 5584 | -0.1% (t -0.29) | +0.2% | 0.493 | 0.614092 | **drop** |
| Money Flow Index(14) under 20 | 6168 | -0.2% (t -1.01) | 3267 | -0.1% (t -0.38) | +0.6% | 0.478 | 0.648027 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19313 | -0.1% (t -0.56) | 10215 | -0.1% (t -0.5) | +0.0% | 0.483 | 0.691462 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19549 | -0.1% (t -0.71) | 11041 | -0.1% (t -0.51) | +0.9% | 0.466 | 0.694974 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19897 | +0.4% (t 2.69) | 10486 | -0.1% (t -0.55) | +0.5% | 0.472 | 0.70884 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4637 | -0.2% (t -0.81) | 2318 | -0.2% (t -0.58) | +0.5% | 0.455 | 0.719043 | **drop** |
| RSI(2) under 5 | 23032 | +0.2% (t 1.45) | 12519 | -0.1% (t -0.62) | +0.7% | 0.468 | 0.732371 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13607 | +0.1% (t 0.42) | 5493 | -0.2% (t -0.68) | +0.0% | 0.494 | 0.751748 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18824 | +0.0% (t 0.35) | 11138 | -0.1% (t -0.68) | +0.4% | 0.482 | 0.751748 | **drop** |
| 20-day rate of change turns positive | 30706 | +0.1% (t 1.62) | 16116 | -0.1% (t -0.74) | +0.6% | 0.473 | 0.77035 | **drop** |
| TRIX(15) turns positive | 7520 | +0.0% (t 0.1) | 3707 | -0.2% (t -0.74) | +0.0% | 0.465 | 0.77035 | **drop** |
| MACD crosses above zero | 10482 | +0.0% (t 0.02) | 5497 | -0.2% (t -0.78) | +0.3% | 0.463 | 0.782305 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1690 | -0.5% (t -1.57) | 1059 | -0.3% (t -0.82) | +0.4% | 0.445 | 0.793892 | **drop** |
| Williams %R(14) crosses back above -80 | 38726 | -0.0% (t -0.23) | 22110 | -0.1% (t -0.9) | +0.8% | 0.474 | 0.81594 | **drop** |
| Close crosses above the 20-day average | 36226 | +0.0% (t 0.09) | 19155 | -0.1% (t -0.99) | +0.6% | 0.476 | 0.838913 | **drop** |
| Factor: lowest 10% 60-day volatility | 3083 | -0.6% (t -1.76) | 1533 | -0.5% (t -1.0) | -0.0% | 0.471 | 0.841345 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5888 | -0.5% (t -2.43) | 2934 | -0.3% (t -1.07) | -0.0% | 0.473 | 0.85769 | **drop** |
| MACD crosses above its signal line below zero | 13562 | +0.0% (t 0.07) | 7987 | -0.3% (t -1.11) | +0.5% | 0.459 | 0.8665 | **drop** |
| Money Flow Index(14) crosses above 80 | 15515 | -0.1% (t -0.48) | 7119 | -0.3% (t -1.14) | +0.0% | 0.47 | 0.872857 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15641 | +0.0% (t 0.39) | 7928 | -0.1% (t -1.17) | +0.3% | 0.462 | 0.879 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15705 | -0.1% (t -0.53) | 9341 | -0.3% (t -1.19) | +0.8% | 0.482 | 0.882977 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13534 | -0.0% (t -0.33) | 7201 | -0.2% (t -1.3) | +0.3% | 0.465 | 0.9032 | **drop** |
| OBV at a 50-day high while price is not | 22000 | +0.1% (t 0.58) | 10940 | -0.2% (t -1.32) | +0.3% | 0.458 | 0.906582 | **drop** |
| Bullish engulfing candle after a down day | 22280 | -0.0% (t -0.49) | 12511 | -0.2% (t -1.46) | +0.4% | 0.464 | 0.927855 | **drop** |
| Gap down 3%+ | 8144 | -0.4% (t -0.93) | 2929 | -0.6% (t -1.47) | +0.1% | 0.509 | 0.929219 | **drop** |
| Close crosses below the 200-day average | 9503 | -0.3% (t -1.57) | 5454 | -0.4% (t -1.48) | +0.3% | 0.442 | 0.930563 | **drop** |
| Close back inside the lower Bollinger band | 15707 | -0.1% (t -0.38) | 9341 | -0.4% (t -1.54) | +0.7% | 0.47 | 0.93822 | **drop** |
| Close above the Ichimoku cloud, first day | 16081 | -0.2% (t -1.59) | 8223 | -0.2% (t -1.61) | +0.3% | 0.466 | 0.946301 | **drop** |
| Close crosses above the 50-day average | 21305 | -0.2% (t -1.85) | 11514 | -0.2% (t -1.72) | +0.4% | 0.464 | 0.957284 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17088 | -0.0% (t -0.31) | 8336 | -0.4% (t -1.84) | +0.2% | 0.463 | 0.967116 | **drop** |
| Hammer after a 5-day decline | 9421 | -0.1% (t -0.46) | 6056 | -0.2% (t -1.84) | +0.7% | 0.481 | 0.967116 | **drop** |
| CCI(20) crosses back above -100 | 26855 | -0.1% (t -1.11) | 16133 | -0.3% (t -1.88) | +0.5% | 0.471 | 0.969946 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3083 | -0.4% (t -0.76) | 1533 | -0.8% (t -1.88) | -0.3% | 0.427 | 0.969946 | **drop** |
| OBV crosses above its 20-day EMA | 35795 | -0.2% (t -3.16) | 18582 | -0.2% (t -2.0) | +0.4% | 0.469 | 0.97725 | **drop** |
| Close crosses above the 200-day average | 9647 | -0.5% (t -3.22) | 5255 | -0.6% (t -2.08) | +0.1% | 0.458 | 0.981237 | **drop** |
| Close above a rising 200-day average, first day | 6386 | -0.1% (t -0.27) | 3544 | -0.6% (t -2.11) | +0.1% | 0.459 | 0.982571 | **drop** |
| Parabolic SAR flips below price | 26780 | -0.0% (t -0.65) | 14511 | -0.2% (t -2.2) | +0.4% | 0.471 | 0.986097 | **drop** |
| RSI(14) crosses above 50 | 34152 | -0.1% (t -0.91) | 18057 | -0.2% (t -2.71) | +0.5% | 0.468 | 0.996636 | **drop** |
| Supertrend(10, 3) turns up | 7631 | -0.4% (t -2.19) | 4320 | -0.6% (t -2.92) | -0.1% | 0.451 | 0.99825 | **drop** |
| Relative strength line crosses above its 50-day average | 23791 | -0.3% (t -2.74) | 11669 | -0.3% (t -3.01) | +0.2% | 0.464 | 0.998694 | **drop** |

How to read: *vs average stock* is the extra 21-day return over the average Nifty 500 stock on the same days, with a t-statistic clustered by month (2 or more is the usual bar for one idea; with 78 ideas the bar is higher, which is what the p-value column and Holm's correction handle). Rules, fixed before the results:

> (written before the results were seen, 26 Nov 2026; do not loosen them after a bad run):
>   * Event: the first day a condition becomes true (not every day it stays true). Cross-sectional factors
>     (momentum, low volatility, short-term reversal, 52-week-high proximity) are formed every 21 trading days.
>   * Outcome: the stock's return over the next 21 trading days, bought at the signal day's close:
>       - abnormal = stock return minus the equal-weighted average of all stocks over the same 21 days
>         (the "average stock" baseline, so a rising market or the universe's small-cap tilt does not count as skill)
>       - net vs Nifty = stock return minus the Nifty 50's return minus 0.25% round-trip delivery charges
>         (STT 0.1% each side, stamp, exchange, GST; config/trading.json)
>   * Split: in-sample = everything before the last 3 years; out-of-sample = the last 3 years.
>   * Statistics are clustered by calendar month: cases on the same days move together, so counting each stock as an
>     independent case would overstate the evidence by 10x or more. t = mean of monthly averages / standard error.
>   * KEEP (buy-side) only if: in-sample abnormal > 0 with t >= 2, out-of-sample abnormal > 0 with a one-sided p-value
>     that survives Holm's correction across EVERY indicator tested (the many-ideas test), out-of-sample net vs Nifty
>     > 0 after charges, and at least 100 out-of-sample cases in 12 or more months.
>   * AVOID (warning) is the mirror image: significantly worse than the average stock in both periods.
>   * Everything else is DROPPED. Survivorship bias: the universe is today's Nifty 500, which flatters every
>     indicator; the abnormal-return baseline uses the same universe, which cancels part of it.

### Fired on the last session

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, BALRAMCHIN, BBOX, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DATAPATTNS, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GABRIEL, GLAND, GROWW, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, LAURUSLABS and 19 more
- near: Factor: top 10% by closeness to the 52-week high: ANANDRATHI, ANURAS, APOLLOHOSP, ASAHIINDIA, ASTERDM, ATHERENERG, AUROPHARMA, AXISBANK, BOSCHLTD, CIPLA, COFORGE, CYIENT, DATAPATTNS, DLF, EICHERMOT, EIHOTEL, ENDURANCE, ETERNAL, FORCEMOT, GLENMARK, HAL, INDHOTEL, INDIGO, INOXINDIA, ITCHOTELS, KALYANKJIL, KPRMILL, LALPATHLAB, LGEINDIA, MANKIND and 19 more
- near: MACD crosses below its signal line: 360ONE, ANANTRAJ, ANGELONE, ANURAS, AUROPHARMA, AXISBANK, BALRAMCHIN, BANKBARODA, BANKINDIA, CENTRALBK, COALINDIA, CUPID, DEVYANI, FACT, GRASIM, GRSE, HEGAM, ITCHOTELS, JBMA, JKTYRE, JYOTICNC, KFINTECH, KPRMILL, KSB, MAHABANK, MEDANTA, MOTILALOFS, NATIONALUM, NH, NIACL and 9 more
- near: Relative strength line vs Nifty at a 1-year high: ETERNAL, MINDACORP

## Every recommendation and what happened

The desk printed **1505 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 541 (target 142, stop 238, time exit 161); open: 964.
- All plans, including open ones marked to the last close: average -0.3%, -0.4% vs the Nifty, 0.462 beat the Nifty, Rs -438,589 if every plan had been taken.
- Closed plans only: average -0.1%, Rs -140,780.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 585 | 300 | 80 / 100 / 120 | +0.2% | -0.5% | -82,502 |
| nr7 | 279 | 67 | 27 / 33 / 7 | +0.1% | +0.5% | -57,582 |
| don55 | 268 | 74 | 17 / 47 / 10 | -0.8% | -0.3% | -101,800 |
| hi52v | 144 | 30 | 2 / 24 / 4 | -1.6% | -0.9% | -122,078 |
| qdrop10 | 97 | 25 | 6 / 17 / 2 | -1.8% | -1.6% | -54,655 |
| volbreak | 49 | 22 | 4 / 11 / 7 | -0.5% | -0.4% | 1,316 |
| macd0 | 33 | 5 | 2 / 3 / 0 | -0.7% | +0.3% | -15,510 |
| downtrend | 24 | 17 | 4 / 2 / 11 | +1.1% | -0.4% | 1,303 |
| qdrop | 24 | 1 | 0 / 1 / 0 | -0.8% | -0.7% | -7,099 |
| rsnew | 2 | 0 | 0 / 0 / 0 | +0.3% | +0.9% | 18 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 120 | -1.0% | 0.417 |
| rising | 809 | +0.0% | 0.467 |
| score0 | 267 | -1.3% | 0.363 |
| score2 | 399 | -1.2% | 0.434 |
| score4 | 270 | +0.1% | 0.496 |
| score6 | 143 | +1.0% | 0.531 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 | UNOMINDA | nr7 | 1442 | 1346 | 1586 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | TORNTPHARM | hi52v | 5180 | 4940 | 5540 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | TDPOWERSYS | qdrop10 | 615 | 552 | 710 | 79 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | TATACHEM | nr7 | 670 | 619 | 747 | 74 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | SYRMA | flag | 1596 | 1440 | 1830 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | SUNPHARMA | hi52v | 2085 | 1975 | 2250 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | SUNDARMFIN | nr7 | 4240 | 4010 | 4585 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | STARHEALTH | nr7 | 614 | 580 | 665 | 81 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | SONACOMS | flag | 981 | 921 | 1071 | 50 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | SOLARINDS | flag | 19975 | 18725 | 21850 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | SANSERA | flag | 5270 | 4880 | 5860 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | SAILIFE | flag | 2070 | 1915 | 2305 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | RUBICON | hi52v | 2130 | 1875 | 2515 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | PGEL | nr7 | 561 | 504 | 647 | 87 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | NETWEB | flag | 4370 | 3985 | 4950 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | NAVINFLUOR | flag | 11700 | 10975 | 12800 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | MINDACORP | hi52v | 807 | 741 | 906 | 61 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | MAHABANK | qdrop10 | 94.8 | 72.3 | 128.6 | 222 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | LT | don55 | 4290 | 4095 | 4585 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | KALYANKJIL | flag | 703 | 643 | 793 | 71 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | ITCHOTELS | nr7 | 201.5 | 191.0 | 217.25 | 248 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | INOXINDIA | flag | 2385 | 2200 | 2665 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | ICICILIFE | nr7 | 467.0 | 439.5 | 508.5 | 107 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | HEGAM | qdrop10 | 334.5 | 288.5 | 403.5 | 108 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | HDFCLIFE | nr7 | 613 | 582 | 660 | 81 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | GRASIM | nr7 | 3135 | 3000 | 3340 | 15 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | GODREJPROP | nr7 | 1912 | 1782 | 2108 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | GLENMARK | hi52v | 3125 | 2920 | 3435 | 16 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | GESHIP | qdrop10 | 1544 | 1384 | 1784 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | FLUOROCHEM | flag | 5520 | 5160 | 6060 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | ENGINERSIN | flag | 301.5 | 270.5 | 348.0 | 161 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | EIHOTEL | nr7 | 375.0 | 350.0 | 412.5 | 133 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | DOMS | nr7 | 2350 | 2175 | 2615 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | DATAPATTNS | hi52v | 5050 | 4400 | 6030 | 7 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | CYIENT | flag | 1454 | 1314 | 1664 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | COFORGE | flag | 2260 | 2100 | 2500 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | CGCL | nr7 | 247.0 | 221.5 | 285.25 | 196 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | CARBORUNIV | nr7 | 1094 | 1016 | 1212 | 45 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | BRIGADE | nr7 | 597 | 553 | 663 | 83 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | BOSCHLTD | flag | 58100 | 53800 | 64600 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | BLS | don55 | 248.25 | 224.75 | 283.5 | 201 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | BANKINDIA | qdrop10 | 163.25 | 148.0 | 186.25 | 306 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | AZAD | flag | 2655 | 2445 | 2970 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | ASTERDM | hi52v | 873 | 805 | 975 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | ASAHIINDIA | nr7 | 1216 | 1130 | 1346 | 41 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | APARINDS | flag | 14675 | 13175 | 16925 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | AETHER | flag | 1922 | 1786 | 2126 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | AEGISVOPAK | flag | 309.0 | 284.0 | 346.5 | 161 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | 360ONE | flag | 1244 | 1160 | 1370 | 40 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | WOCKPHARMA | flag | 2340 | 2125 | 2665 | 21 | no | open | 1 | -3.7% | -2.8% | -1,962 |
| 2026-12-15 | URBANCO | flag | 193.75 | 175.0 | 222.0 | 258 | no | open | 1 | -0.5% | +0.4% | -365 |
| 2026-12-15 | TITAN | nr7 | 4785 | 4530 | 5170 | 10 | no | open | 1 | -1.1% | -0.2% | -630 |
| 2026-12-15 | TDPOWERSYS | qdrop10 | 617 | 548 | 721 | 72 | no | open | 1 | -0.3% | +0.7% | -223 |
| 2026-12-15 | SYRMA | flag | 1608 | 1448 | 1848 | 31 | no | open | 1 | -0.8% | +0.1% | -528 |
| 2026-12-15 | SYNGENE | nr7 | 453.5 | 422.5 | 500.0 | 110 | no | stop | 1 | -6.8% | -5.9% | -3,535 |
| 2026-12-15 | SUNPHARMA | hi52v | 2045 | 1935 | 2210 | 24 | no | open | 1 | +1.9% | +2.8% | 820 |
| 2026-12-15 | STLTECH | qdrop10 | 530 | 456 | 641 | 67 | no | open | 1 | -1.3% | -0.4% | -568 |
| 2026-12-15 | STARHEALTH | flag | 614 | 580 | 665 | 81 | no | open | 1 | -0.1% | +0.8% | -165 |
| 2026-12-15 | SONACOMS | flag | 999 | 941 | 1086 | 50 | no | open | 1 | -1.8% | -0.9% | -1,025 |
| 2026-12-15 | SOLARINDS | flag | 20100 | 18825 | 22025 | 2 | no | open | 1 | -0.6% | +0.3% | -330 |
| 2026-12-15 | SIEMENS | macd0 | 3700 | 3480 | 4030 | 13 | no | open | 1 | +1.8% | +2.7% | 725 |
| 2026-12-15 | SHRIPISTON | volbreak | 4740 | 4030 | 5805 | 7 | no | open | 1 | -2.4% | -1.5% | -877 |
| 2026-12-15 | SBIN | nr7 | 1120 | 1066 | 1202 | 44 | no | open | 1 | -4.1% | -3.2% | -2,147 |
| 2026-12-15 | SANSERA | hi52v | 5410 | 5040 | 5970 | 9 | no | open | 1 | -2.6% | -1.7% | -1,366 |
| 2026-12-15 | SAILIFE | flag | 2075 | 1910 | 2325 | 24 | no | open | 1 | -0.3% | +0.6% | -273 |
| 2026-12-15 | RUBICON | don55 | 2050 | 1805 | 2420 | 20 | no | open | 1 | +3.9% | +4.8% | 1,514 |
| 2026-12-15 | RRKABEL | qdrop10 | 1600 | 1458 | 1814 | 31 | no | open | 1 | +1.0% | +1.9% | 394 |
| 2026-12-15 | RKFORGE | hi52v | 914 | 845 | 1018 | 54 | no | open | 1 | -0.8% | +0.1% | -520 |
| 2026-12-15 | PRIVISCL | hi52v | 3955 | 3695 | 4345 | 12 | no | open | 1 | -0.5% | +0.4% | -334 |
| 2026-12-15 | PPLPHARMA | don55 | 273.0 | 252.5 | 304.0 | 183 | no | open | 1 | -1.6% | -0.7% | -908 |
| 2026-12-15 | POWERINDIA | nr7 | 30750 | 27700 | 35350 | 1 | no | open | 1 | +1.2% | +2.1% | 283 |
| 2026-12-15 | PNB | nr7 | 145.25 | 134.0 | 162.25 | 344 | no | open | 1 | -1.5% | -0.6% | -864 |
| 2026-12-15 | NYKAA | nr7 | 377.0 | 351.0 | 416.0 | 132 | no | open | 1 | -0.2% | +0.7% | -243 |
| 2026-12-15 | NETWEB | flag | 4410 | 4020 | 4995 | 11 | no | open | 1 | -0.9% | +0.0% | -554 |
| 2026-12-15 | NAVINFLUOR | flag | 11775 | 11025 | 12900 | 4 | no | open | 1 | -0.7% | +0.2% | -462 |
| 2026-12-15 | MPHASIS | macd0 | 2525 | 2340 | 2805 | 19 | no | open | 1 | -2.5% | -1.6% | -1,317 |
| 2026-12-15 | MOTHERSON | macd0 | 169.0 | 156.0 | 188.5 | 295 | no | open | 1 | -0.4% | +0.5% | -310 |
| 2026-12-15 | MINDACORP | hi52v | 798 | 732 | 897 | 62 | no | open | 1 | +1.2% | +2.1% | 462 |
| 2026-12-15 | MEDANTA | macd0 | 1522 | 1418 | 1678 | 32 | no | open | 1 | -1.1% | -0.2% | -666 |
| 2026-12-15 | MANKIND | don55 | 2820 | 2650 | 3075 | 17 | no | open | 1 | -0.5% | +0.4% | -358 |

Full ledger: `journal/recommendations.json` (1505 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-19 (out-of-sample from 2024-12-16, 497 stocks). 6 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 238 | +1.51% | +1.35% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 239 | +1.36% | +1.21% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1007 | +1.35% | +1.19% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 803 | +1.24% | +1.09% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2023 | +0.96% | +0.80% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 741 | +0.84% | +0.69% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 162 | +0.78% | +0.62% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2525 | +0.68% | +0.53% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1479 | +0.66% | +0.51% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3096 | +0.62% | +0.47% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2469 | +0.41% | +0.26% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1701 | +0.41% | +0.25% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1059 | +0.35% | +0.20% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1336 | +0.28% | +0.13% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6431 | +0.25% | +0.10% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1915 | +0.21% | +0.05% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 857 | +0.18% | +0.03% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2841 | +0.17% | +0.01% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3189 | +0.14% | -0.01% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 114 | +0.12% | -0.03% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 519 | +0.10% | -0.06% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9146 | +0.06% | -0.09% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 2982 | +0.05% | -0.10% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 868 | +0.04% | -0.12% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1475 | -0.02% | -0.18% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1414 | -0.02% | -0.18% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1066 | -0.09% | -0.24% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 47 | -0.11% | -0.26% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1391 | -0.15% | -0.30% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-13 to 2026-12-15), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1830 | -0.24% | 39% | -6.88 | no | -84012 |
| 12:30 | 1830 | -0.05% | 43% | -2.23 | no | 19626 |
| 15:00 | 1830 | -0.10% | 41% | -9.52 | no | -42795 |

## Rule changes

- 2026-12-16: now favoured: Factor: top 10% by closeness to the 52-week high; no longer a warning: Bullish engulfing candle after a down day; no longer a warning: Factor: bottom 10% by 12-1 month return (losers); no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-12-15: now a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-12-14: no longer a warning: Stochastic(14,3) %K crosses above %D below 20; no longer a warning: Supertrend(10, 3) turns up
- 2026-12-11: now favoured: Up day on 2x the 50-day average volume; now a warning: Bullish engulfing candle after a down day; now a warning: Stochastic(14,3) %K crosses above %D below 20; now a warning: Supertrend(10, 3) turns up; no longer a warning: Up-day volume 1.5x down-day volume over 50 days, above the 50-day average
- 2026-12-08: now a warning: Up-day volume 1.5x down-day volume over 50 days, above the 50-day average
- 2026-12-07: no longer favoured: Up day on 2x the 50-day average volume; now a warning: Close above a rising 200-day average, first day; no longer a warning: 20-day EMA crosses above the 50-day EMA
- 2026-12-04: no longer favoured: Factor: top 10% by 12-month return skipping the last month (momentum); no longer favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-03: Relative strength line crosses above its 50-day average removed from avoid; now favoured: Factor: top 10% by 12-month return skipping the last month (momentum); now favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

- **2026-12-16** (run 16 Dec 2026 16:55 IST): Nifty 50 closed at 25,666.7 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 49, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1505 (541 closed, 964 open).
- **2026-12-15** (run 15 Dec 2026 16:58 IST): Nifty 50 closed at 25,900.6 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 8 for rising markets, 1 for weak markets. Trade plans printed: 79, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1456 (428 closed, 1028 open).
- **2026-12-14** (run 14 Dec 2026 16:46 IST): Nifty 50 closed at 25,931.5 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 49, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1377 (293 closed, 1084 open).
- **2026-12-11** (run 14 Dec 2026 09:25 IST): Nifty 50 closed at 25,921.8 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 36, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1328 (259 closed, 1069 open).
- **2026-12-10** (run 10 Dec 2026 16:54 IST): Nifty 50 closed at 25,719.5 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 2 for weak markets. Trade plans printed: 55, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1292 (234 closed, 1058 open).
- **2026-12-09** (run 09 Dec 2026 16:57 IST): Nifty 50 closed at 25,963.3 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 2 for weak markets. Trade plans printed: 61, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1237 (210 closed, 1027 open).
- **2026-12-08** (run 08 Dec 2026 16:55 IST): Nifty 50 closed at 25,935.3 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 2 for weak markets. Trade plans printed: 74, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1176 (189 closed, 987 open).
- **2026-12-07** (run 07 Dec 2026 16:44 IST): Nifty 50 closed at 25,921.2 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 9 for rising markets, 1 for weak markets. Trade plans printed: 88, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1102 (163 closed, 939 open).
- **2026-12-04** (run 07 Dec 2026 09:22 IST): Nifty 50 closed at 25,698.9 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 9 for rising markets, 1 for weak markets. Trade plans printed: 45, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1014 (145 closed, 869 open).
- **2026-12-03** (run 03 Dec 2026 16:56 IST): Nifty 50 closed at 25,648.5 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 8 for rising markets, 1 for weak markets. Trade plans printed: 53, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 969 (116 closed, 853 open).
- **2026-12-02** (run 02 Dec 2026 16:57 IST): Nifty 50 closed at 25,670.0 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 3 for weak markets. Trade plans printed: 55, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 916 (92 closed, 824 open).
- **2026-12-01** (run 01 Dec 2026 16:56 IST): Nifty 50 closed at 25,893.2 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 3 for weak markets. Trade plans printed: 67, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 861 (67 closed, 794 open).
- **2026-11-30** (run 30 Nov 2026 16:43 IST): Nifty 50 closed at 26,150.5 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 9 for rising markets, 1 for weak markets. Trade plans printed: 107, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 794 (51 closed, 743 open).
- **2026-11-27** (run 30 Nov 2026 09:27 IST): Nifty 50 closed at 25,607.2 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 8 for rising markets, 1 for weak markets. Trade plans printed: 53, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 687 (31 closed, 656 open).
- **2026-11-26** (run 26 Nov 2026 22:27 IST): Nifty 50 closed at 25,884.5 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 8 for rising markets, 1 for weak markets. Trade plans printed: 81, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 634 (26 closed, 608 open).

## How the desk works

**One run a day.** A single Claude scheduled task runs at 8:43 AM IST on weekdays. It starts the live price feed
(`live-feed.yml`), then the daily refresh (`dhan-refresh.yml`), then republishes the Evidence Desk and the Trading
Terminal. There are no GitHub timers: GitHub's own scheduler started jobs 5 to 10 hours late, so it was removed.
Because the refresh runs in the morning, the desk shows the previous trading day's close until the next morning run;
during market hours the prices tick from the live feed. (An evening close update is being added separately.)

**What the daily refresh does, in order** (`scripts/dhan_refresh/refresh.py --with-tech`):
1. Logs in to Dhan fresh with TOTP and checks the data (Nifty present, no future bars, no 25%+ one-day jumps).
2. Pulls 11 years of daily bars for the Nifty 500 (`tech_model.fetch`).
3. Re-runs the technical model's back-test of 30 desk signals (`tech_model.py`): each signal must beat the average stock
   in the first years and again in the last 2 years, in rising and weak markets separately. Signals are promoted or
   dropped automatically.
4. Value model, portfolio fit, research screener, risk lab (GARCH volatility, conformal ranges, and the joint
   many-signals test), then the trade plan (`tradeplan.py`): entry at the close, stop from the stock's volatility over
   21 sessions, target 1.5x the risk, size from Rs 1,00,000 capital and Rs 1,000 maximum loss per trade, charges
   included, 10,000 replays for the odds.
5. A trade plan is a real call only if every check passes: reward to risk, expected value after charges, turnover,
   position cap, daily loss limit, the many-signals test, and no results meeting while held.
6. The live track record (`track.py`) logs the day's picks before the outcome is known and scores them 10 and 21
   sessions later.
7. This journal (`journal.py`): adds the day's plans to the ledger, scores every past plan on the new bars, re-runs
   the indicator back-test (`indicator_lab.py`), and rebuilds this file.

**Why "no trade" is the usual answer.** With dozens of signals tested at once, some look good by luck. The
many-signals test (and Holm's correction in the indicator lab) asks whether a result is still convincing after
allowing for that. When nothing survives, the honest output is no call.

**Where things live.** Desk: https://claude.ai/artifact/QHCtbgKuHA17eSSS4zbd9h. Code: `scripts/dhan_refresh/`.
Journal: `journal/` in the repo, copied to the project's files as `journal/JOURNAL.md` by the daily task.

## Stock-pick factors (monthly portfolios of 30, net of charges)

Back-test 2015-11-19 to 2026-12-16 on 487 stocks; out of sample from 2023-12-17. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

| Rule | Verdict | In-sample vs avg stock /month (t) | Out-of-sample vs avg stock (t) | OOS net vs Nifty /month | OOS a year | Nifty a year | OOS worst fall | Turnover |
|---|---|---|---|---|---|---|---|---|
| Momentum 12-1: top 30 by 12-month return, skipping the last month | LEANING | +1.98% (5.03) | +1.21% (1.8) | +1.87% | +29.5% | +6.2% | -30% | 29% |
| Risk-adjusted momentum (NSE Momentum 30 style): 6- and 12-month return divided by volatility | LEANING | +1.63% (4.14) | +0.85% (1.27) | +1.49% | +24.6% | +6.2% | -26% | 36% |
| Residual momentum: 12-1 month return left after the Nifty's move, divided by its own noise | LEANING | +1.28% (3.6) | +0.91% (1.7) | +1.55% | +25.8% | +6.2% | -27% | 33% |
| Closest to the 52-week high | DROP | +0.39% (1.0) | +0.03% (0.06) | +0.53% | +12.0% | +6.2% | -21% | 76% |
| Low volatility: lowest 1-year volatility | DROP | -0.62% (-1.58) | -0.76% (-1.29) | -0.03% | +5.8% | +6.2% | -15% | 9% |
| Low beta: least sensitive to the Nifty over 1 year | DROP | +0.16% (0.4) | -0.36% (-0.84) | +0.34% | +10.8% | +6.2% | -16% | 18% |
| Momentum + low volatility blend (average of the two scores) | DROP | +0.33% (0.88) | -0.36% (-0.7) | +0.28% | +9.4% | +6.2% | -19% | 32% |
| Momentum when the Nifty is above its 200-day average, low volatility when it is below | LEANING | +1.34% (3.15) | +0.19% (0.3) | +0.83% | +16.8% | +6.2% | -14% | 33% |
| 3-year losers (price-only value proxy, long-term reversal) | DROP | +1.06% (1.5) | -0.08% (-0.27) | +0.60% | +13.0% | +6.2% | -20% | 23% |

- Not tested: Value (cheap on book value or earnings): needs point-in-time fundamentals, which this repo does not store.
- Not tested: Quality (high ROE, low debt, steady earnings): needs point-in-time fundamentals, which this repo does not store.

### Factor picks, live record

| Formed | Rule | Names | Settled | Portfolio | Nifty | Net vs Nifty | P&L (Rs) |
|---|---|---|---|---|---|---|---|
| 2026-12-01 | mom12_1 (leaning) | 30 | open | n/a | n/a | n/a |  |
| 2026-12-01 | mom_nse (leaning) | 30 | open | n/a | n/a | n/a |  |
| 2026-12-01 | resid_mom (leaning) | 30 | open | n/a | n/a | n/a |  |
| 2026-12-01 | mom_trend (leaning) | 30 | open | n/a | n/a | n/a |  |

