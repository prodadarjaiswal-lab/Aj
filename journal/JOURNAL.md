# Evidence Desk journal

Last updated by the daily run: **11 Dec 2026 16:55 IST**, market data as of the close of **2026-12-11**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,921.8 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 36, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1328 (259 closed, 1069 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.8% | 3.04 | +2.3% | 4154 | +0.9% (t 1.66) | CRAFTSMAN, FLUOROCHEM, INDIGO, NH |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.4% | 2.66 | +1.9% | 2821 | +1.0% (t 1.96) | CRAFTSMAN, RKFORGE |
| Up 10%+ in 10 days | leaning | +1.0% | 3.31 | +1.4% | 3888 | +0.5% (t 2.21) | BIOCON, CRAFTSMAN, DIVISLAB, IGIL, PPLPHARMA, SWIGGY |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +1.0% | 2.52 | +1.7% | 3013 | +0.6% (t 1.66) | BSE, COFORGE, DLF |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.69 | +1.0% | 8159 | +0.6% (t 2.74) | APOLLOTYRE, CARBORUNIV, CEATLTD, CHOICEIN, CRAFTSMAN, CROMPTON, DATAPATTNS, DEVYANI, JKTYRE, JSWENERGY, JSWINFRA, NH +6 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.8% | -2.28 | -0.6% | 2475 | -0.4% (t -0.72) | BHARTIARTL, M&MFIN, RAMCOCEM, SUPREMEIND |
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.4% | -1.93 | -0.5% | 571 | -0.4% (t -0.64) | ABREL, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BDL, BLS, COCHINSHIP, ECLERX, EIDPARRY +37 |
| Close above a rising 200-day average, first day | avoid | -1.1% | -2.36 | -0.3% | 1216 | -0.1% (t -0.18) | BAJAJ-AUTO |
| Close crosses below the 200-day average | avoid | -1.1% | -2.48 | -0.1% | 1684 | -0.3% (t -1.02) | CAMS, ELGIEQUIP, GVT&D, HBLENGINE, IREDA, POWERINDIA, RAINBOW |
| Stochastic(14,3) %K crosses above %D below 20 | avoid | -1.0% | -1.52 | +0.2% | 2969 | -0.2% (t -0.6) | ALKEM, ATGL, AWL, BATAINDIA, BHARTIARTL, CHENNPETRO, CRISIL, CROMPTON, GMRAIRPORT, HAVELLS, HOMEFIRST, HUDCO +11 |
| Close crosses above the 200-day average | avoid | -0.8% | -1.62 | +0.0% | 1785 | -0.4% (t -1.58) | BAJAJ-AUTO |
| Supertrend(10, 3) turns up | avoid | -0.6% | -1.62 | -0.0% | 1530 | -0.2% (t -0.73) | CARBORUNIV, SWIGGY |
| Bullish engulfing candle after a down day | avoid | -0.4% | -1.86 | +0.4% | 4455 | -0.0% (t -0.02) | ABCAPITAL, ABREL, ACC, ANURAS, APOLLOHOSP, ASAHIINDIA, ASHOKLEY, ASTERDM, BAJAJ-AUTO, BAJFINANCE, BALKRISIND, BATAINDIA +56 |
| OBV crosses above its 20-day EMA | avoid | -0.4% | -1.83 | +0.5% | 6592 | -0.2% (t -1.65) | ABSLAMC, ASHOKLEY, AUBANK, BAJAJHLDNG, BAJFINANCE, BALKRISIND, BANDHANBNK, BRITANNIA, CARBORUNIV, COLPAL, EMAMILTD, JIOFIN +16 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-11: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 474 Nifty 500 stocks, Dhan daily data 2015-11-16 to 2026-12-11. In-sample: before 2023-12-12. Out-of-sample: 2023-12-12 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.55% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 4.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Gap up 3%+ that holds into the close | 3130 | +0.1% (t 0.16) | 1597 | +0.8% (t 2.03) | +1.7% | 0.601 | 0.021178 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10850 | +0.6% (t 2.14) | 6559 | +0.7% (t 1.88) | +1.0% | 0.518 | 0.030054 | **near** |
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3080 | +2.0% (t 5.2) | 1533 | +0.8% (t 1.79) | +1.3% | 0.507 | 0.036727 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3756 | +0.0% (t 0.05) | 1819 | +1.5% (t 1.68) | +2.5% | 0.553 | 0.046479 | **near** |
| Factor: top 10% by closeness to the 52-week high | 3224 | +0.2% (t 0.55) | 1632 | +0.6% (t 1.59) | +1.1% | 0.529 | 0.055917 | **drop** |
| Narrowest range in 7 days | 82099 | +0.0% (t 1.08) | 41081 | +0.1% (t 1.58) | +0.6% | 0.475 | 0.057053 | **drop** |
| MACD crosses below its signal line | 24361 | +0.0% (t 0.15) | 13231 | +0.2% (t 1.56) | +0.8% | 0.475 | 0.05938 | **drop** |
| Down 10%+ in 5 days | 7318 | +0.3% (t 0.95) | 3326 | +0.6% (t 1.48) | +1.7% | 0.536 | 0.069437 | **drop** |
| New 52-week closing high | 15569 | -0.0% (t -0.15) | 7918 | +0.5% (t 1.39) | +0.8% | 0.519 | 0.082264 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3080 | +1.5% (t 4.28) | 1533 | +0.7% (t 1.34) | +1.1% | 0.48 | 0.090123 | **drop** |
| Within 3% of the 52-week high, first day | 14471 | +0.1% (t 0.54) | 7603 | +0.4% (t 1.2) | +0.8% | 0.525 | 0.11507 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14377 | -0.2% (t -1.45) | 6847 | +0.3% (t 1.16) | +0.6% | 0.486 | 0.123024 | **drop** |
| Up day on 2x the 50-day average volume | 41328 | +0.2% (t 1.1) | 18415 | +0.1% (t 1.05) | +0.6% | 0.473 | 0.146859 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3683 | +0.3% (t 0.51) | 1760 | +0.7% (t 1.03) | +1.3% | 0.539 | 0.151505 | **drop** |
| Down day on 3x the 50-day average volume | 8005 | -0.0% (t -0.18) | 3723 | +0.2% (t 1.02) | +0.9% | 0.475 | 0.153864 | **drop** |
| New 52-week closing high on 1.5x average volume | 14840 | +0.3% (t 1.01) | 6581 | +0.5% (t 1.0) | +0.9% | 0.529 | 0.158655 | **drop** |
| Close above the prior 100-day high | 12365 | +0.1% (t 0.29) | 6143 | +0.3% (t 0.86) | +0.6% | 0.507 | 0.194895 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61312 | +0.3% (t 2.2) | 31684 | +0.1% (t 0.72) | +0.5% | 0.476 | 0.235762 | **drop** |
| Up 10%+ in 10 days | 17153 | +0.1% (t 0.4) | 8198 | +0.2% (t 0.71) | +0.5% | 0.492 | 0.238852 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5068 | -0.1% (t -0.5) | 2307 | +0.2% (t 0.69) | +0.5% | 0.487 | 0.245097 | **drop** |
| Factor: highest 10% 60-day volatility | 3080 | +0.9% (t 1.88) | 1533 | +0.4% (t 0.67) | +0.9% | 0.453 | 0.251429 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13620 | +0.2% (t 1.0) | 6419 | +0.2% (t 0.63) | +0.4% | 0.492 | 0.264347 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3080 | +0.3% (t 0.79) | 1533 | +0.2% (t 0.62) | +0.7% | 0.491 | 0.267629 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6811 | +0.1% (t 0.26) | 3202 | +0.2% (t 0.59) | +0.3% | 0.469 | 0.277595 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8549 | +0.3% (t 1.22) | 3581 | +0.1% (t 0.55) | +0.4% | 0.478 | 0.29116 | **drop** |
| Close above the prior 55-day high | 15711 | -0.1% (t -0.28) | 7706 | +0.2% (t 0.52) | +0.4% | 0.502 | 0.301532 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 9005 | +0.4% (t 1.91) | 3865 | +0.1% (t 0.42) | +0.4% | 0.462 | 0.337243 | **drop** |
| New 52-week closing low | 5984 | -0.2% (t -0.36) | 3004 | +0.2% (t 0.39) | +1.2% | 0.515 | 0.348268 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24569 | +0.1% (t 1.45) | 13321 | +0.0% (t 0.32) | +0.7% | 0.478 | 0.374484 | **drop** |
| Three down closes in a row above the 200-day average | 21561 | +0.5% (t 3.1) | 10951 | +0.0% (t 0.22) | +0.5% | 0.474 | 0.412936 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1767 | -0.4% (t -0.71) | 850 | +0.1% (t 0.15) | +0.6% | 0.499 | 0.440382 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15930 | -0.0% (t -0.24) | 7464 | +0.0% (t 0.09) | +0.2% | 0.487 | 0.464144 | **drop** |
| CCI(20) crosses above +100 | 32289 | +0.1% (t 0.89) | 15626 | +0.0% (t 0.02) | +0.4% | 0.482 | 0.492022 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22560 | +0.0% (t 0.08) | 10194 | +0.0% (t 0.01) | +0.3% | 0.485 | 0.496011 | **drop** |
| Close above the prior 20-day high | 24908 | -0.2% (t -1.14) | 12299 | -0.0% (t -0.06) | +0.2% | 0.487 | 0.523922 | **drop** |
| RSI(14) crosses back above 30 | 7110 | -0.3% (t -1.04) | 4273 | -0.1% (t -0.18) | +0.9% | 0.467 | 0.571424 | **drop** |
| Money Flow Index(14) under 20 | 6174 | -0.2% (t -0.87) | 3269 | -0.1% (t -0.34) | +0.6% | 0.479 | 0.633072 | **drop** |
| RSI(14) falls back below 70 | 13418 | +0.1% (t 0.6) | 5612 | -0.1% (t -0.36) | +0.2% | 0.496 | 0.640576 | **drop** |
| Narrowest range in 4 days and an inside bar | 67562 | +0.1% (t 1.64) | 29047 | -0.0% (t -0.47) | +0.5% | 0.466 | 0.680822 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19227 | -0.1% (t -0.55) | 10170 | -0.1% (t -0.49) | -0.0% | 0.485 | 0.687933 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15626 | +0.0% (t 0.09) | 7879 | -0.1% (t -0.56) | +0.3% | 0.464 | 0.71226 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4644 | -0.1% (t -0.64) | 2311 | -0.2% (t -0.57) | +0.5% | 0.457 | 0.715661 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19561 | -0.0% (t -0.21) | 11059 | -0.1% (t -0.6) | +0.8% | 0.466 | 0.725747 | **drop** |
| TRIX(15) turns positive | 7504 | +0.0% (t 0.08) | 3658 | -0.2% (t -0.61) | +0.0% | 0.467 | 0.729069 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13525 | +0.1% (t 0.36) | 5551 | -0.2% (t -0.61) | +0.0% | 0.497 | 0.729069 | **drop** |
| 20-day rate of change turns positive | 30705 | +0.1% (t 1.55) | 16099 | -0.1% (t -0.62) | +0.5% | 0.474 | 0.732371 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18788 | +0.0% (t 0.27) | 11149 | -0.1% (t -0.69) | +0.4% | 0.483 | 0.754903 | **drop** |
| MACD crosses above zero | 10483 | +0.0% (t 0.05) | 5452 | -0.1% (t -0.74) | +0.3% | 0.465 | 0.77035 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1699 | -0.5% (t -1.56) | 1055 | -0.3% (t -0.82) | +0.4% | 0.445 | 0.793892 | **drop** |
| RSI(2) under 5 | 23003 | +0.2% (t 1.46) | 12517 | -0.2% (t -0.85) | +0.6% | 0.468 | 0.802337 | **drop** |
| Factor: lowest 10% 60-day volatility | 3080 | -0.7% (t -2.0) | 1533 | -0.4% (t -0.85) | +0.1% | 0.475 | 0.802337 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19848 | +0.4% (t 2.7) | 10508 | -0.2% (t -0.97) | +0.4% | 0.472 | 0.833977 | **drop** |
| Williams %R(14) crosses back above -80 | 38737 | +0.0% (t 0.2) | 22151 | -0.1% (t -0.97) | +0.8% | 0.474 | 0.833977 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5875 | -0.5% (t -2.47) | 2907 | -0.3% (t -1.02) | -0.0% | 0.474 | 0.846136 | **drop** |
| Close crosses above the 20-day average | 36232 | +0.0% (t 0.09) | 19177 | -0.1% (t -1.03) | +0.6% | 0.476 | 0.848495 | **drop** |
| Gap down 3%+ | 8146 | -0.5% (t -1.21) | 2925 | -0.5% (t -1.09) | +0.2% | 0.51 | 0.862143 | **drop** |
| Money Flow Index(14) crosses above 80 | 15434 | -0.1% (t -0.56) | 7128 | -0.3% (t -1.11) | -0.0% | 0.471 | 0.8665 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15697 | -0.1% (t -0.75) | 9346 | -0.3% (t -1.14) | +0.8% | 0.482 | 0.872857 | **drop** |
| MACD crosses above its signal line below zero | 13638 | +0.0% (t 0.08) | 7976 | -0.3% (t -1.15) | +0.5% | 0.459 | 0.874928 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13540 | -0.0% (t -0.27) | 7169 | -0.2% (t -1.35) | +0.3% | 0.466 | 0.911492 | **drop** |
| Close crosses below the 200-day average | 9511 | -0.3% (t -1.84) | 5420 | -0.4% (t -1.43) | +0.3% | 0.443 | 0.923641 | **drop** |
| OBV at a 50-day high while price is not | 21954 | +0.1% (t 0.48) | 10959 | -0.2% (t -1.48) | +0.2% | 0.459 | 0.930563 | **drop** |
| Close above the Ichimoku cloud, first day | 16084 | -0.2% (t -1.44) | 8213 | -0.2% (t -1.49) | +0.3% | 0.467 | 0.931888 | **drop** |
| Bullish engulfing candle after a down day | 22301 | -0.0% (t -0.4) | 12488 | -0.2% (t -1.5) | +0.4% | 0.465 | 0.933193 | **drop** |
| Close back inside the lower Bollinger band | 15707 | -0.1% (t -0.31) | 9350 | -0.4% (t -1.53) | +0.7% | 0.47 | 0.936992 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17054 | -0.0% (t -0.1) | 8358 | -0.3% (t -1.71) | +0.2% | 0.464 | 0.956367 | **drop** |
| CCI(20) crosses back above -100 | 26919 | -0.1% (t -0.7) | 16145 | -0.3% (t -1.87) | +0.5% | 0.471 | 0.969258 | **drop** |
| Close crosses above the 50-day average | 21312 | -0.2% (t -1.64) | 11500 | -0.3% (t -1.89) | +0.4% | 0.463 | 0.970621 | **drop** |
| OBV crosses above its 20-day EMA | 35802 | -0.2% (t -3.12) | 18600 | -0.2% (t -1.93) | +0.4% | 0.47 | 0.973197 | **drop** |
| Hammer after a 5-day decline | 9403 | -0.0% (t -0.31) | 6071 | -0.2% (t -1.96) | +0.7% | 0.481 | 0.975002 | **drop** |
| Close crosses above the 200-day average | 9672 | -0.5% (t -3.07) | 5228 | -0.6% (t -2.13) | +0.1% | 0.458 | 0.983414 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3080 | -0.6% (t -1.07) | 1533 | -0.9% (t -2.14) | -0.4% | 0.444 | 0.983823 | **drop** |
| Parabolic SAR flips below price | 26792 | -0.1% (t -0.84) | 14571 | -0.2% (t -2.18) | +0.4% | 0.472 | 0.985371 | **drop** |
| Close above a rising 200-day average, first day | 6397 | -0.0% (t -0.21) | 3544 | -0.6% (t -2.24) | +0.0% | 0.459 | 0.987455 | **drop** |
| Relative strength line crosses above its 50-day average | 23790 | -0.3% (t -2.63) | 11686 | -0.3% (t -2.51) | +0.2% | 0.465 | 0.993963 | **drop** |
| RSI(14) crosses above 50 | 34165 | -0.1% (t -0.77) | 18069 | -0.2% (t -2.73) | +0.4% | 0.468 | 0.996833 | **drop** |
| Supertrend(10, 3) turns up | 7631 | -0.5% (t -2.19) | 4304 | -0.6% (t -2.98) | -0.2% | 0.451 | 0.998559 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, AZAD, BBOX, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GLAND, GROWW, GVT&D, HEGAM, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, LAURUSLABS and 19 more
- near: Relative strength line vs Nifty at a 1-year high: CRAFTSMAN, RKFORGE
- near: Close 15%+ below the 50-day average (stretched down): HFCL

## Every recommendation and what happened

The desk printed **1328 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 259 (target 104, stop 155, time exit 0); open: 1069.
- All plans, including open ones marked to the last close: average +0.3%, -0.5% vs the Nifty, 0.438 beat the Nifty, Rs -68,258 if every plan had been taken.
- Closed plans only: average +0.2%, Rs -24,279.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 524 | 135 | 63 / 72 / 0 | +0.7% | -0.7% | 8,831 |
| nr7 | 240 | 40 | 18 / 22 / 0 | +0.8% | +0.3% | 12,536 |
| don55 | 237 | 41 | 10 / 31 / 0 | +0.0% | -0.3% | -9,540 |
| hi52v | 127 | 12 | 1 / 11 / 0 | -0.1% | -0.3% | -36,074 |
| qdrop10 | 80 | 12 | 6 / 6 / 0 | -1.2% | -1.9% | -37,271 |
| volbreak | 47 | 10 | 2 / 8 / 0 | -1.0% | -1.5% | -1,419 |
| downtrend | 24 | 5 | 3 / 2 / 0 | +1.0% | -1.3% | 1,121 |
| qdrop | 24 | 1 | 0 / 1 / 0 | +1.0% | +0.1% | -1,314 |
| macd0 | 23 | 3 | 1 / 2 / 0 | -0.4% | -0.1% | -6,795 |
| rsnew | 2 | 0 | 0 / 0 / 0 | +2.0% | +1.6% | 1,668 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 103 | -0.6% | 0.35 |
| rising | 681 | -0.0% | 0.448 |
| score0 | 263 | -1.2% | 0.338 |
| score2 | 394 | -1.2% | 0.396 |
| score4 | 250 | +0.1% | 0.464 |
| score6 | 134 | +1.3% | 0.522 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 | WELSPUNLIV | flag | 283.5 | 255.0 | 326.5 | 175 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | URBANCO | flag | 189.75 | 171.0 | 218.0 | 263 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | STLTECH | qdrop10 | 585 | 505 | 705 | 62 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | SHYAMMETL | nr7 | 1350 | 1260 | 1486 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | SAILIFE | nr7 | 2015 | 1865 | 2240 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | RRKABEL | qdrop10 | 1640 | 1464 | 1904 | 28 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | PIDILITIND | don55 | 1638 | 1554 | 1764 | 30 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | NH | hi52v | 2105 | 1985 | 2285 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | MOTILALOFS | don55 | 1296 | 1194 | 1450 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | MCX | flag | 4105 | 3790 | 4580 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | MARICO | don55 | 953 | 906 | 1024 | 52 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | MAHABANK | don55 | 107.25 | 98.75 | 120.0 | 466 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | LAURUSLABS | flag | 2725 | 2540 | 3005 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | KIRLOSENG | qdrop10 | 1636 | 1464 | 1894 | 29 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | KARURVYSYA | qdrop10 | 326.0 | 295.0 | 372.5 | 153 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | JKTYRE | don55 | 386.5 | 354.5 | 434.5 | 129 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | ITCHOTELS | nr7 | 202.75 | 191.25 | 220.0 | 246 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | INDIGO | hi52v | 5820 | 5470 | 6350 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | HEGAM | flag | 362.0 | 326.0 | 416.0 | 138 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | GLAXO | nr7 | 2885 | 2695 | 3170 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | FLUOROCHEM | hi52v | 5670 | 5280 | 6260 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | EXIDEIND | nr7 | 388.5 | 362.0 | 428.5 | 128 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | ENRIN | flag | 3410 | 3115 | 3855 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | ENGINERSIN | nr7 | 307.0 | 274.5 | 356.0 | 153 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | DIVISLAB | flag | 12725 | 12000 | 13825 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | CUPID | nr7 | 465.0 | 418.0 | 535.5 | 106 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | CRAFTSMAN | hi52v | 13600 | 12450 | 15325 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | COROMANDEL | nr7 | 1994 | 1874 | 2174 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | COHANCE | flag | 573 | 520 | 653 | 87 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | CEATLTD | don55 | 3715 | 3390 | 4205 | 13 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | BEL | nr7 | 421.0 | 397.5 | 456.5 | 118 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | BANKBARODA | don55 | 301.0 | 283.0 | 328.0 | 166 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | AXISBANK | don55 | 1468 | 1384 | 1594 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | APOLLOTYRE | don55 | 457.0 | 427.5 | 501.5 | 109 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | ANGELONE | flag | 387.5 | 352.5 | 440.0 | 129 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-11 | AEGISLOG | flag | 1398 | 1282 | 1572 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | ZENTEC | hi52v | 2040 | 1835 | 2350 | 24 | no | open | 1 | -2.3% | -3.0% | -1,229 |
| 2026-12-10 | WELSPUNLIV | flag | 291.0 | 265.5 | 329.5 | 171 | no | open | 1 | -2.6% | -3.4% | -1,407 |
| 2026-12-10 | ULTRACEMCO | nr7 | 12225 | 11550 | 13250 | 4 | no | open | 1 | -0.2% | -1.0% | -222 |
| 2026-12-10 | TRIDENT | don55 | 27.9 | 24.9 | 32.4 | 1666 | no | open | 1 | -4.3% | -5.1% | -2,099 |
| 2026-12-10 | TATACAP | nr7 | 339.0 | 311.5 | 380.5 | 147 | no | open | 1 | -0.3% | -1.1% | -257 |
| 2026-12-10 | SOLARINDS | flag | 20100 | 18725 | 22175 | 2 | no | open | 1 | -0.4% | -1.2% | -250 |
| 2026-12-10 | SHREECEM | nr7 | 23850 | 22750 | 25500 | 2 | no | open | 1 | +1.2% | +0.4% | 441 |
| 2026-12-10 | SCHNEIDER | flag | 1142 | 1028 | 1314 | 43 | no | open | 1 | -2.4% | -3.2% | -1,292 |
| 2026-12-10 | SAILIFE | don55 | 2030 | 1875 | 2265 | 24 | no | open | 1 | -0.8% | -1.6% | -501 |
| 2026-12-10 | PVRINOX | nr7 | 1676 | 1564 | 1844 | 29 | no | open | 1 | -1.7% | -2.5% | -965 |
| 2026-12-10 | PTCIL | qdrop10 | 24425 | 20700 | 30025 | 1 | no | open | 1 | +2.1% | +1.4% | 464 |
| 2026-12-10 | PRIVISCL | nr7 | 3875 | 3605 | 4280 | 12 | no | open | 1 | +0.0% | -0.7% | -93 |
| 2026-12-10 | PPLPHARMA | nr7 | 256.5 | 237.0 | 286.0 | 194 | no | open | 1 | +1.3% | +0.5% | 520 |
| 2026-12-10 | POLICYBZR | flag | 1226 | 1134 | 1364 | 40 | no | open | 1 | +0.5% | -0.3% | 105 |
| 2026-12-10 | NH | don55 | 2090 | 1970 | 2270 | 23 | no | open | 1 | +0.6% | -0.1% | 188 |
| 2026-12-10 | NAVINFLUOR | rsnew | 11450 | 10725 | 12550 | 4 | no | open | 1 | -0.4% | -1.2% | -290 |
| 2026-12-10 | NAUKRI | nr7 | 1284 | 1200 | 1410 | 38 | no | open | 1 | -0.7% | -1.5% | -464 |
| 2026-12-10 | MTARTECH | flag | 7190 | 6190 | 8690 | 5 | no | open | 1 | -1.0% | -1.8% | -447 |
| 2026-12-10 | MRF | nr7 | 128400.0 | 123400.0 | 135900.0 | 0 | no | open | 1 | +0.9% | +0.1% | 0 |
| 2026-12-10 | MEDANTA | nr7 | 1492 | 1400 | 1630 | 33 | no | open | 1 | -0.7% | -1.5% | -466 |
| 2026-12-10 | MCX | flag | 4100 | 3780 | 4580 | 12 | no | open | 1 | +0.2% | -0.6% | -45 |
| 2026-12-10 | MAXHEALTH | nr7 | 1064 | 984 | 1184 | 46 | no | open | 1 | +1.7% | +0.9% | 701 |
| 2026-12-10 | MARICO | nr7 | 938 | 893 | 1006 | 53 | no | open | 1 | +1.6% | +0.8% | 660 |
| 2026-12-10 | KPRMILL | hi52v | 1246 | 1158 | 1378 | 40 | no | open | 1 | -0.4% | -1.2% | -317 |
| 2026-12-10 | KIRLOSENG | flag | 1698 | 1548 | 1924 | 29 | no | open | 1 | -3.6% | -4.4% | -1,901 |
| 2026-12-10 | ITI | nr7 | 258.5 | 225.5 | 308.0 | 151 | no | open | 1 | -1.7% | -2.5% | -747 |
| 2026-12-10 | HEROMOTOCO | nr7 | 5410 | 5080 | 5910 | 9 | no | open | 1 | +1.7% | +0.9% | 711 |
| 2026-12-10 | HAL | flag | 5480 | 5150 | 5980 | 9 | no | open | 1 | +0.1% | -0.7% | -83 |
| 2026-12-10 | GRANULES | nr7 | 839 | 785 | 920 | 59 | no | open | 1 | -1.5% | -2.3% | -852 |
| 2026-12-10 | GODREJCP | nr7 | 892 | 838 | 973 | 56 | no | open | 1 | +0.5% | -0.3% | 130 |
| 2026-12-10 | GLENMARK | flag | 2990 | 2770 | 3320 | 16 | no | open | 1 | +1.0% | +0.2% | 354 |
| 2026-12-10 | GLAXO | flag | 2850 | 2655 | 3145 | 17 | no | open | 1 | +1.2% | +0.4% | 470 |
| 2026-12-10 | GICRE | nr7 | 335.0 | 317.0 | 362.0 | 149 | no | open | 1 | +0.4% | -0.4% | 91 |
| 2026-12-10 | GAIL | hi52v | 201.5 | 189.0 | 220.25 | 248 | no | open | 1 | +0.1% | -0.7% | -70 |
| 2026-12-10 | FORTIS | nr7 | 877 | 813 | 973 | 57 | no | open | 1 | -1.0% | -1.7% | -604 |
| 2026-12-10 | ETERNAL | don55 | 406.5 | 379.0 | 448.0 | 123 | no | open | 1 | +0.4% | -0.4% | 60 |
| 2026-12-10 | ENRIN | flag | 3415 | 3110 | 3875 | 14 | no | open | 1 | -0.2% | -1.0% | -204 |
| 2026-12-10 | DIVISLAB | flag | 12725 | 11975 | 13850 | 3 | no | open | 1 | -0.0% | -0.8% | -107 |
| 2026-12-10 | DEVYANI | nr7 | 125.0 | 116.75 | 137.5 | 400 | no | open | 1 | +2.6% | +1.8% | 1,191 |
| 2026-12-10 | CUPID | don55 | 470.0 | 418.5 | 547.5 | 97 | no | open | 1 | -1.0% | -1.8% | -580 |
| 2026-12-10 | CRAFTSMAN | don55 | 12750 | 11775 | 14225 | 3 | no | open | 1 | +6.7% | +5.9% | 2,472 |
| 2026-12-10 | COHANCE | nr7 | 570 | 513 | 656 | 87 | no | open | 1 | +0.6% | -0.2% | 150 |
| 2026-12-10 | CENTRALBK | don55 | 35.9 | 32.3 | 41.3 | 1388 | no | open | 1 | -0.8% | -1.6% | -541 |
| 2026-12-10 | BIOCON | don55 | 401.5 | 376.5 | 439.0 | 124 | no | open | 1 | +1.3% | +0.5% | 533 |

Full ledger: `journal/recommendations.json` (1328 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-16 (out-of-sample from 2024-12-11, 497 stocks). 6 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 236 | +1.52% | +1.37% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1016 | +1.37% | +1.22% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 244 | +1.35% | +1.20% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 807 | +1.23% | +1.08% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 1990 | +1.08% | +0.93% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 162 | +0.89% | +0.73% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 739 | +0.85% | +0.70% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2522 | +0.70% | +0.55% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1482 | +0.67% | +0.52% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3116 | +0.63% | +0.48% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2458 | +0.43% | +0.27% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1701 | +0.41% | +0.26% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1076 | +0.33% | +0.18% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 116 | +0.31% | +0.16% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 45 | +0.30% | +0.14% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1331 | +0.27% | +0.12% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6413 | +0.27% | +0.12% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 846 | +0.24% | +0.09% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1923 | +0.20% | +0.05% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2837 | +0.19% | +0.04% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3212 | +0.14% | -0.01% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 519 | +0.08% | -0.07% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9166 | +0.07% | -0.09% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 3001 | +0.06% | -0.10% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1471 | +0.03% | -0.12% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 880 | +0.01% | -0.15% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1408 | +0.01% | -0.15% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1069 | -0.06% | -0.21% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1370 | -0.15% | -0.30% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-09 to 2026-12-10), 488 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1918 | -0.17% | 40% | -5.24 | no | -49508 |
| 12:30 | 1918 | -0.05% | 42% | -2.29 | no | 33546 |
| 15:00 | 1918 | -0.09% | 42% | -8.89 | no | -17053 |

## Rule changes

- 2026-12-11: now favoured: Up day on 2x the 50-day average volume; now a warning: Bullish engulfing candle after a down day; now a warning: Stochastic(14,3) %K crosses above %D below 20; now a warning: Supertrend(10, 3) turns up; no longer a warning: Up-day volume 1.5x down-day volume over 50 days, above the 50-day average
- 2026-12-08: now a warning: Up-day volume 1.5x down-day volume over 50 days, above the 50-day average
- 2026-12-07: no longer favoured: Up day on 2x the 50-day average volume; now a warning: Close above a rising 200-day average, first day; no longer a warning: 20-day EMA crosses above the 50-day EMA
- 2026-12-04: no longer favoured: Factor: top 10% by 12-month return skipping the last month (momentum); no longer favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-03: Relative strength line crosses above its 50-day average removed from avoid; now favoured: Factor: top 10% by 12-month return skipping the last month (momentum); now favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

- **2026-12-11** (run 11 Dec 2026 16:55 IST): Nifty 50 closed at 25,921.8 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 36, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1328 (259 closed, 1069 open).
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

Back-test 2015-11-16 to 2026-12-11 on 486 stocks; out of sample from 2023-12-12. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

| Rule | Verdict | In-sample vs avg stock /month (t) | Out-of-sample vs avg stock (t) | OOS net vs Nifty /month | OOS a year | Nifty a year | OOS worst fall | Turnover |
|---|---|---|---|---|---|---|---|---|
| Momentum 12-1: top 30 by 12-month return, skipping the last month | LEANING | +1.98% (5.03) | +1.21% (1.8) | +1.87% | +29.5% | +6.2% | -30% | 29% |
| Risk-adjusted momentum (NSE Momentum 30 style): 6- and 12-month return divided by volatility | LEANING | +1.63% (4.14) | +0.85% (1.27) | +1.49% | +24.6% | +6.2% | -26% | 36% |
| Residual momentum: 12-1 month return left after the Nifty's move, divided by its own noise | LEANING | +1.28% (3.6) | +0.91% (1.7) | +1.55% | +25.8% | +6.2% | -27% | 33% |
| Closest to the 52-week high | DROP | +0.39% (1.0) | +0.05% (0.1) | +0.55% | +12.3% | +6.2% | -21% | 76% |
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

