# Evidence Desk journal

Last updated by the daily run: **08 Dec 2026 16:55 IST**, market data as of the close of **2026-12-08**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,935.3 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 2 for weak markets. Trade plans printed: 74, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1176 (189 closed, 987 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.76 | +2.2% | 4173 | +0.9% (t 1.66) | AETHER, ANURAS, ASAHIINDIA, BEML, BOSCHLTD, COHANCE, CPPLUS, FLUOROCHEM, MAHABANK, STARHEALTH |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.2% | 2.36 | +1.8% | 2836 | +1.0% (t 1.95) | ASAHIINDIA, ATHERENERG, CYIENT, SAILIFE |
| Up 10%+ in 10 days | leaning | +0.9% | 2.95 | +1.4% | 3873 | +0.5% (t 2.25) | APARINDS, BANKINDIA, BDL, BHARATFORG, CPPLUS, DATAPATTNS, FLUOROCHEM, HINDUNILVR, HSCL, INOXINDIA, JWL, NAVINFLUOR +8 |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.19 | +1.7% | 3013 | +0.6% (t 1.66) | AETHER, ATHERENERG, BEML, BLUESTARCO, COHANCE, CPPLUS, HCLTECH |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.4% | -1.69 | -0.7% | 528 | -0.2% (t -0.43) | ABREL, ACC, AFCONS, APTUS, AWL, BATAINDIA, BDL, BLS, ECLERX, EIDPARRY, ESCORTS, FIRSTCRY +37 |
| Close back inside the lower Bollinger band | avoid | -1.3% | -2.03 | +0.1% | 2475 | -0.4% (t -0.73) | ACC, AMBUJACEM, CHOLAFIN, HDBFS, IOB, LTF, ONESOURCE, RAMCOCEM, SHREECEM, VMM |
| Close crosses below the 200-day average | avoid | -1.1% | -2.4 | +0.0% | 1681 | -0.3% (t -0.98) | BEL, GILLETTE, LTFOODS, OFSS |
| Close above a rising 200-day average, first day | avoid | -1.0% | -2.07 | -0.0% | 1207 | -0.0% (t -0.15) | BHARATFORG, BRIGADE, CGCL, EIHOTEL, GODREJPROP, HSCL, JINDALSTEL |
| Close crosses above the 200-day average | avoid | -0.9% | -1.79 | +0.1% | 1769 | -0.4% (t -1.56) | BHARATFORG, CGCL, DEEPAKNTR, GODREJPROP, HSCL, JINDALSTEL, TRIDENT |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | avoid | -0.4% | -1.51 | +0.5% | 3822 | -0.1% (t -0.33) | 360ONE, AFCONS, ATHERENERG, BAJAJFINSV, BHEL, GLENMARK, HDFCBANK, HDFCLIFE, HINDPETRO, HINDUNILVR, HSCL, ICICIBANK +8 |
| OBV crosses above its 20-day EMA | avoid | -0.3% | -1.61 | +0.7% | 6570 | -0.2% (t -1.66) | AADHARHFC, ACMESOLAR, AMBUJACEM, APLAPOLLO, APOLLOTYRE, ASHOKLEY, BAJAJ-AUTO, CLEAN, COALINDIA, EIDPARRY, GRASIM, GVT&D +13 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-08: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 474 Nifty 500 stocks, Dhan daily data 2015-11-11 to 2026-12-08. In-sample: before 2023-12-09. Out-of-sample: 2023-12-09 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.51% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 4.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Gap up 3%+ that holds into the close | 3134 | +0.1% (t 0.22) | 1591 | +0.8% (t 1.99) | +1.7% | 0.601 | 0.023295 | **near** |
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3078 | +1.8% (t 4.84) | 1533 | +1.0% (t 1.99) | +1.5% | 0.507 | 0.023295 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10845 | +0.6% (t 2.12) | 6570 | +0.7% (t 1.87) | +1.0% | 0.518 | 0.030742 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3757 | +0.0% (t 0.05) | 1814 | +1.5% (t 1.71) | +2.5% | 0.553 | 0.043633 | **near** |
| Narrowest range in 7 days | 82144 | +0.0% (t 1.07) | 40865 | +0.1% (t 1.59) | +0.5% | 0.476 | 0.055917 | **drop** |
| Down 10%+ in 5 days | 7320 | +0.4% (t 1.03) | 3319 | +0.6% (t 1.51) | +1.7% | 0.537 | 0.065522 | **drop** |
| New 52-week closing high | 15527 | -0.0% (t -0.13) | 7928 | +0.5% (t 1.43) | +0.9% | 0.519 | 0.076359 | **drop** |
| Within 3% of the 52-week high, first day | 14435 | +0.1% (t 0.55) | 7615 | +0.4% (t 1.21) | +0.8% | 0.525 | 0.113139 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3077 | +1.5% (t 4.33) | 1533 | +0.7% (t 1.21) | +1.1% | 0.475 | 0.113139 | **drop** |
| MACD crosses below its signal line | 24355 | +0.0% (t 0.43) | 13229 | +0.1% (t 1.2) | +0.8% | 0.475 | 0.11507 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14382 | -0.2% (t -1.4) | 6835 | +0.2% (t 1.13) | +0.6% | 0.486 | 0.129238 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3677 | +0.4% (t 0.57) | 1764 | +0.7% (t 1.05) | +1.3% | 0.539 | 0.146859 | **drop** |
| Down day on 3x the 50-day average volume | 8009 | +0.0% (t 0.0) | 3718 | +0.2% (t 1.04) | +0.9% | 0.476 | 0.14917 | **drop** |
| Factor: highest 10% 60-day volatility | 3079 | +0.9% (t 2.05) | 1533 | +0.7% (t 1.04) | +1.1% | 0.461 | 0.14917 | **drop** |
| New 52-week closing high on 1.5x average volume | 14809 | +0.3% (t 1.02) | 6588 | +0.5% (t 1.02) | +0.9% | 0.529 | 0.153864 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3235 | +0.4% (t 1.1) | 1598 | +0.4% (t 1.01) | +0.9% | 0.5 | 0.156248 | **drop** |
| Up day on 2x the 50-day average volume | 41306 | +0.1% (t 1.09) | 18352 | +0.1% (t 0.94) | +0.6% | 0.473 | 0.173609 | **drop** |
| Close above the prior 100-day high | 12339 | +0.1% (t 0.32) | 6139 | +0.3% (t 0.81) | +0.6% | 0.506 | 0.20897 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8542 | +0.3% (t 1.22) | 3584 | +0.2% (t 0.71) | +0.5% | 0.478 | 0.238852 | **drop** |
| Up 10%+ in 10 days | 17128 | +0.1% (t 0.42) | 8146 | +0.2% (t 0.69) | +0.5% | 0.494 | 0.245097 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61278 | +0.3% (t 2.27) | 31607 | +0.1% (t 0.66) | +0.5% | 0.476 | 0.254627 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5062 | -0.1% (t -0.38) | 2299 | +0.2% (t 0.6) | +0.5% | 0.487 | 0.274253 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 8998 | +0.3% (t 1.73) | 3870 | +0.1% (t 0.55) | +0.4% | 0.463 | 0.29116 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6799 | +0.1% (t 0.25) | 3192 | +0.1% (t 0.55) | +0.2% | 0.47 | 0.29116 | **drop** |
| Close above the prior 55-day high | 15677 | -0.1% (t -0.25) | 7690 | +0.2% (t 0.52) | +0.4% | 0.501 | 0.301532 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13602 | +0.2% (t 1.01) | 6394 | +0.1% (t 0.48) | +0.3% | 0.492 | 0.315614 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24574 | +0.1% (t 1.2) | 13296 | +0.0% (t 0.45) | +0.7% | 0.479 | 0.326355 | **drop** |
| New 52-week closing low | 5993 | -0.2% (t -0.29) | 3001 | +0.3% (t 0.42) | +1.2% | 0.515 | 0.337243 | **drop** |
| CCI(20) crosses above +100 | 32269 | +0.1% (t 0.85) | 15543 | +0.0% (t 0.18) | +0.4% | 0.483 | 0.428576 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15895 | -0.0% (t -0.23) | 7444 | +0.0% (t 0.11) | +0.2% | 0.488 | 0.456205 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22530 | +0.0% (t 0.06) | 10181 | +0.0% (t 0.02) | +0.3% | 0.485 | 0.492022 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1767 | -0.4% (t -0.71) | 848 | -0.1% (t -0.19) | +0.4% | 0.498 | 0.575345 | **drop** |
| Three down closes in a row above the 200-day average | 21554 | +0.5% (t 3.14) | 10946 | -0.0% (t -0.22) | +0.4% | 0.474 | 0.587064 | **drop** |
| RSI(14) crosses back above 30 | 7167 | -0.3% (t -0.99) | 4263 | -0.1% (t -0.25) | +0.9% | 0.467 | 0.598706 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19213 | -0.1% (t -0.55) | 10051 | -0.1% (t -0.25) | +0.0% | 0.485 | 0.598706 | **drop** |
| RSI(14) falls back below 70 | 13411 | +0.2% (t 0.83) | 5603 | -0.1% (t -0.39) | +0.1% | 0.497 | 0.651732 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19614 | -0.1% (t -0.64) | 11052 | -0.1% (t -0.39) | +0.9% | 0.466 | 0.651732 | **drop** |
| Narrowest range in 4 days and an inside bar | 67594 | +0.1% (t 1.52) | 29000 | -0.0% (t -0.42) | +0.4% | 0.467 | 0.662757 | **drop** |
| Money Flow Index(14) under 20 | 6194 | -0.2% (t -0.8) | 3267 | -0.1% (t -0.43) | +0.6% | 0.478 | 0.666402 | **drop** |
| 20-day rate of change turns positive | 30712 | +0.1% (t 1.51) | 16041 | -0.1% (t -0.48) | +0.5% | 0.475 | 0.684386 | **drop** |
| MACD crosses above zero | 10484 | +0.0% (t 0.02) | 5388 | -0.1% (t -0.53) | +0.3% | 0.467 | 0.701944 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4644 | -0.1% (t -0.64) | 2279 | -0.2% (t -0.55) | +0.5% | 0.459 | 0.70884 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15686 | +0.0% (t 0.13) | 7810 | -0.1% (t -0.59) | +0.3% | 0.465 | 0.722405 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3078 | +0.4% (t 1.29) | 1533 | -0.2% (t -0.6) | +0.2% | 0.459 | 0.725747 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18788 | +0.0% (t 0.25) | 11131 | -0.1% (t -0.68) | +0.4% | 0.484 | 0.751748 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13497 | +0.1% (t 0.38) | 5549 | -0.3% (t -0.73) | -0.0% | 0.496 | 0.767305 | **drop** |
| TRIX(15) turns positive | 7499 | +0.0% (t 0.02) | 3612 | -0.2% (t -0.76) | -0.0% | 0.466 | 0.776373 | **drop** |
| RSI(2) under 5 | 23014 | +0.2% (t 1.67) | 12516 | -0.2% (t -0.86) | +0.6% | 0.468 | 0.805105 | **drop** |
| Williams %R(14) crosses back above -80 | 38817 | +0.0% (t 0.01) | 22138 | -0.1% (t -0.89) | +0.8% | 0.474 | 0.813267 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1700 | -0.5% (t -1.58) | 1049 | -0.4% (t -0.9) | +0.3% | 0.444 | 0.81594 | **drop** |
| Factor: lowest 10% 60-day volatility | 3079 | -0.7% (t -1.92) | 1533 | -0.4% (t -0.9) | +0.0% | 0.461 | 0.81594 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5870 | -0.5% (t -2.47) | 2878 | -0.3% (t -0.95) | -0.0% | 0.474 | 0.828944 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19838 | +0.5% (t 2.78) | 10521 | -0.2% (t -1.01) | +0.4% | 0.472 | 0.843752 | **drop** |
| Close crosses above the 20-day average | 36250 | +0.0% (t 0.08) | 19109 | -0.1% (t -1.02) | +0.6% | 0.477 | 0.846136 | **drop** |
| Money Flow Index(14) crosses above 80 | 15411 | -0.1% (t -0.53) | 7102 | -0.2% (t -1.07) | -0.0% | 0.471 | 0.85769 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13550 | -0.0% (t -0.35) | 7089 | -0.2% (t -1.12) | +0.3% | 0.468 | 0.868643 | **drop** |
| MACD crosses above its signal line below zero | 13649 | +0.0% (t 0.08) | 7948 | -0.3% (t -1.13) | +0.5% | 0.46 | 0.870762 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15701 | -0.1% (t -0.48) | 9343 | -0.3% (t -1.14) | +0.7% | 0.482 | 0.872857 | **drop** |
| Gap down 3%+ | 8147 | -0.5% (t -1.23) | 2917 | -0.5% (t -1.16) | +0.2% | 0.511 | 0.876976 | **drop** |
| Close crosses below the 200-day average | 9516 | -0.3% (t -1.89) | 5403 | -0.4% (t -1.28) | +0.3% | 0.443 | 0.899727 | **drop** |
| OBV at a 50-day high while price is not | 21950 | +0.1% (t 0.45) | 10904 | -0.2% (t -1.48) | +0.2% | 0.459 | 0.930563 | **drop** |
| Close above the Ichimoku cloud, first day | 16084 | -0.2% (t -1.48) | 8167 | -0.2% (t -1.54) | +0.3% | 0.467 | 0.93822 | **drop** |
| Close back inside the lower Bollinger band | 15782 | -0.1% (t -0.37) | 9340 | -0.4% (t -1.55) | +0.6% | 0.471 | 0.939429 | **drop** |
| Bullish engulfing candle after a down day | 22300 | -0.0% (t -0.35) | 12460 | -0.2% (t -1.58) | +0.4% | 0.466 | 0.942947 | **drop** |
| Close crosses above the 50-day average | 21333 | -0.2% (t -1.68) | 11414 | -0.3% (t -1.85) | +0.4% | 0.465 | 0.967843 | **drop** |
| CCI(20) crosses back above -100 | 27059 | -0.1% (t -0.96) | 16124 | -0.3% (t -1.91) | +0.5% | 0.471 | 0.971933 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17049 | -0.0% (t -0.08) | 8325 | -0.3% (t -1.91) | +0.2% | 0.464 | 0.971933 | **drop** |
| OBV crosses above its 20-day EMA | 35845 | -0.2% (t -3.12) | 18545 | -0.2% (t -1.93) | +0.4% | 0.471 | 0.973197 | **drop** |
| Close crosses above the 200-day average | 9696 | -0.5% (t -3.07) | 5192 | -0.6% (t -2.13) | +0.0% | 0.459 | 0.983414 | **drop** |
| Parabolic SAR flips below price | 26811 | -0.1% (t -1.0) | 14543 | -0.2% (t -2.18) | +0.4% | 0.473 | 0.985371 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3078 | -0.6% (t -1.32) | 1533 | -0.9% (t -2.21) | -0.5% | 0.434 | 0.986447 | **drop** |
| Close above a rising 200-day average, first day | 6419 | -0.0% (t -0.21) | 3525 | -0.6% (t -2.22) | +0.0% | 0.459 | 0.986791 | **drop** |
| Hammer after a 5-day decline | 9426 | -0.0% (t -0.3) | 6069 | -0.3% (t -2.36) | +0.7% | 0.481 | 0.990863 | **drop** |
| RSI(14) crosses above 50 | 34185 | -0.1% (t -0.76) | 17985 | -0.2% (t -2.76) | +0.4% | 0.469 | 0.99711 | **drop** |
| Relative strength line crosses above its 50-day average | 23789 | -0.3% (t -2.63) | 11678 | -0.3% (t -2.76) | +0.2% | 0.465 | 0.99711 | **drop** |
| Supertrend(10, 3) turns up | 7632 | -0.5% (t -2.22) | 4255 | -0.5% (t -2.9) | -0.2% | 0.454 | 0.998134 | **drop** |
| Close above the prior 20-day high | 24868 | -0.2% (t -1.15) | 12230 | -0.0% (t -0.0) | +0.2% | 0.488 | 0.5 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, ADANIENSOL, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, AZAD, BALRAMCHIN, BBOX, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GLAND, HEGAM, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, LAURUSLABS, LENSKART and 19 more
- near: Relative strength line vs Nifty at a 1-year high: ASAHIINDIA, ATHERENERG, CYIENT, SAILIFE
- near: Gap up 3%+ that holds into the close: BHARATFORG, DATAPATTNS

## Every recommendation and what happened

The desk printed **1176 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 189 (target 78, stop 111, time exit 0); open: 987.
- All plans, including open ones marked to the last close: average +0.7%, -0.3% vs the Nifty, 0.464 beat the Nifty, Rs 63,235 if every plan had been taken.
- Closed plans only: average +0.5%, Rs -2,247.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 484 | 104 | 51 / 53 / 0 | +1.0% | -0.5% | 50,669 |
| don55 | 208 | 28 | 7 / 21 / 0 | +0.1% | -0.4% | 7,864 |
| nr7 | 188 | 29 | 13 / 16 / 0 | +1.3% | +0.7% | 39,562 |
| hi52v | 105 | 8 | 0 / 8 / 0 | +0.2% | -0.1% | -22,078 |
| qdrop10 | 72 | 5 | 2 / 3 / 0 | -0.2% | -1.1% | -20,058 |
| volbreak | 47 | 10 | 2 / 8 / 0 | -0.9% | -1.5% | -4,344 |
| downtrend | 24 | 4 | 3 / 1 / 0 | +1.9% | -0.4% | 2,817 |
| qdrop | 24 | 1 | 0 / 1 / 0 | +1.1% | +0.2% | 2,423 |
| macd0 | 23 | 0 | 0 / 0 / 0 | +0.8% | +1.0% | 5,746 |
| rsnew | 1 | 0 | 0 / 0 / 0 | +1.6% | +1.5% | 634 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 95 | +0.1% | 0.442 |
| rising | 567 | +0.1% | 0.443 |
| score0 | 251 | -0.7% | 0.367 |
| score2 | 384 | -0.9% | 0.406 |
| score4 | 237 | +0.5% | 0.494 |
| score6 | 129 | +1.4% | 0.55 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 | ZENTEC | flag | 1896 | 1710 | 2176 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | ZENSARTECH | don55 | 586 | 535 | 663 | 85 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | WIPRO | don55 | 202.25 | 189.75 | 221.0 | 247 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | WELSPUNLIV | flag | 287.5 | 262.0 | 326.0 | 173 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | VTL | nr7 | 529 | 494 | 582 | 94 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | VIJAYA | nr7 | 1640 | 1526 | 1812 | 30 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | VBL | don55 | 447.0 | 417.5 | 491.5 | 111 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | TCS | don55 | 2665 | 2485 | 2935 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | TATAINVEST | flag | 634 | 569 | 732 | 76 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | TATACOMM | nr7 | 1756 | 1654 | 1910 | 28 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | SYRMA | flag | 1668 | 1512 | 1902 | 29 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | STLTECH | qdrop10 | 589 | 510 | 708 | 63 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | STARHEALTH | hi52v | 630 | 594 | 684 | 79 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | SRF | don55 | 2720 | 2550 | 2975 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | SIGNATURE | don55 | 902 | 824 | 1019 | 55 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | SCHNEIDER | flag | 1136 | 1038 | 1284 | 44 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | SBILIFE | nr7 | 1820 | 1738 | 1944 | 27 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | SANSERA | don55 | 5190 | 4810 | 5760 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | SAILIFE | don55 | 2010 | 1825 | 2290 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | SAGILITY | nr7 | 46.9 | 42.9 | 52.9 | 1066 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | RUBICON | flag | 1950 | 1686 | 2346 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | PTCIL | qdrop10 | 24825 | 19525 | 32775 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | PRESTIGE | flag | 1788 | 1628 | 2028 | 27 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | POONAWALLA | nr7 | 505 | 468 | 561 | 99 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | POLICYBZR | flag | 1198 | 1108 | 1334 | 41 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | OBEROIRLTY | flag | 1924 | 1806 | 2102 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | NYKAA | don55 | 370.5 | 345.0 | 409.0 | 134 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | NUVOCO | nr7 | 351.5 | 326.5 | 389.0 | 142 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | NAVINFLUOR | don55 | 11400 | 10525 | 12725 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | NAVA | nr7 | 540 | 497 | 605 | 92 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | NATCOPHARM | nr7 | 817 | 776 | 879 | 61 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | MTARTECH | flag | 7030 | 5890 | 8740 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | MAHABANK | hi52v | 100.0 | 92.25 | 111.75 | 500 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | LTTS | don55 | 4590 | 4275 | 5065 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | LTM | don55 | 4545 | 4255 | 4980 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | KIMS | nr7 | 770 | 727 | 835 | 64 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | KFINTECH | nr7 | 979 | 908 | 1086 | 51 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | KARURVYSYA | qdrop10 | 338.0 | 304.0 | 389.0 | 147 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | JKCEMENT | nr7 | 5150 | 4820 | 5650 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | J&KBANK | flag | 142.0 | 127.75 | 163.5 | 350 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | ITCHOTELS | flag | 198.5 | 186.0 | 217.25 | 251 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | INFY | don55 | 1228 | 1154 | 1340 | 40 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | INDUSTOWER | nr7 | 382.0 | 357.0 | 419.5 | 130 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | INDHOTEL | nr7 | 904 | 854 | 979 | 55 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | HINDUNILVR | don55 | 2255 | 2135 | 2435 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | HCLTECH | don55 | 1556 | 1416 | 1766 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | HAL | flag | 5500 | 5160 | 6010 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | GLENMARK | flag | 2985 | 2795 | 3270 | 16 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | GAIL | don55 | 201.0 | 188.0 | 220.5 | 248 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | FORCEMOT | don55 | 24200 | 21800 | 27800 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | FLUOROCHEM | hi52v | 5410 | 5020 | 6000 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | EIHOTEL | flag | 347.0 | 320.5 | 387.0 | 144 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | DRREDDY | don55 | 1446 | 1378 | 1548 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | DEEPAKFERT | flag | 1510 | 1390 | 1690 | 33 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | DATAPATTNS | don55 | 4810 | 4195 | 5735 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | CYIENT | don55 | 1422 | 1282 | 1632 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | CUB | qdrop10 | 214.75 | 197.25 | 241.0 | 232 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | CPPLUS | hi52v | 4525 | 4000 | 5315 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | COHANCE | hi52v | 558 | 500 | 645 | 86 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | COFORGE | don55 | 2270 | 2105 | 2520 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | BOSCHLTD | hi52v | 56500 | 52100 | 63100 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | BEML | hi52v | 2470 | 2220 | 2845 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | BBOX | don55 | 1074 | 884 | 1360 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | BANKINDIA | don55 | 176.0 | 160.5 | 199.25 | 284 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | BANKBARODA | don55 | 292.5 | 274.5 | 319.5 | 170 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | AUBANK | nr7 | 971 | 901 | 1076 | 51 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | ATHERENERG | don55 | 2035 | 1795 | 2395 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | ASAHIINDIA | hi52v | 1240 | 1134 | 1400 | 40 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | ANURAS | hi52v | 1414 | 1326 | 1546 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | ANGELONE | flag | 388.5 | 353.0 | 442.0 | 128 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | AETHER | hi52v | 1974 | 1694 | 2394 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | ADANIPOWER | qdrop10 | 187.0 | 154.5 | 235.75 | 153 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | ADANIGREEN | qdrop10 | 1210 | 1110 | 1360 | 41 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | ABDL | flag | 862 | 789 | 972 | 58 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | ZENSARTECH | macd0 | 570 | 521 | 644 | 87 | no | open | 1 | +2.8% | +2.8% | 1,272 |
| 2026-12-07 | WOCKPHARMA | hi52v | 2500 | 2230 | 2905 | 18 | no | open | 1 | -4.1% | -4.1% | -1,945 |
| 2026-12-07 | WIPRO | macd0 | 201.0 | 188.5 | 219.75 | 248 | no | open | 1 | +0.7% | +0.6% | 213 |
| 2026-12-07 | WELSPUNLIV | flag | 285.0 | 259.0 | 324.0 | 175 | no | open | 1 | +0.8% | +0.8% | 287 |
| 2026-12-07 | VBL | macd0 | 435.5 | 410.0 | 474.0 | 114 | no | open | 1 | +2.6% | +2.6% | 1,176 |
| 2026-12-07 | UPL | nr7 | 556 | 524 | 604 | 89 | no | open | 1 | +1.6% | +1.6% | 677 |

Full ledger: `journal/recommendations.json` (1176 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-11 (out-of-sample from 2024-12-08, 497 stocks). 7 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 236 | +1.53% | +1.34% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1010 | +1.41% | +1.21% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 249 | +1.30% | +1.10% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 802 | +1.23% | +1.04% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2001 | +1.06% | +0.86% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | yes | no | 160 | +1.01% | +0.82% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 733 | +0.89% | +0.69% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2495 | +0.74% | +0.54% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1470 | +0.71% | +0.51% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3109 | +0.62% | +0.42% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 44 | +0.57% | +0.37% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2437 | +0.47% | +0.28% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 117 | +0.43% | +0.23% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1693 | +0.43% | +0.23% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1070 | +0.38% | +0.18% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6353 | +0.33% | +0.13% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1316 | +0.28% | +0.08% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 840 | +0.26% | +0.06% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1924 | +0.21% | +0.01% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2814 | +0.19% | -0.00% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3212 | +0.17% | -0.03% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9105 | +0.08% | -0.12% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 513 | +0.08% | -0.12% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 3013 | +0.07% | -0.13% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1488 | +0.05% | -0.15% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1403 | +0.02% | -0.18% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 881 | +0.01% | -0.19% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1344 | -0.02% | -0.22% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | yes | 1069 | -0.06% | -0.25% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-04 to 2026-12-07), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1786 | -0.23% | 42% | -6.52 | no | -31232 |
| 12:30 | 1786 | -0.06% | 45% | -2.81 | no | 36507 |
| 15:00 | 1786 | -0.10% | 43% | -9.0 | no | -39405 |

## Rule changes

- 2026-12-08: now a warning: Up-day volume 1.5x down-day volume over 50 days, above the 50-day average
- 2026-12-07: no longer favoured: Up day on 2x the 50-day average volume; now a warning: Close above a rising 200-day average, first day; no longer a warning: 20-day EMA crosses above the 50-day EMA
- 2026-12-04: no longer favoured: Factor: top 10% by 12-month return skipping the last month (momentum); no longer favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-03: Relative strength line crosses above its 50-day average removed from avoid; now favoured: Factor: top 10% by 12-month return skipping the last month (momentum); now favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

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

Back-test 2015-11-11 to 2026-12-08 on 487 stocks; out of sample from 2023-12-09. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

| Rule | Verdict | In-sample vs avg stock /month (t) | Out-of-sample vs avg stock (t) | OOS net vs Nifty /month | OOS a year | Nifty a year | OOS worst fall | Turnover |
|---|---|---|---|---|---|---|---|---|
| Momentum 12-1: top 30 by 12-month return, skipping the last month | LEANING | +1.98% (5.03) | +1.21% (1.8) | +1.87% | +29.5% | +6.2% | -30% | 29% |
| Risk-adjusted momentum (NSE Momentum 30 style): 6- and 12-month return divided by volatility | LEANING | +1.63% (4.14) | +0.85% (1.27) | +1.49% | +24.6% | +6.2% | -26% | 36% |
| Residual momentum: 12-1 month return left after the Nifty's move, divided by its own noise | LEANING | +1.28% (3.6) | +0.91% (1.7) | +1.55% | +25.8% | +6.2% | -27% | 33% |
| Closest to the 52-week high | DROP | +0.39% (1.02) | +0.03% (0.06) | +0.53% | +12.0% | +6.2% | -21% | 76% |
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

