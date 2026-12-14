# Evidence Desk journal

Last updated by the daily run: **14 Dec 2026 16:46 IST**, market data as of the close of **2026-12-14**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,931.5 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 49, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1377 (293 closed, 1084 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.7% | 3.0 | +2.2% | 4074 | +0.9% (t 1.66) | ANGELONE, BOSCHLTD, MEDANTA, MINDACORP |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.5% | 2.61 | +2.0% | 2789 | +1.0% (t 1.95) | ANGELONE, BOSCHLTD, CYIENT, ICICIBANK, LAURUSLABS, NAVINFLUOR |
| Up 10%+ in 10 days | leaning | +0.9% | 2.95 | +1.3% | 3872 | +0.5% (t 2.25) | AVANTIFEED, CGCL, CONCORDBIO, ENDURANCE, HSCL, NAVINFLUOR, ZENSARTECH |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.25 | +1.5% | 2966 | +0.6% (t 1.74) | MANKIND, PPLPHARMA, SAILIFE |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.5 | +1.0% | 8085 | +0.6% (t 2.74) | ANGELONE, APOLLOTYRE, ASTERDM, AVANTIFEED, BOSCHLTD, CAMS, CROMPTON, DELHIVERY, DOMS, EIHOTEL, ENDURANCE, FACT +14 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.6% | -2.36 | -0.4% | 2468 | -0.3% (t -0.7) | BAJAJHFL, ONGC, RELIANCE, VMM |
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.2% | -1.72 | -0.4% | 525 | -0.6% (t -0.86) | ABREL, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BDL, BLS, CESC, COCHINSHIP, DALBHARAT +37 |
| Close crosses below the 200-day average | avoid | -1.1% | -2.52 | -0.1% | 1689 | -0.3% (t -1.05) | AFFLE, KARURVYSYA, NHPC, STLTECH, TATAELXSI |
| Close above a rising 200-day average, first day | avoid | -1.0% | -2.0 | -0.2% | 1210 | -0.1% (t -0.23) | CAMS, ELGIEQUIP, NAUKRI, POLYMED, RAINBOW |
| Close crosses above the 200-day average | avoid | -0.8% | -1.59 | +0.0% | 1798 | -0.4% (t -1.65) | CAMS, ELGIEQUIP, FORTIS, IREDA, JKTYRE, LICI, MGL, MRF, POLYMED, RAINBOW |
| OBV crosses above its 20-day EMA | avoid | -0.4% | -2.03 | +0.5% | 6561 | -0.2% (t -1.64) | AJANTPHARM, ALKEM, ARE&M, CAMS, DRREDDY, HUDCO, ICICILIFE, KIMS, LTF, MPHASIS, NBCC, NETWEB +2 |
| Bullish engulfing candle after a down day | avoid | -0.3% | -1.71 | +0.5% | 4447 | -0.0% (t -0.05) | EMCURE, FACT, GILLETTE, GRANULES, HDBFS, STARHEALTH |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-14: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 474 Nifty 500 stocks, Dhan daily data 2015-11-17 to 2026-12-14. In-sample: before 2023-12-15. Out-of-sample: 2023-12-15 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.48% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 2.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3081 | +1.9% (t 4.93) | 1533 | +1.0% (t 2.03) | +1.4% | 0.496 | 0.021178 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10878 | +0.6% (t 2.15) | 6527 | +0.7% (t 1.89) | +1.1% | 0.517 | 0.029379 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3752 | -0.0% (t -0.01) | 1820 | +1.5% (t 1.68) | +2.5% | 0.552 | 0.046479 | **drop** |
| Gap up 3%+ that holds into the close | 3131 | +0.1% (t 0.2) | 1595 | +0.7% (t 1.63) | +1.6% | 0.601 | 0.051551 | **drop** |
| Narrowest range in 7 days | 82237 | +0.0% (t 1.16) | 40957 | +0.1% (t 1.6) | +0.6% | 0.474 | 0.054799 | **drop** |
| Down 10%+ in 5 days | 7319 | +0.4% (t 1.01) | 3325 | +0.6% (t 1.53) | +1.8% | 0.536 | 0.063008 | **drop** |
| MACD crosses below its signal line | 24413 | +0.0% (t 0.42) | 13184 | +0.1% (t 1.42) | +0.8% | 0.474 | 0.077804 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3226 | +0.2% (t 0.57) | 1591 | +0.5% (t 1.41) | +0.9% | 0.514 | 0.07927 | **drop** |
| New 52-week closing high | 15672 | -0.1% (t -0.2) | 7825 | +0.5% (t 1.36) | +0.8% | 0.518 | 0.086915 | **drop** |
| Within 3% of the 52-week high, first day | 14554 | +0.2% (t 0.6) | 7533 | +0.4% (t 1.13) | +0.8% | 0.524 | 0.129238 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14414 | -0.2% (t -1.27) | 6800 | +0.2% (t 1.05) | +0.6% | 0.485 | 0.146859 | **drop** |
| New 52-week closing high on 1.5x average volume | 14926 | +0.3% (t 1.0) | 6501 | +0.5% (t 0.95) | +0.8% | 0.528 | 0.171056 | **drop** |
| Down day on 3x the 50-day average volume | 8014 | -0.0% (t -0.17) | 3718 | +0.2% (t 0.93) | +0.9% | 0.475 | 0.176186 | **drop** |
| Up day on 2x the 50-day average volume | 41421 | +0.2% (t 1.14) | 18341 | +0.1% (t 0.92) | +0.6% | 0.471 | 0.178786 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3702 | +0.4% (t 0.62) | 1742 | +0.7% (t 0.91) | +1.2% | 0.534 | 0.181411 | **drop** |
| Close above the prior 100-day high | 12442 | +0.1% (t 0.29) | 6074 | +0.3% (t 0.82) | +0.6% | 0.506 | 0.206108 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3081 | +1.6% (t 4.05) | 1533 | +0.4% (t 0.79) | +0.8% | 0.469 | 0.214764 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3081 | +0.4% (t 1.3) | 1533 | +0.3% (t 0.76) | +0.7% | 0.491 | 0.223627 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61504 | +0.3% (t 2.24) | 31497 | +0.1% (t 0.75) | +0.5% | 0.475 | 0.226627 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5082 | -0.1% (t -0.51) | 2301 | +0.2% (t 0.65) | +0.5% | 0.486 | 0.257846 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Factor: highest 10% 60-day volatility | 3082 | +0.8% (t 1.74) | 1533 | +0.4% (t 0.64) | +0.8% | 0.46 | 0.261086 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6830 | +0.1% (t 0.28) | 3197 | +0.1% (t 0.58) | +0.3% | 0.468 | 0.280957 | **drop** |
| Up 10%+ in 10 days | 17193 | +0.1% (t 0.43) | 8182 | +0.1% (t 0.57) | +0.5% | 0.491 | 0.284339 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8563 | +0.3% (t 1.23) | 3567 | +0.1% (t 0.51) | +0.4% | 0.477 | 0.305026 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13672 | +0.2% (t 1.01) | 6409 | +0.1% (t 0.5) | +0.4% | 0.489 | 0.308538 | **drop** |
| Close above the prior 55-day high | 15795 | -0.1% (t -0.26) | 7636 | +0.1% (t 0.43) | +0.4% | 0.5 | 0.333598 | **drop** |
| New 52-week closing low | 5980 | -0.2% (t -0.43) | 3004 | +0.2% (t 0.39) | +1.2% | 0.515 | 0.348268 | **drop** |
| Three down closes in a row above the 200-day average | 21619 | +0.5% (t 3.12) | 10900 | +0.1% (t 0.3) | +0.6% | 0.473 | 0.382089 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 9030 | +0.4% (t 1.9) | 3844 | +0.0% (t 0.2) | +0.4% | 0.461 | 0.42074 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1768 | -0.4% (t -0.81) | 849 | +0.1% (t 0.09) | +0.6% | 0.498 | 0.464144 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24589 | +0.1% (t 1.7) | 13300 | +0.0% (t 0.01) | +0.7% | 0.478 | 0.496011 | **drop** |
| CCI(20) crosses above +100 | 32385 | +0.1% (t 0.94) | 15564 | -0.0% (t -0.03) | +0.4% | 0.481 | 0.511966 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22632 | +0.0% (t 0.08) | 10156 | -0.0% (t -0.1) | +0.3% | 0.484 | 0.539828 | **drop** |
| RSI(14) crosses back above 30 | 7098 | -0.3% (t -1.05) | 4273 | -0.1% (t -0.13) | +0.9% | 0.467 | 0.551717 | **drop** |
| Close above the prior 20-day high | 25009 | -0.2% (t -1.14) | 12232 | -0.0% (t -0.14) | +0.2% | 0.486 | 0.55567 | **drop** |
| RSI(14) falls back below 70 | 13472 | +0.1% (t 0.64) | 5574 | -0.1% (t -0.31) | +0.2% | 0.494 | 0.62172 | **drop** |
| Money Flow Index(14) under 20 | 6170 | -0.2% (t -0.92) | 3266 | -0.1% (t -0.39) | +0.6% | 0.479 | 0.651732 | **drop** |
| Narrowest range in 4 days and an inside bar | 67645 | +0.1% (t 1.56) | 28972 | -0.0% (t -0.39) | +0.5% | 0.465 | 0.651732 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19289 | -0.1% (t -0.6) | 10139 | -0.1% (t -0.49) | +0.0% | 0.484 | 0.687933 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19564 | -0.1% (t -0.66) | 11039 | -0.1% (t -0.52) | +0.9% | 0.466 | 0.698468 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4647 | -0.1% (t -0.72) | 2316 | -0.2% (t -0.58) | +0.5% | 0.456 | 0.719043 | **drop** |
| TRIX(15) turns positive | 7515 | +0.0% (t 0.06) | 3673 | -0.2% (t -0.65) | +0.0% | 0.466 | 0.742154 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19885 | +0.4% (t 2.69) | 10478 | -0.1% (t -0.65) | +0.5% | 0.472 | 0.742154 | **drop** |
| RSI(2) under 5 | 23029 | +0.2% (t 1.46) | 12490 | -0.1% (t -0.68) | +0.7% | 0.468 | 0.751748 | **drop** |
| 20-day rate of change turns positive | 30734 | +0.1% (t 1.59) | 16086 | -0.1% (t -0.69) | +0.6% | 0.474 | 0.754903 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13587 | +0.1% (t 0.38) | 5503 | -0.2% (t -0.7) | -0.0% | 0.494 | 0.758036 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18819 | +0.1% (t 0.39) | 11132 | -0.1% (t -0.74) | +0.4% | 0.483 | 0.77035 | **drop** |
| MACD crosses above zero | 10491 | +0.0% (t 0.03) | 5472 | -0.2% (t -0.76) | +0.3% | 0.464 | 0.776373 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1697 | -0.5% (t -1.54) | 1056 | -0.3% (t -0.78) | +0.4% | 0.446 | 0.782305 | **drop** |
| Factor: lowest 10% 60-day volatility | 3082 | -0.7% (t -1.79) | 1533 | -0.4% (t -0.92) | -0.0% | 0.468 | 0.821214 | **drop** |
| Williams %R(14) crosses back above -80 | 38766 | -0.0% (t -0.12) | 22111 | -0.1% (t -0.95) | +0.8% | 0.474 | 0.828944 | **drop** |
| Close crosses above the 20-day average | 36273 | +0.0% (t 0.13) | 19151 | -0.1% (t -1.04) | +0.6% | 0.476 | 0.85083 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15645 | +0.0% (t 0.24) | 7892 | -0.1% (t -1.07) | +0.3% | 0.462 | 0.85769 | **drop** |
| Money Flow Index(14) crosses above 80 | 15487 | -0.1% (t -0.63) | 7123 | -0.3% (t -1.1) | +0.0% | 0.47 | 0.864334 | **drop** |
| MACD crosses above its signal line below zero | 13632 | +0.0% (t 0.05) | 7980 | -0.3% (t -1.11) | +0.5% | 0.459 | 0.8665 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15704 | -0.1% (t -0.65) | 9336 | -0.3% (t -1.13) | +0.8% | 0.482 | 0.870762 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5887 | -0.5% (t -2.45) | 2915 | -0.3% (t -1.17) | -0.1% | 0.472 | 0.879 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13546 | -0.0% (t -0.35) | 7185 | -0.2% (t -1.3) | +0.3% | 0.466 | 0.9032 | **drop** |
| OBV at a 50-day high while price is not | 22002 | +0.1% (t 0.48) | 10927 | -0.2% (t -1.38) | +0.3% | 0.458 | 0.916207 | **drop** |
| Gap down 3%+ | 8150 | -0.4% (t -0.95) | 2923 | -0.6% (t -1.44) | +0.1% | 0.51 | 0.925066 | **drop** |
| Close crosses below the 200-day average | 9506 | -0.3% (t -1.8) | 5425 | -0.4% (t -1.45) | +0.3% | 0.443 | 0.926471 | **drop** |
| Bullish engulfing candle after a down day | 22306 | -0.0% (t -0.37) | 12480 | -0.2% (t -1.51) | +0.4% | 0.465 | 0.934478 | **drop** |
| Close back inside the lower Bollinger band | 15711 | -0.1% (t -0.34) | 9343 | -0.4% (t -1.55) | +0.7% | 0.47 | 0.939429 | **drop** |
| Close above the Ichimoku cloud, first day | 16097 | -0.2% (t -1.48) | 8214 | -0.2% (t -1.56) | +0.3% | 0.466 | 0.94062 | **drop** |
| Close crosses above the 50-day average | 21331 | -0.2% (t -1.81) | 11499 | -0.2% (t -1.79) | +0.4% | 0.464 | 0.963273 | **drop** |
| Hammer after a 5-day decline | 9426 | -0.0% (t -0.31) | 6047 | -0.2% (t -1.85) | +0.7% | 0.481 | 0.967843 | **drop** |
| CCI(20) crosses back above -100 | 26907 | -0.1% (t -0.87) | 16133 | -0.3% (t -1.87) | +0.5% | 0.471 | 0.969258 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17082 | -0.0% (t -0.29) | 8341 | -0.3% (t -1.87) | +0.2% | 0.463 | 0.969258 | **drop** |
| OBV crosses above its 20-day EMA | 35829 | -0.2% (t -3.1) | 18569 | -0.2% (t -1.99) | +0.4% | 0.469 | 0.976705 | **drop** |
| Close crosses above the 200-day average | 9672 | -0.5% (t -3.25) | 5241 | -0.6% (t -2.09) | +0.1% | 0.458 | 0.981691 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3081 | -0.5% (t -0.81) | 1533 | -0.9% (t -2.12) | -0.4% | 0.432 | 0.982997 | **drop** |
| Close above a rising 200-day average, first day | 6404 | -0.1% (t -0.3) | 3538 | -0.6% (t -2.15) | +0.0% | 0.459 | 0.984222 | **drop** |
| Parabolic SAR flips below price | 26820 | -0.1% (t -0.8) | 14530 | -0.2% (t -2.19) | +0.4% | 0.472 | 0.985738 | **drop** |
| RSI(14) crosses above 50 | 34201 | -0.1% (t -0.81) | 18051 | -0.2% (t -2.74) | +0.4% | 0.468 | 0.996928 | **drop** |
| Relative strength line crosses above its 50-day average | 23802 | -0.3% (t -2.54) | 11663 | -0.3% (t -2.83) | +0.2% | 0.464 | 0.997673 | **drop** |
| Supertrend(10, 3) turns up | 7638 | -0.5% (t -2.22) | 4317 | -0.6% (t -2.96) | -0.1% | 0.451 | 0.998462 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15996 | -0.0% (t -0.23) | 7419 | -0.0% (t -0.0) | +0.2% | 0.485 | 0.5 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AZAD, BBOX, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DATAPATTNS, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GABRIEL, GLAND, GVT&D, HEGAM, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, LAURUSLABS and 19 more
- near: Relative strength line vs Nifty at a 1-year high: ANGELONE, BOSCHLTD, CYIENT, ICICIBANK, LAURUSLABS, NAVINFLUOR

## Every recommendation and what happened

The desk printed **1377 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 293 (target 126, stop 167, time exit 0); open: 1084.
- All plans, including open ones marked to the last close: average +0.3%, -0.5% vs the Nifty, 0.431 beat the Nifty, Rs -97,425 if every plan had been taken.
- Closed plans only: average +0.7%, Rs 1,328.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 541 | 151 | 75 / 76 / 0 | +0.8% | -0.6% | 12,050 |
| don55 | 256 | 45 | 13 / 32 / 0 | -0.1% | -0.5% | -21,776 |
| nr7 | 244 | 46 | 23 / 23 / 0 | +0.8% | +0.4% | 27,990 |
| hi52v | 131 | 15 | 1 / 14 / 0 | -0.5% | -0.8% | -62,161 |
| qdrop10 | 85 | 15 | 6 / 9 / 0 | -1.9% | -2.5% | -54,767 |
| volbreak | 47 | 11 | 3 / 8 / 0 | -0.5% | -1.1% | 5,241 |
| downtrend | 24 | 6 | 4 / 2 / 0 | +1.5% | -0.8% | 2,010 |
| qdrop | 24 | 1 | 0 / 1 / 0 | -0.3% | -1.2% | -5,622 |
| macd0 | 23 | 3 | 1 / 2 / 0 | +0.1% | +0.4% | -760 |
| rsnew | 2 | 0 | 0 / 0 / 0 | +0.7% | +0.2% | 368 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 108 | -1.7% | 0.287 |
| rising | 720 | -0.2% | 0.44 |
| score0 | 264 | -1.4% | 0.345 |
| score2 | 395 | -1.3% | 0.415 |
| score4 | 256 | -0.1% | 0.461 |
| score6 | 138 | +1.0% | 0.514 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 | WOCKPHARMA | flag | 2310 | 2085 | 2650 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | URBANCO | flag | 194.0 | 174.5 | 223.25 | 256 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | TECHM | flag | 949 | 895 | 1030 | 52 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | TCS | flag | 2615 | 2425 | 2900 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | TATACOMM | don55 | 1884 | 1692 | 2172 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | SUNPHARMA | don55 | 1992 | 1892 | 2142 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | STLTECH | qdrop10 | 556 | 479 | 672 | 64 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | SAILIFE | flag | 2030 | 1885 | 2250 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | RRKABEL | qdrop10 | 1610 | 1452 | 1848 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | RKFORGE | don55 | 854 | 793 | 946 | 58 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | PPLPHARMA | don55 | 265.5 | 246.0 | 295.0 | 188 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | PIDILITIND | don55 | 1644 | 1562 | 1768 | 30 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | PAYTM | qdrop10 | 1654 | 1484 | 1910 | 29 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | NEULANDLAB | don55 | 23100 | 20375 | 27200 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | MOTILALOFS | don55 | 1310 | 1210 | 1460 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | MINDACORP | hi52v | 781 | 716 | 879 | 64 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | MEDANTA | hi52v | 1540 | 1434 | 1700 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | MCX | flag | 4125 | 3815 | 4590 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | MANKIND | don55 | 2805 | 2615 | 3090 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | LTTS | flag | 4395 | 4100 | 4840 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | LAURUSLABS | flag | 2775 | 2590 | 3055 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | LALPATHLAB | nr7 | 2000 | 1894 | 2160 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | KIRLOSENG | qdrop10 | 1590 | 1424 | 1840 | 30 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | KFINTECH | don55 | 1016 | 926 | 1152 | 49 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | KARURVYSYA | qdrop10 | 316.5 | 285.5 | 363.0 | 157 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | KALYANKJIL | nr7 | 689 | 625 | 785 | 72 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | JYOTICNC | flag | 1178 | 1070 | 1340 | 42 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | FORCEMOT | don55 | 25650 | 23150 | 29400 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | ENRIN | flag | 3390 | 3080 | 3855 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | ENDURANCE | don55 | 2970 | 2665 | 3430 | 16 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | EIHOTEL | don55 | 370.0 | 344.0 | 409.0 | 135 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | ECLERX | flag | 1548 | 1420 | 1740 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | DOMS | don55 | 2385 | 2200 | 2665 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | CYIENT | flag | 1478 | 1346 | 1676 | 33 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | COFORGE | don55 | 2285 | 2120 | 2535 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | CCL | nr7 | 983 | 921 | 1076 | 50 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | CANFINHOME | nr7 | 766 | 722 | 832 | 65 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | BOSCHLTD | hi52v | 57700 | 53300 | 64300 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | BIOCON | don55 | 411.0 | 386.5 | 448.0 | 121 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | BALRAMCHIN | flag | 695 | 645 | 770 | 71 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | AZAD | flag | 2690 | 2480 | 3005 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | AVANTIFEED | don55 | 799 | 704 | 942 | 52 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | ASTERDM | don55 | 826 | 755 | 933 | 60 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | APOLLOTYRE | don55 | 462.5 | 435.5 | 503.0 | 108 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | APOLLOHOSP | don55 | 9440 | 9020 | 10070 | 5 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | ANTHEM | flag | 1024 | 958 | 1124 | 48 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | ANGELONE | hi52v | 406.0 | 369.0 | 461.5 | 123 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | AETHER | flag | 1914 | 1794 | 2094 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | ACUTAAS | flag | 4280 | 3960 | 4760 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | WELSPUNLIV | flag | 283.5 | 255.0 | 326.5 | 175 | no | open | 1 | +0.4% | +0.4% | 68 |
| 2026-12-11 | URBANCO | flag | 189.75 | 171.0 | 218.0 | 263 | no | open | 1 | +2.2% | +2.2% | 982 |
| 2026-12-11 | STLTECH | qdrop10 | 585 | 505 | 705 | 62 | no | open | 1 | -5.0% | -5.0% | -1,907 |
| 2026-12-11 | SHYAMMETL | nr7 | 1350 | 1260 | 1486 | 37 | no | open | 1 | -2.2% | -2.3% | -1,239 |
| 2026-12-11 | SAILIFE | nr7 | 2015 | 1865 | 2240 | 24 | no | open | 1 | +0.7% | +0.7% | 227 |
| 2026-12-11 | RRKABEL | qdrop10 | 1640 | 1464 | 1904 | 28 | no | open | 1 | -1.8% | -1.9% | -958 |
| 2026-12-11 | PIDILITIND | don55 | 1638 | 1554 | 1764 | 30 | no | open | 1 | +0.4% | +0.4% | 78 |
| 2026-12-11 | NH | hi52v | 2105 | 1985 | 2285 | 23 | no | open | 1 | -0.9% | -0.9% | -546 |
| 2026-12-11 | MOTILALOFS | don55 | 1296 | 1194 | 1450 | 38 | no | open | 1 | +1.0% | +1.0% | 390 |
| 2026-12-11 | MCX | flag | 4105 | 3790 | 4580 | 12 | no | open | 1 | +0.5% | +0.5% | 141 |
| 2026-12-11 | MARICO | don55 | 953 | 906 | 1024 | 52 | no | open | 1 | -1.4% | -1.4% | -800 |
| 2026-12-11 | MAHABANK | don55 | 107.25 | 98.75 | 120.0 | 466 | no | open | 1 | -3.0% | -3.1% | -1,649 |
| 2026-12-11 | LAURUSLABS | flag | 2725 | 2540 | 3005 | 18 | no | open | 1 | +1.8% | +1.8% | 777 |
| 2026-12-11 | KIRLOSENG | qdrop10 | 1636 | 1464 | 1894 | 29 | no | open | 1 | -2.8% | -2.8% | -1,453 |
| 2026-12-11 | KARURVYSYA | qdrop10 | 326.0 | 295.0 | 372.5 | 153 | no | open | 1 | -2.9% | -3.0% | -1,578 |
| 2026-12-11 | JKTYRE | don55 | 386.5 | 354.5 | 434.5 | 129 | no | open | 1 | +0.3% | +0.3% | 37 |
| 2026-12-11 | ITCHOTELS | nr7 | 202.75 | 191.25 | 220.0 | 246 | no | open | 1 | +0.0% | +0.0% | -105 |
| 2026-12-11 | INDIGO | hi52v | 5820 | 5470 | 6350 | 8 | no | open | 1 | -1.3% | -1.4% | -740 |
| 2026-12-11 | HEGAM | flag | 362.0 | 326.0 | 416.0 | 138 | no | open | 1 | -2.3% | -2.3% | -1,270 |
| 2026-12-11 | GLAXO | nr7 | 2885 | 2695 | 3170 | 17 | no | open | 1 | -0.4% | -0.5% | -342 |
| 2026-12-11 | FLUOROCHEM | hi52v | 5670 | 5280 | 6260 | 8 | no | open | 1 | -1.5% | -1.5% | -778 |
| 2026-12-11 | EXIDEIND | nr7 | 388.5 | 362.0 | 428.5 | 128 | no | open | 1 | +2.2% | +2.1% | 951 |
| 2026-12-11 | ENRIN | flag | 3410 | 3115 | 3855 | 14 | no | open | 1 | -0.6% | -0.6% | -399 |
| 2026-12-11 | ENGINERSIN | nr7 | 307.0 | 274.5 | 356.0 | 153 | no | open | 1 | +0.2% | +0.1% | -33 |
| 2026-12-11 | DIVISLAB | flag | 12725 | 12000 | 13825 | 3 | no | open | 1 | +1.3% | +1.3% | 415 |
| 2026-12-11 | CUPID | nr7 | 465.0 | 418.0 | 535.5 | 106 | no | open | 1 | -5.9% | -5.9% | -3,012 |
| 2026-12-11 | CRAFTSMAN | hi52v | 13600 | 12450 | 15325 | 3 | no | open | 1 | -2.8% | -2.8% | -1,227 |
| 2026-12-11 | COROMANDEL | nr7 | 1994 | 1874 | 2174 | 25 | no | open | 1 | +2.8% | +2.7% | 1,263 |
| 2026-12-11 | COHANCE | flag | 573 | 520 | 653 | 87 | no | stop | 1 | -9.2% | -9.3% | -4,736 |
| 2026-12-11 | CEATLTD | don55 | 3715 | 3390 | 4205 | 13 | no | open | 1 | -0.2% | -0.3% | -239 |
| 2026-12-11 | BEL | nr7 | 421.0 | 397.5 | 456.5 | 118 | no | open | 1 | +0.8% | +0.8% | 277 |

Full ledger: `journal/recommendations.json` (1377 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-17 (out-of-sample from 2024-12-14, 497 stocks). 6 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 236 | +1.52% | +1.35% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 239 | +1.36% | +1.19% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1003 | +1.35% | +1.18% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 803 | +1.24% | +1.07% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 1950 | +1.09% | +0.92% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 737 | +0.86% | +0.69% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 161 | +0.83% | +0.66% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2506 | +0.69% | +0.52% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1477 | +0.66% | +0.49% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3082 | +0.62% | +0.45% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2450 | +0.42% | +0.25% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1699 | +0.40% | +0.23% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1039 | +0.38% | +0.21% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 45 | +0.30% | +0.12% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1325 | +0.29% | +0.12% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6373 | +0.27% | +0.10% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 840 | +0.24% | +0.06% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1909 | +0.20% | +0.03% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2823 | +0.17% | -0.00% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3158 | +0.14% | -0.03% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 114 | +0.12% | -0.05% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 516 | +0.09% | -0.08% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 2961 | +0.07% | -0.10% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9067 | +0.06% | -0.11% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 866 | +0.03% | -0.14% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1410 | -0.00% | -0.18% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1470 | -0.01% | -0.18% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1065 | -0.08% | -0.25% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1383 | -0.15% | -0.32% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-11 to 2026-12-11), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1686 | -0.21% | 39% | -5.95 | no | -82388 |
| 12:30 | 1686 | -0.06% | 42% | -2.66 | no | 24152 |
| 15:00 | 1686 | -0.10% | 41% | -8.75 | no | -19331 |

## Rule changes

- 2026-12-14: no longer a warning: Stochastic(14,3) %K crosses above %D below 20; no longer a warning: Supertrend(10, 3) turns up
- 2026-12-11: now favoured: Up day on 2x the 50-day average volume; now a warning: Bullish engulfing candle after a down day; now a warning: Stochastic(14,3) %K crosses above %D below 20; now a warning: Supertrend(10, 3) turns up; no longer a warning: Up-day volume 1.5x down-day volume over 50 days, above the 50-day average
- 2026-12-08: now a warning: Up-day volume 1.5x down-day volume over 50 days, above the 50-day average
- 2026-12-07: no longer favoured: Up day on 2x the 50-day average volume; now a warning: Close above a rising 200-day average, first day; no longer a warning: 20-day EMA crosses above the 50-day EMA
- 2026-12-04: no longer favoured: Factor: top 10% by 12-month return skipping the last month (momentum); no longer favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-03: Relative strength line crosses above its 50-day average removed from avoid; now favoured: Factor: top 10% by 12-month return skipping the last month (momentum); now favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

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

Back-test 2015-11-17 to 2026-12-14 on 487 stocks; out of sample from 2023-12-15. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

| Rule | Verdict | In-sample vs avg stock /month (t) | Out-of-sample vs avg stock (t) | OOS net vs Nifty /month | OOS a year | Nifty a year | OOS worst fall | Turnover |
|---|---|---|---|---|---|---|---|---|
| Momentum 12-1: top 30 by 12-month return, skipping the last month | LEANING | +1.98% (5.03) | +1.21% (1.8) | +1.87% | +29.5% | +6.2% | -30% | 29% |
| Risk-adjusted momentum (NSE Momentum 30 style): 6- and 12-month return divided by volatility | LEANING | +1.63% (4.14) | +0.85% (1.27) | +1.49% | +24.6% | +6.2% | -26% | 36% |
| Residual momentum: 12-1 month return left after the Nifty's move, divided by its own noise | LEANING | +1.28% (3.6) | +0.91% (1.7) | +1.55% | +25.8% | +6.2% | -27% | 33% |
| Closest to the 52-week high | DROP | +0.39% (1.02) | +0.05% (0.1) | +0.55% | +12.3% | +6.2% | -21% | 76% |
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

