# Evidence Desk journal

Last updated by the daily run: **21 Dec 2026 09:21 IST**, market data as of the close of **2026-12-18**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,728.5 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 57, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1611 (622 closed, 989 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.95 | +2.2% | 4014 | +0.9% (t 1.65) | ACE, AETHER, ANANDRATHI, ASTERDM, BOSCHLTD, CIPLA, GRAPHITE, HONASA, MEDANTA, SUNPHARMA, URBANCO |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.4% | 2.69 | +2.0% | 2775 | +1.0% (t 1.94) | BOSCHLTD, CIPLA, COFORGE, CYIENT, KALYANKJIL, MCX, MINDACORP, MOTILALOFS, PPLPHARMA, SUNPHARMA, URBANCO |
| Up 10%+ in 10 days | leaning | +0.9% | 2.95 | +1.3% | 3918 | +0.5% (t 2.22) | ATHERENERG, BBOX, CROMPTON, CYIENT, DOMS, ETERNAL, FORCEMOT, INDUSINDBK, KPITTECH, SUNPHARMA |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.38 | +1.6% | 2958 | +0.6% (t 1.76) | BANKINDIA, EMCURE, HONASA, MINDACORP, TECHM, URBANCO |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.54 | +1.1% | 8060 | +0.6% (t 2.72) | 360ONE, ABBOTINDIA, ACE, ALKEM, ANANDRATHI, ASTERDM, BBOX, BIOCON, BLS, BOSCHLTD, BSE, CEMPRO +28 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.4% | -2.28 | -0.1% | 2472 | -0.4% (t -0.71) | AIIL, AMBUJACEM, CANBK, INDIAMART, INTELLECT, M&MFIN, NLCINDIA, NSLNISP, NUVOCO, ONGC, PATANJALI, RECLTD +5 |
| Close above a rising 200-day average, first day | avoid | -1.0% | -1.92 | -0.1% | 1221 | -0.1% (t -0.27) | ELGIEQUIP, HFCL |
| Close crosses below the 200-day average | avoid | -1.0% | -2.41 | -0.1% | 1734 | -0.3% (t -1.05) | BHARATFORG |
| Close crosses above the 200-day average | avoid | -0.8% | -1.55 | +0.1% | 1818 | -0.5% (t -1.7) | ALKEM, CENTRALBK, ELGIEQUIP, FACT, HFCL, LUPIN, SOBHA |
| Stochastic(14,3) %K crosses above %D below 20 | avoid | -0.7% | -1.52 | +0.5% | 2955 | -0.2% (t -1.12) | AADHARHFC, ACC, ADANIGREEN, ADANIPORTS, AFCONS, AIIL, BANDHANBNK, BSOFT, CUB, FIRSTCRY, HINDCOPPER, HOMEFIRST +20 |
| OBV crosses above its 20-day EMA | avoid | -0.4% | -2.02 | +0.5% | 6595 | -0.2% (t -1.64) | AAVAS, ABBOTINDIA, AIIL, AUBANK, BAJAJHFL, BAJFINANCE, BPCL, BRITANNIA, DMART, GESHIP, GICRE, GRASIM +24 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-18: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 475 Nifty 500 stocks, Dhan daily data 2015-11-24 to 2026-12-18. In-sample: before 2023-12-19. Out-of-sample: 2023-12-19 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.50% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 4.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Relative strength line vs Nifty at a 1-year high | 10874 | +0.6% (t 2.14) | 6513 | +0.7% (t 1.9) | +1.1% | 0.517 | 0.028717 | **near** |
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3084 | +1.8% (t 4.85) | 1537 | +0.9% (t 1.86) | +1.3% | 0.499 | 0.031443 | **near** |
| MACD crosses below its signal line | 24439 | +0.1% (t 0.66) | 13205 | +0.2% (t 1.84) | +0.9% | 0.473 | 0.032884 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3750 | -0.0% (t -0.02) | 1830 | +1.5% (t 1.68) | +2.5% | 0.552 | 0.046479 | **drop** |
| Narrowest range in 7 days | 82080 | +0.0% (t 0.97) | 41064 | +0.1% (t 1.66) | +0.6% | 0.474 | 0.048457 | **near** |
| Gap up 3%+ that holds into the close | 3125 | +0.2% (t 0.33) | 1598 | +0.7% (t 1.63) | +1.6% | 0.6 | 0.051551 | **drop** |
| Down 10%+ in 5 days | 7320 | +0.4% (t 0.98) | 3332 | +0.6% (t 1.42) | +1.8% | 0.535 | 0.077804 | **drop** |
| Factor: highest 10% 60-day volatility | 3085 | +0.9% (t 1.79) | 1537 | +0.7% (t 1.34) | +1.2% | 0.468 | 0.090123 | **drop** |
| New 52-week closing high | 15715 | -0.0% (t -0.08) | 7789 | +0.5% (t 1.33) | +0.9% | 0.517 | 0.091759 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3282 | +0.5% (t 1.63) | 1609 | +0.6% (t 1.23) | +1.0% | 0.517 | 0.109349 | **drop** |
| Within 3% of the 52-week high, first day | 14578 | +0.2% (t 0.71) | 7513 | +0.4% (t 1.11) | +0.8% | 0.524 | 0.1335 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3084 | +1.6% (t 4.98) | 1537 | +0.5% (t 1.11) | +1.0% | 0.472 | 0.1335 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14385 | -0.2% (t -1.22) | 6792 | +0.2% (t 1.04) | +0.6% | 0.485 | 0.14917 | **drop** |
| Up day on 2x the 50-day average volume | 41443 | +0.2% (t 1.15) | 18316 | +0.1% (t 0.95) | +0.6% | 0.471 | 0.171056 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3708 | +0.4% (t 0.57) | 1733 | +0.6% (t 0.91) | +1.2% | 0.533 | 0.181411 | **drop** |
| New 52-week closing high on 1.5x average volume | 14990 | +0.3% (t 1.15) | 6441 | +0.5% (t 0.91) | +0.8% | 0.527 | 0.181411 | **drop** |
| Down day on 3x the 50-day average volume | 8001 | -0.0% (t -0.05) | 3739 | +0.2% (t 0.91) | +0.9% | 0.474 | 0.181411 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61470 | +0.3% (t 2.34) | 31544 | +0.1% (t 0.85) | +0.6% | 0.474 | 0.197663 | **drop** |
| Close above the prior 100-day high | 12477 | +0.1% (t 0.37) | 6052 | +0.3% (t 0.77) | +0.6% | 0.505 | 0.22065 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8573 | +0.3% (t 1.1) | 3556 | +0.2% (t 0.71) | +0.5% | 0.478 | 0.238852 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 304 | -1.3% (t -0.76) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5093 | -0.0% (t -0.16) | 2302 | +0.2% (t 0.62) | +0.5% | 0.487 | 0.267629 | **drop** |
| Up 10%+ in 10 days | 17158 | +0.1% (t 0.56) | 8228 | +0.2% (t 0.62) | +0.5% | 0.49 | 0.267629 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6839 | -0.1% (t -0.44) | 3192 | +0.2% (t 0.6) | +0.3% | 0.466 | 0.274253 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13698 | +0.3% (t 1.47) | 6506 | +0.2% (t 0.58) | +0.4% | 0.487 | 0.280957 | **drop** |
| Three down closes in a row above the 200-day average | 21640 | +0.5% (t 2.95) | 10914 | +0.1% (t 0.51) | +0.6% | 0.474 | 0.305026 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3084 | +0.7% (t 1.94) | 1537 | +0.2% (t 0.42) | +0.7% | 0.491 | 0.337243 | **drop** |
| Close above the prior 55-day high | 15833 | -0.0% (t -0.18) | 7619 | +0.1% (t 0.41) | +0.4% | 0.5 | 0.340903 | **drop** |
| New 52-week closing low | 5977 | -0.2% (t -0.37) | 3016 | +0.2% (t 0.32) | +1.1% | 0.514 | 0.374484 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 9040 | +0.4% (t 1.83) | 3836 | +0.0% (t 0.16) | +0.4% | 0.459 | 0.436441 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24410 | +0.1% (t 1.64) | 13292 | +0.0% (t 0.04) | +0.7% | 0.477 | 0.484047 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 16042 | -0.0% (t -0.07) | 7404 | +0.0% (t 0.03) | +0.2% | 0.484 | 0.488034 | **drop** |
| CCI(20) crosses above +100 | 32386 | +0.1% (t 0.87) | 15566 | -0.0% (t -0.01) | +0.4% | 0.48 | 0.503989 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1768 | -0.4% (t -0.82) | 852 | -0.0% (t -0.06) | +0.5% | 0.496 | 0.523922 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22652 | +0.0% (t 0.15) | 10133 | -0.0% (t -0.1) | +0.3% | 0.483 | 0.539828 | **drop** |
| Close above the prior 20-day high | 25052 | -0.2% (t -1.1) | 12229 | -0.0% (t -0.1) | +0.3% | 0.486 | 0.539828 | **drop** |
| RSI(14) crosses back above 30 | 7064 | -0.3% (t -1.08) | 4274 | -0.1% (t -0.13) | +1.0% | 0.467 | 0.551717 | **drop** |
| Narrowest range in 4 days and an inside bar | 67529 | +0.1% (t 1.43) | 29048 | -0.0% (t -0.16) | +0.5% | 0.465 | 0.563559 | **drop** |
| RSI(14) falls back below 70 | 13514 | +0.2% (t 0.71) | 5579 | -0.1% (t -0.27) | +0.2% | 0.492 | 0.60642 | **drop** |
| Money Flow Index(14) under 20 | 6159 | -0.2% (t -0.94) | 3270 | -0.2% (t -0.48) | +0.6% | 0.478 | 0.684386 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19895 | +0.4% (t 2.51) | 10510 | -0.1% (t -0.5) | +0.5% | 0.472 | 0.691462 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19304 | -0.1% (t -0.54) | 10244 | -0.1% (t -0.55) | +0.0% | 0.482 | 0.70884 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4621 | -0.1% (t -0.64) | 2321 | -0.2% (t -0.56) | +0.5% | 0.455 | 0.71226 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18821 | +0.0% (t 0.23) | 11154 | -0.1% (t -0.57) | +0.5% | 0.483 | 0.715661 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19543 | -0.1% (t -0.89) | 11046 | -0.2% (t -0.62) | +0.9% | 0.466 | 0.732371 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13626 | +0.1% (t 0.63) | 5485 | -0.2% (t -0.65) | +0.0% | 0.493 | 0.742154 | **drop** |
| RSI(2) under 5 | 23032 | +0.2% (t 1.42) | 12581 | -0.1% (t -0.65) | +0.7% | 0.467 | 0.742154 | **drop** |
| MACD crosses above zero | 10449 | +0.0% (t 0.01) | 5513 | -0.1% (t -0.71) | +0.3% | 0.464 | 0.761148 | **drop** |
| TRIX(15) turns positive | 7508 | +0.0% (t 0.18) | 3733 | -0.2% (t -0.79) | +0.0% | 0.464 | 0.785236 | **drop** |
| 20-day rate of change turns positive | 30676 | +0.1% (t 1.49) | 16160 | -0.1% (t -0.85) | +0.6% | 0.473 | 0.802337 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1688 | -0.5% (t -1.55) | 1063 | -0.4% (t -0.87) | +0.4% | 0.444 | 0.80785 | **drop** |
| Williams %R(14) crosses back above -80 | 38714 | -0.0% (t -0.37) | 22119 | -0.1% (t -0.89) | +0.8% | 0.473 | 0.813267 | **drop** |
| Factor: lowest 10% 60-day volatility | 3085 | -0.7% (t -1.94) | 1537 | -0.5% (t -0.98) | -0.0% | 0.463 | 0.836457 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15705 | -0.1% (t -0.53) | 9356 | -0.3% (t -1.08) | +0.8% | 0.482 | 0.859929 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5883 | -0.5% (t -2.3) | 2942 | -0.3% (t -1.1) | -0.0% | 0.472 | 0.864334 | **drop** |
| Close crosses above the 20-day average | 36130 | +0.0% (t 0.25) | 19170 | -0.1% (t -1.11) | +0.6% | 0.475 | 0.8665 | **drop** |
| MACD crosses above its signal line below zero | 13446 | +0.0% (t 0.08) | 7994 | -0.3% (t -1.12) | +0.5% | 0.459 | 0.868643 | **drop** |
| Money Flow Index(14) crosses above 80 | 15530 | -0.1% (t -0.42) | 7125 | -0.3% (t -1.14) | +0.0% | 0.469 | 0.872857 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15611 | +0.0% (t 0.24) | 7950 | -0.1% (t -1.16) | +0.3% | 0.461 | 0.876976 | **drop** |
| OBV at a 50-day high while price is not | 21981 | +0.1% (t 0.48) | 10959 | -0.2% (t -1.22) | +0.3% | 0.457 | 0.888768 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13493 | -0.0% (t -0.3) | 7208 | -0.2% (t -1.3) | +0.3% | 0.465 | 0.9032 | **drop** |
| Bullish engulfing candle after a down day | 22277 | -0.0% (t -0.45) | 12541 | -0.2% (t -1.46) | +0.4% | 0.464 | 0.927855 | **drop** |
| Close crosses below the 200-day average | 9492 | -0.3% (t -2.11) | 5470 | -0.4% (t -1.49) | +0.3% | 0.442 | 0.931888 | **drop** |
| Gap down 3%+ | 8146 | -0.4% (t -0.97) | 2931 | -0.6% (t -1.5) | +0.1% | 0.508 | 0.933193 | **drop** |
| Close back inside the lower Bollinger band | 15708 | -0.1% (t -0.33) | 9348 | -0.4% (t -1.54) | +0.7% | 0.47 | 0.93822 | **drop** |
| Close above the Ichimoku cloud, first day | 16065 | -0.2% (t -1.52) | 8238 | -0.2% (t -1.63) | +0.3% | 0.465 | 0.948449 | **drop** |
| Close crosses above the 50-day average | 21261 | -0.2% (t -1.74) | 11534 | -0.2% (t -1.76) | +0.4% | 0.464 | 0.960796 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17076 | -0.0% (t -0.19) | 8340 | -0.4% (t -1.86) | +0.2% | 0.463 | 0.968557 | **drop** |
| CCI(20) crosses back above -100 | 26849 | -0.1% (t -1.09) | 16134 | -0.3% (t -1.89) | +0.6% | 0.471 | 0.970621 | **drop** |
| OBV crosses above its 20-day EMA | 35712 | -0.2% (t -2.97) | 18604 | -0.2% (t -2.0) | +0.4% | 0.469 | 0.97725 | **drop** |
| Close crosses above the 200-day average | 9627 | -0.5% (t -3.3) | 5261 | -0.6% (t -2.05) | +0.1% | 0.458 | 0.979818 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3084 | -0.7% (t -1.34) | 1537 | -0.8% (t -2.07) | -0.3% | 0.44 | 0.980774 | **drop** |
| Close above a rising 200-day average, first day | 6370 | -0.1% (t -0.35) | 3549 | -0.7% (t -2.09) | +0.0% | 0.459 | 0.981691 | **drop** |
| Parabolic SAR flips below price | 26741 | -0.1% (t -0.91) | 14503 | -0.2% (t -2.21) | +0.4% | 0.471 | 0.986447 | **drop** |
| Hammer after a 5-day decline | 9426 | -0.0% (t -0.1) | 6061 | -0.2% (t -2.3) | +0.7% | 0.481 | 0.989276 | **drop** |
| RSI(14) crosses above 50 | 34079 | -0.1% (t -0.81) | 18083 | -0.2% (t -2.73) | +0.5% | 0.468 | 0.996833 | **drop** |
| Supertrend(10, 3) turns up | 7630 | -0.4% (t -2.11) | 4315 | -0.6% (t -2.93) | -0.1% | 0.452 | 0.998305 | **drop** |
| Relative strength line crosses above its 50-day average | 23775 | -0.3% (t -2.63) | 11672 | -0.3% (t -3.01) | +0.2% | 0.464 | 0.998694 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, BBOX, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DATAPATTNS, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GABRIEL, GLAND, GROWW, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, LAURUSLABS, LENSKART and 19 more
- near: Narrowest range in 7 days: ABDL, ABREL, AEGISVOPAK, ANURAS, APTUS, ASHOKLEY, AZAD, BAJAJ-AUTO, BATAINDIA, BEL, CARBORUNIV, CASTROLIND, CEATLTD, CHENNPETRO, COHANCE, CONCORDBIO, CUMMINSIND, DRREDDY, FORCEMOT, GESHIP, GLAND, GLAXO, GLENMARK, HFCL, HINDZINC, IDFCFIRSTB, IGL, IIFL, JBMA, JINDALSTEL and 23 more
- near: Relative strength line vs Nifty at a 1-year high: BOSCHLTD, CIPLA, COFORGE, CYIENT, KALYANKJIL, MCX, MINDACORP, MOTILALOFS, PPLPHARMA, SUNPHARMA, URBANCO
- near: MACD crosses below its signal line: AEGISVOPAK, EICHERMOT, EIHOTEL, MOTHERSON, NTPCGREEN, PIDILITIND, RHIM, SANSERA, SOLARINDS, VTL, WHIRLPOOL

## Every recommendation and what happened

The desk printed **1611 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 622 (target 169, stop 292, time exit 161); open: 989.
- All plans, including open ones marked to the last close: average +0.5%, +0.3% vs the Nifty, 0.52 beat the Nifty, Rs 28,261 if every plan had been taken.
- Closed plans only: average -0.3%, Rs -199,903.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 614 | 321 | 87 / 114 / 120 | +0.9% | +0.2% | 86,027 |
| nr7 | 298 | 88 | 33 / 48 / 7 | +0.5% | +0.7% | -12,251 |
| don55 | 291 | 93 | 24 / 59 / 10 | +0.3% | +0.6% | 18,645 |
| hi52v | 164 | 37 | 5 / 28 / 4 | +0.2% | +0.6% | -30,859 |
| qdrop10 | 104 | 26 | 6 / 18 / 2 | -1.1% | -1.1% | -41,454 |
| volbreak | 49 | 26 | 6 / 13 / 7 | -0.0% | -0.1% | 9,965 |
| macd0 | 40 | 11 | 4 / 7 / 0 | +0.3% | +1.2% | 1,333 |
| downtrend | 24 | 17 | 4 / 2 / 11 | +1.5% | -0.1% | 2,158 |
| qdrop | 24 | 3 | 0 / 3 / 0 | -0.6% | -0.7% | -8,614 |
| rsnew | 3 | 0 | 0 / 0 / 0 | +2.7% | +2.8% | 3,312 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 127 | -0.1% | 0.402 |
| rising | 898 | +1.1% | 0.547 |
| score0 | 271 | -1.3% | 0.362 |
| score2 | 401 | -0.7% | 0.434 |
| score4 | 271 | +1.1% | 0.554 |
| score6 | 146 | +2.5% | 0.555 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-18 | ZENTEC | flag | 1860 | 1698 | 2104 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | WELSPUNLIV | nr7 | 291.0 | 265.0 | 330.0 | 171 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | URBANCO | hi52v | 206.25 | 178.75 | 247.5 | 181 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | TVSMOTOR | nr7 | 4350 | 4055 | 4795 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | TRIDENT | flag | 26.0 | 23.5 | 29.75 | 1923 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | TORNTPHARM | don55 | 5260 | 5020 | 5620 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | TENNIND | flag | 488.5 | 435.0 | 569.0 | 93 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | SWIGGY | nr7 | 213.0 | 187.0 | 252.0 | 192 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | SWANCORP | flag | 272.0 | 243.5 | 315.0 | 175 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | SUNPHARMA | hi52v | 2170 | 2035 | 2375 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | RUBICON | hi52v | 2190 | 1930 | 2580 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | RRKABEL | qdrop10 | 1610 | 1484 | 1800 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | RAINBOW | macd0 | 1332 | 1238 | 1474 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | PWL | flag | 144.75 | 126.0 | 173.0 | 266 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | PPLPHARMA | flag | 274.0 | 253.5 | 305.0 | 182 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | POONAWALLA | don55 | 542 | 503 | 601 | 92 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | POLYMED | don55 | 1834 | 1666 | 2086 | 27 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | NYKAA | don55 | 385.0 | 360.5 | 422.0 | 129 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | NESTLEIND | macd0 | 1318 | 1258 | 1408 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | NAVINFLUOR | don55 | 12100 | 11350 | 13225 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | MINDACORP | don55 | 829 | 762 | 930 | 60 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | MEDANTA | hi52v | 1596 | 1480 | 1770 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | MAXHEALTH | don55 | 1142 | 1060 | 1266 | 43 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | MARUTI | nr7 | 13575 | 13000 | 14450 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | MARICO | don55 | 972 | 924 | 1044 | 51 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | MAHABANK | qdrop10 | 94.0 | 84.5 | 108.3 | 526 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | M&M | nr7 | 3460 | 3280 | 3730 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | LUPIN | don55 | 2285 | 2140 | 2505 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | KPRMILL | nr7 | 1258 | 1172 | 1388 | 39 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | KFINTECH | macd0 | 1016 | 936 | 1136 | 49 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | JYOTICNC | flag | 1180 | 1072 | 1342 | 42 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | INDUSINDBK | don55 | 1016 | 946 | 1122 | 49 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | IGIL | flag | 460.5 | 415.5 | 528.0 | 108 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | IDFCFIRSTB | nr7 | 81.5 | 76.5 | 89.0 | 613 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | HONASA | hi52v | 572 | 522 | 647 | 87 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | GROWW | hi52v | 246.0 | 220.25 | 284.75 | 194 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | GRAPHITE | hi52v | 868 | 774 | 1009 | 53 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | GLENMARK | nr7 | 3245 | 3015 | 3590 | 15 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | GABRIEL | macd0 | 1520 | 1388 | 1718 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | FORCEMOT | flag | 25300 | 23000 | 28750 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | FACT | macd0 | 816 | 754 | 909 | 61 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | ETERNAL | flag | 410.0 | 383.5 | 450.0 | 121 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | DRREDDY | nr7 | 1386 | 1322 | 1482 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | DOMS | don55 | 2520 | 2320 | 2820 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | DIVISLAB | flag | 12650 | 11900 | 13775 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | CUPID | flag | 443.0 | 393.5 | 517.5 | 101 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | CRAFTSMAN | flag | 13350 | 12275 | 14975 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | COHANCE | flag | 565 | 509 | 649 | 88 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | COFORGE | don55 | 2330 | 2165 | 2580 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | CIPLA | hi52v | 1590 | 1510 | 1710 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | CEMPRO | macd0 | 1392 | 1256 | 1596 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | CARBORUNIV | nr7 | 1088 | 1016 | 1196 | 45 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | BSE | don55 | 4315 | 3875 | 4975 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | BOSCHLTD | hi52v | 59100 | 54700 | 65700 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | BLS | don55 | 290.0 | 257.0 | 339.5 | 151 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | BIOCON | don55 | 435.0 | 409.5 | 473.5 | 114 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | BANKBARODA | don55 | 303.0 | 282.0 | 334.5 | 165 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | BALKRISIND | macd0 | 2435 | 2270 | 2685 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | ATHERENERG | don55 | 2200 | 1950 | 2575 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | ASTERDM | hi52v | 880 | 812 | 982 | 56 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | ANANDRATHI | hi52v | 2540 | 2370 | 2795 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | AETHER | hi52v | 2015 | 1840 | 2280 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | AEGISVOPAK | nr7 | 312.5 | 288.0 | 349.5 | 160 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | ACE | hi52v | 1380 | 1276 | 1536 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | ZYDUSLIFE | hi52v | 1334 | 1192 | 1548 | 35 | no | open | 1 | +0.4% | +0.1% | 69 |
| 2026-12-17 | WOCKPHARMA | qdrop10 | 2250 | 2020 | 2595 | 21 | no | open | 1 | +5.4% | +5.1% | 2,410 |
| 2026-12-17 | WELSPUNLIV | rsnew | 292.5 | 265.5 | 333.0 | 170 | no | open | 1 | -0.5% | -0.8% | -396 |
| 2026-12-17 | VIJAYA | nr7 | 1566 | 1450 | 1740 | 31 | no | open | 1 | +0.5% | +0.2% | 102 |
| 2026-12-17 | UNIONBANK | nr7 | 199.0 | 179.25 | 228.75 | 251 | no | open | 1 | +3.8% | +3.5% | 1,758 |
| 2026-12-17 | TRIDENT | flag | 26.2 | 23.55 | 30.2 | 1886 | no | open | 1 | -0.7% | -1.0% | -482 |
| 2026-12-17 | TENNIND | nr7 | 493.0 | 438.5 | 575.0 | 91 | no | open | 1 | -0.9% | -1.1% | -508 |
| 2026-12-17 | SWANCORP | flag | 267.5 | 237.0 | 313.5 | 163 | no | open | 1 | +1.6% | +1.4% | 598 |
| 2026-12-17 | SONACOMS | flag | 1004 | 942 | 1098 | 49 | no | open | 1 | -2.0% | -2.2% | -1,093 |
| 2026-12-17 | SOLARINDS | flag | 19900 | 18700 | 21700 | 2 | no | open | 1 | +0.5% | +0.2% | 80 |
| 2026-12-17 | SANSERA | flag | 5250 | 4870 | 5820 | 9 | no | open | 1 | +0.3% | -0.0% | 4 |
| 2026-12-17 | SAILIFE | don55 | 2155 | 1935 | 2485 | 22 | no | open | 1 | -2.0% | -2.2% | -1,058 |
| 2026-12-17 | RUBICON | hi52v | 2160 | 1905 | 2545 | 19 | no | open | 1 | +1.4% | +1.2% | 486 |
| 2026-12-17 | RRKABEL | qdrop10 | 1610 | 1480 | 1806 | 31 | no | open | 1 | -0.0% | -0.3% | -146 |
| 2026-12-17 | POONAWALLA | don55 | 536 | 496 | 596 | 93 | no | open | 1 | +1.2% | +0.9% | 452 |
| 2026-12-17 | NAVINFLUOR | flag | 11950 | 11150 | 13150 | 4 | no | open | 1 | +1.2% | +0.9% | 440 |

Full ledger: `journal/recommendations.json` (1611 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-24 (out-of-sample from 2024-12-18, 497 stocks). 6 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 239 | +1.52% | +1.36% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 233 | +1.32% | +1.16% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1005 | +1.31% | +1.16% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 801 | +1.26% | +1.10% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2045 | +0.95% | +0.79% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 744 | +0.83% | +0.68% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 163 | +0.80% | +0.65% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2523 | +0.67% | +0.52% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1476 | +0.65% | +0.50% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3100 | +0.62% | +0.47% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1696 | +0.41% | +0.26% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2465 | +0.40% | +0.25% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1067 | +0.32% | +0.17% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1336 | +0.27% | +0.12% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6445 | +0.25% | +0.10% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1898 | +0.21% | +0.05% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2833 | +0.17% | +0.02% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 857 | +0.17% | +0.02% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3176 | +0.12% | -0.03% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 520 | +0.08% | -0.07% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9116 | +0.08% | -0.07% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 2972 | +0.06% | -0.10% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 113 | +0.04% | -0.11% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 863 | +0.03% | -0.12% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1413 | -0.03% | -0.18% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1470 | -0.04% | -0.19% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 47 | -0.11% | -0.26% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1066 | -0.11% | -0.26% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1390 | -0.16% | -0.31% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-18 to 2026-12-18), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1543 | -0.17% | 41% | -4.53 | no | -62742 |
| 12:30 | 1543 | -0.02% | 46% | -0.83 | no | 33078 |
| 15:00 | 1543 | -0.09% | 41% | -7.14 | no | -15253 |

## Rule changes

- 2026-12-18: now a warning: Stochastic(14,3) %K crosses above %D below 20; no longer a warning: Factor: bottom 10% by 12-1 month return (losers)
- 2026-12-17: no longer favoured: Factor: top 10% by closeness to the 52-week high; now a warning: Factor: bottom 10% by 12-1 month return (losers)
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

- **2026-12-18** (run 21 Dec 2026 09:21 IST): Nifty 50 closed at 25,728.5 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 57, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1611 (622 closed, 989 open).
- **2026-12-17** (run 17 Dec 2026 16:57 IST): Nifty 50 closed at 25,660.2 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 2 for weak markets. Trade plans printed: 42, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1547 (578 closed, 969 open).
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

Back-test 2015-11-24 to 2026-12-18 on 487 stocks; out of sample from 2023-12-19. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

| Rule | Verdict | In-sample vs avg stock /month (t) | Out-of-sample vs avg stock (t) | OOS net vs Nifty /month | OOS a year | Nifty a year | OOS worst fall | Turnover |
|---|---|---|---|---|---|---|---|---|
| Momentum 12-1: top 30 by 12-month return, skipping the last month | LEANING | +2.02% (5.08) | +1.21% (1.8) | +1.87% | +29.5% | +6.2% | -30% | 29% |
| Risk-adjusted momentum (NSE Momentum 30 style): 6- and 12-month return divided by volatility | LEANING | +1.67% (4.22) | +0.85% (1.27) | +1.49% | +24.6% | +6.2% | -26% | 36% |
| Residual momentum: 12-1 month return left after the Nifty's move, divided by its own noise | LEANING | +1.31% (3.67) | +0.91% (1.7) | +1.55% | +25.8% | +6.2% | -27% | 33% |
| Closest to the 52-week high | DROP | +0.39% (1.01) | +0.05% (0.1) | +0.55% | +12.3% | +6.2% | -21% | 76% |
| Low volatility: lowest 1-year volatility | DROP | -0.62% (-1.55) | -0.76% (-1.29) | -0.03% | +5.8% | +6.2% | -15% | 9% |
| Low beta: least sensitive to the Nifty over 1 year | DROP | +0.18% (0.43) | -0.36% (-0.84) | +0.34% | +10.8% | +6.2% | -16% | 18% |
| Momentum + low volatility blend (average of the two scores) | DROP | +0.35% (0.92) | -0.36% (-0.7) | +0.28% | +9.4% | +6.2% | -19% | 32% |
| Momentum when the Nifty is above its 200-day average, low volatility when it is below | LEANING | +1.38% (3.21) | +0.19% (0.3) | +0.83% | +16.8% | +6.2% | -14% | 33% |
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

