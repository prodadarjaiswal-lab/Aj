# Evidence Desk journal

Last updated by the daily run: **15 Dec 2026 16:58 IST**, market data as of the close of **2026-12-15**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,900.6 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 8 for rising markets, 1 for weak markets. Trade plans printed: 79, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1456 (428 closed, 1028 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.7% | 3.0 | +2.3% | 4030 | +0.9% (t 1.65) | GLENMARK, MINDACORP, PRIVISCL, RKFORGE, SANSERA, SUNPHARMA |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.4% | 2.68 | +1.9% | 2784 | +1.0% (t 1.94) | ATHERENERG, GLENMARK, PPLPHARMA, SAILIFE, SANSERA, UNOMINDA |
| Up 10%+ in 10 days | leaning | +0.9% | 2.92 | +1.3% | 3898 | +0.5% (t 2.23) | ASTERDM, LAURUSLABS, MINDACORP, RKFORGE |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.07 | +1.5% | 2960 | +0.6% (t 1.74) | RKFORGE |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.53 | +1.0% | 8042 | +0.6% (t 2.73) | ASTERDM, AVANTIFEED, BIOCON, CESC, CHOICEIN, COROMANDEL, CUPID, ELGIEQUIP, ENDURANCE, JUBLFOOD, LALPATHLAB, MINDACORP +10 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.6% | -2.36 | -0.3% | 2466 | -0.4% (t -0.71) | ADANIENT, AIIL, BERGEPAINT, CHENNPETRO, GMDCLTD, GMRAIRPORT, MRPL, SJVN, SUNTV, TIINDIA, UNIONBANK |
| Factor: bottom 10% by last month's return (short-term reversal) | avoid | -1.5% | -1.81 | -0.7% | 525 | -0.1% (t -0.26) | ADANIGREEN, AFCONS, ANANTRAJ, APLAPOLLO, BSOFT, CAPLIPOINT, CHENNPETRO, CLEAN, CUB, EMMVEE, FIVESTAR, GMDCLTD +37 |
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.2% | -1.54 | -0.4% | 525 | -0.6% (t -0.88) | AAVAS, ABREL, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BDL, BLS, COCHINSHIP, DALBHARAT +37 |
| Close crosses below the 200-day average | avoid | -1.1% | -2.49 | -0.1% | 1709 | -0.3% (t -1.05) | CANBK, FORTIS, IREDA, JKTYRE, KPIL, RAINBOW, TATACHEM, TDPOWERSYS |
| Close above a rising 200-day average, first day | avoid | -1.0% | -1.88 | -0.1% | 1214 | -0.1% (t -0.25) | ABBOTINDIA, BHARATFORG, GODREJIND, KARURVYSYA |
| Close crosses above the 200-day average | avoid | -0.8% | -1.59 | +0.0% | 1801 | -0.5% (t -1.66) | BHARATFORG, DEEPAKNTR, GODREJIND, KARURVYSYA, SBILIFE |
| OBV crosses above its 20-day EMA | avoid | -0.5% | -2.06 | +0.4% | 6561 | -0.2% (t -1.65) | ASHOKLEY, CESC, CHOLAHLDNG, COLPAL, CREDITACC, EMAMILTD, GICRE, HDBFS, HEROMOTOCO, INDIANB, JSWENERGY, JUBLFOOD +11 |
| Bullish engulfing candle after a down day | avoid | -0.3% | -1.52 | +0.5% | 4458 | -0.0% (t -0.05) | ABB, ATHERENERG, DEVYANI, EICHERMOT, GODREJIND, LINDEINDIA, POLYCAB |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-15: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 474 Nifty 500 stocks, Dhan daily data 2015-11-18 to 2026-12-15. In-sample: before 2023-12-16. Out-of-sample: 2023-12-16 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.68% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 5.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by closeness to the 52-week high | 3165 | +0.6% (t 1.35) | 1605 | +0.9% (t 2.14) | +1.2% | 0.533 | 0.016177 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10884 | +0.6% (t 2.14) | 6522 | +0.7% (t 1.9) | +1.1% | 0.517 | 0.028717 | **near** |
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3081 | +2.0% (t 5.25) | 1533 | +0.9% (t 1.85) | +1.3% | 0.5 | 0.032157 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3751 | -0.0% (t -0.02) | 1820 | +1.5% (t 1.68) | +2.5% | 0.552 | 0.046479 | **drop** |
| Narrowest range in 7 days | 82214 | +0.0% (t 1.14) | 40956 | +0.1% (t 1.68) | +0.6% | 0.474 | 0.046479 | **near** |
| MACD crosses below its signal line | 24429 | +0.1% (t 0.64) | 13172 | +0.2% (t 1.65) | +0.8% | 0.474 | 0.049471 | **near** |
| Gap up 3%+ that holds into the close | 3129 | +0.1% (t 0.14) | 1596 | +0.7% (t 1.63) | +1.6% | 0.6 | 0.051551 | **drop** |
| Down 10%+ in 5 days | 7319 | +0.4% (t 1.01) | 3325 | +0.6% (t 1.53) | +1.8% | 0.536 | 0.063008 | **drop** |
| New 52-week closing high | 15698 | -0.0% (t -0.1) | 7799 | +0.5% (t 1.37) | +0.9% | 0.518 | 0.085343 | **drop** |
| Within 3% of the 52-week high, first day | 14571 | +0.2% (t 0.72) | 7516 | +0.4% (t 1.11) | +0.8% | 0.524 | 0.1335 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3081 | +1.5% (t 4.02) | 1533 | +0.6% (t 1.09) | +1.0% | 0.478 | 0.137857 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14418 | -0.2% (t -1.27) | 6794 | +0.2% (t 1.02) | +0.6% | 0.485 | 0.153864 | **drop** |
| New 52-week closing high on 1.5x average volume | 14971 | +0.3% (t 1.06) | 6457 | +0.5% (t 0.95) | +0.9% | 0.528 | 0.171056 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3706 | +0.4% (t 0.61) | 1738 | +0.7% (t 0.92) | +1.2% | 0.534 | 0.178786 | **drop** |
| Up day on 2x the 50-day average volume | 41468 | +0.2% (t 1.14) | 18298 | +0.1% (t 0.92) | +0.6% | 0.471 | 0.178786 | **drop** |
| Close above the prior 100-day high | 12461 | +0.1% (t 0.3) | 6058 | +0.3% (t 0.83) | +0.6% | 0.506 | 0.203269 | **drop** |
| Down day on 3x the 50-day average volume | 8019 | -0.0% (t -0.14) | 3718 | +0.2% (t 0.81) | +0.8% | 0.474 | 0.20897 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61564 | +0.3% (t 2.27) | 31470 | +0.1% (t 0.74) | +0.5% | 0.474 | 0.22965 | **drop** |
| Factor: highest 10% 60-day volatility | 3082 | +0.9% (t 1.9) | 1533 | +0.5% (t 0.71) | +0.8% | 0.466 | 0.238852 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8571 | +0.3% (t 1.22) | 3559 | +0.1% (t 0.6) | +0.5% | 0.477 | 0.274253 | **drop** |
| Up 10%+ in 10 days | 17209 | +0.1% (t 0.4) | 8208 | +0.1% (t 0.59) | +0.5% | 0.49 | 0.277595 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5089 | -0.1% (t -0.42) | 2296 | +0.2% (t 0.55) | +0.5% | 0.486 | 0.29116 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13675 | +0.2% (t 0.82) | 6449 | +0.2% (t 0.55) | +0.4% | 0.488 | 0.29116 | **drop** |
| Close above the prior 55-day high | 15816 | -0.1% (t -0.25) | 7619 | +0.1% (t 0.46) | +0.4% | 0.501 | 0.322758 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6838 | +0.1% (t 0.31) | 3195 | +0.1% (t 0.44) | +0.3% | 0.467 | 0.329969 | **drop** |
| New 52-week closing low | 5979 | -0.3% (t -0.47) | 3005 | +0.2% (t 0.4) | +1.2% | 0.515 | 0.344578 | **drop** |
| Three down closes in a row above the 200-day average | 21630 | +0.5% (t 3.11) | 10897 | +0.1% (t 0.38) | +0.6% | 0.473 | 0.351973 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 9037 | +0.4% (t 1.88) | 3838 | +0.0% (t 0.14) | +0.4% | 0.46 | 0.44433 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24562 | +0.1% (t 1.64) | 13292 | +0.0% (t 0.03) | +0.7% | 0.478 | 0.488034 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 16024 | -0.0% (t -0.26) | 7397 | +0.0% (t 0.02) | +0.2% | 0.485 | 0.492022 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1768 | -0.4% (t -0.81) | 850 | -0.0% (t -0.02) | +0.5% | 0.498 | 0.507978 | **drop** |
| CCI(20) crosses above +100 | 32412 | +0.1% (t 0.99) | 15545 | -0.0% (t -0.06) | +0.4% | 0.48 | 0.523922 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22650 | +0.0% (t 0.09) | 10140 | -0.0% (t -0.09) | +0.3% | 0.484 | 0.535856 | **drop** |
| Close above the prior 20-day high | 25038 | -0.2% (t -1.14) | 12215 | -0.0% (t -0.09) | +0.3% | 0.486 | 0.535856 | **drop** |
| RSI(14) crosses back above 30 | 7083 | -0.3% (t -1.06) | 4273 | -0.1% (t -0.13) | +0.9% | 0.467 | 0.551717 | **drop** |
| RSI(14) falls back below 70 | 13493 | +0.1% (t 0.65) | 5573 | -0.1% (t -0.3) | +0.2% | 0.493 | 0.617911 | **drop** |
| Narrowest range in 4 days and an inside bar | 67617 | +0.1% (t 1.44) | 28978 | -0.0% (t -0.35) | +0.5% | 0.465 | 0.636831 | **drop** |
| Money Flow Index(14) under 20 | 6169 | -0.2% (t -1.03) | 3264 | -0.1% (t -0.38) | +0.6% | 0.479 | 0.648027 | **drop** |
| RSI(2) under 5 | 23032 | +0.2% (t 1.45) | 12497 | -0.1% (t -0.39) | +0.7% | 0.468 | 0.651732 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19898 | +0.4% (t 2.66) | 10472 | -0.1% (t -0.5) | +0.5% | 0.472 | 0.691462 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19553 | -0.1% (t -0.68) | 11038 | -0.1% (t -0.51) | +0.9% | 0.466 | 0.694974 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19314 | -0.1% (t -0.62) | 10173 | -0.1% (t -0.51) | +0.0% | 0.482 | 0.694974 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4644 | -0.2% (t -0.78) | 2317 | -0.2% (t -0.58) | +0.5% | 0.455 | 0.719043 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3081 | +0.5% (t 1.41) | 1533 | -0.3% (t -0.65) | +0.1% | 0.459 | 0.742154 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18831 | +0.0% (t 0.34) | 11124 | -0.1% (t -0.67) | +0.4% | 0.482 | 0.748571 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13608 | +0.1% (t 0.31) | 5483 | -0.2% (t -0.68) | +0.0% | 0.494 | 0.751748 | **drop** |
| 20-day rate of change turns positive | 30718 | +0.1% (t 1.72) | 16101 | -0.1% (t -0.74) | +0.6% | 0.473 | 0.77035 | **drop** |
| TRIX(15) turns positive | 7521 | +0.0% (t 0.06) | 3692 | -0.2% (t -0.75) | +0.0% | 0.465 | 0.773373 | **drop** |
| MACD crosses above zero | 10490 | +0.0% (t 0.04) | 5488 | -0.2% (t -0.77) | +0.3% | 0.464 | 0.77935 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1694 | -0.5% (t -1.51) | 1056 | -0.3% (t -0.78) | +0.4% | 0.446 | 0.782305 | **drop** |
| Factor: lowest 10% 60-day volatility | 3082 | -0.8% (t -2.11) | 1533 | -0.4% (t -0.81) | +0.0% | 0.471 | 0.79103 | **drop** |
| Williams %R(14) crosses back above -80 | 38741 | -0.0% (t -0.24) | 22107 | -0.1% (t -0.92) | +0.8% | 0.474 | 0.821214 | **drop** |
| Close crosses above the 20-day average | 36257 | +0.0% (t 0.11) | 19147 | -0.1% (t -1.0) | +0.6% | 0.476 | 0.841345 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5888 | -0.5% (t -2.43) | 2922 | -0.3% (t -1.06) | -0.0% | 0.472 | 0.855428 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15706 | -0.1% (t -0.63) | 9335 | -0.3% (t -1.1) | +0.8% | 0.482 | 0.864334 | **drop** |
| MACD crosses above its signal line below zero | 13597 | +0.0% (t 0.05) | 7983 | -0.3% (t -1.11) | +0.5% | 0.459 | 0.8665 | **drop** |
| Money Flow Index(14) crosses above 80 | 15516 | -0.1% (t -0.55) | 7110 | -0.3% (t -1.15) | +0.0% | 0.469 | 0.874928 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15648 | +0.0% (t 0.29) | 7912 | -0.1% (t -1.23) | +0.3% | 0.462 | 0.890651 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13549 | -0.0% (t -0.33) | 7194 | -0.2% (t -1.3) | +0.3% | 0.465 | 0.9032 | **drop** |
| OBV at a 50-day high while price is not | 22009 | +0.1% (t 0.51) | 10924 | -0.2% (t -1.34) | +0.3% | 0.457 | 0.909877 | **drop** |
| Gap down 3%+ | 8149 | -0.4% (t -0.98) | 2925 | -0.6% (t -1.44) | +0.1% | 0.51 | 0.925066 | **drop** |
| Bullish engulfing candle after a down day | 22301 | -0.0% (t -0.54) | 12491 | -0.2% (t -1.48) | +0.4% | 0.464 | 0.930563 | **drop** |
| Close crosses below the 200-day average | 9506 | -0.3% (t -1.79) | 5445 | -0.4% (t -1.5) | +0.3% | 0.442 | 0.933193 | **drop** |
| Close back inside the lower Bollinger band | 15708 | -0.1% (t -0.34) | 9341 | -0.4% (t -1.54) | +0.7% | 0.47 | 0.93822 | **drop** |
| Close above the Ichimoku cloud, first day | 16093 | -0.2% (t -1.53) | 8212 | -0.2% (t -1.6) | +0.3% | 0.466 | 0.945201 | **drop** |
| Hammer after a 5-day decline | 9421 | -0.1% (t -0.46) | 6047 | -0.2% (t -1.62) | +0.8% | 0.482 | 0.947384 | **drop** |
| Close crosses above the 50-day average | 21319 | -0.2% (t -1.85) | 11501 | -0.2% (t -1.72) | +0.4% | 0.464 | 0.957284 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3081 | -0.4% (t -0.76) | 1533 | -0.7% (t -1.81) | -0.3% | 0.44 | 0.964852 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17095 | -0.0% (t -0.21) | 8328 | -0.4% (t -1.82) | +0.2% | 0.463 | 0.96562 | **drop** |
| CCI(20) crosses back above -100 | 26869 | -0.1% (t -0.94) | 16130 | -0.3% (t -1.9) | +0.5% | 0.471 | 0.971283 | **drop** |
| OBV crosses above its 20-day EMA | 35815 | -0.2% (t -3.14) | 18569 | -0.2% (t -2.01) | +0.4% | 0.469 | 0.977784 | **drop** |
| Close crosses above the 200-day average | 9660 | -0.5% (t -3.26) | 5244 | -0.6% (t -2.09) | +0.1% | 0.458 | 0.981691 | **drop** |
| Close above a rising 200-day average, first day | 6397 | -0.1% (t -0.31) | 3542 | -0.6% (t -2.11) | +0.1% | 0.459 | 0.982571 | **drop** |
| Parabolic SAR flips below price | 26813 | -0.0% (t -0.72) | 14508 | -0.2% (t -2.21) | +0.4% | 0.471 | 0.986447 | **drop** |
| RSI(14) crosses above 50 | 34177 | -0.1% (t -0.91) | 18048 | -0.2% (t -2.72) | +0.5% | 0.468 | 0.996736 | **drop** |
| Relative strength line crosses above its 50-day average | 23810 | -0.3% (t -2.57) | 11660 | -0.3% (t -2.81) | +0.2% | 0.464 | 0.997523 | **drop** |
| Supertrend(10, 3) turns up | 7638 | -0.5% (t -2.25) | 4317 | -0.6% (t -2.92) | -0.2% | 0.451 | 0.99825 | **drop** |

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

- near: Factor: top 10% by closeness to the 52-week high: ANGELONE, ANURAS, APOLLOHOSP, ASAHIINDIA, ATHERENERG, AUROPHARMA, AXISBANK, BOSCHLTD, CIPLA, COFORGE, DIVISLAB, DLF, EICHERMOT, ENDURANCE, ETERNAL, FORCEMOT, GLENMARK, HAL, ICICIBANK, INDHOTEL, INDIGO, INOXINDIA, ITCHOTELS, KALYANKJIL, KPRMILL, LALPATHLAB, LAURUSLABS, MANKIND, MARICO, MEDANTA and 19 more
- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, AZAD, BBOX, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DATAPATTNS, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GABRIEL, GLAND, GVT&D, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, KIRLOSENG and 19 more
- near: Narrowest range in 7 days: ABB, ABCAPITAL, ABSLAMC, ADANIENSOL, ADANIGREEN, AEGISVOPAK, ASTRAL, AUROPHARMA, BANKINDIA, BERGEPAINT, BOSCHLTD, CANBK, CAPLIPOINT, CARTRADE, CGPOWER, CHOICEIN, COFORGE, DABUR, DATAPATTNS, DEEPAKNTR, DIVISLAB, DOMS, ENRIN, ETERNAL, FSL, GRASIM, GVT&D, HINDUNILVR, HONASA, IDBI and 28 more
- near: MACD crosses below its signal line: AADHARHFC, AARTIIND, CLEAN, DIVISLAB, ESCORTS, FINCABLES, GAIL, GRAVITA, HONAUT, IKS, INFY, IOB, JUBLINGREA, MANAPPURAM, MCX, PETRONET, PREMIERENE, STLTECH, TATACHEM, TATAINVEST, TDPOWERSYS, TEJASNET, VIJAYA, WIPRO, ZENTEC
- near: Relative strength line vs Nifty at a 1-year high: ATHERENERG, GLENMARK, PPLPHARMA, SAILIFE, SANSERA, UNOMINDA

## Every recommendation and what happened

The desk printed **1456 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 428 (target 137, stop 193, time exit 98); open: 1028.
- All plans, including open ones marked to the last close: average +0.1%, -0.6% vs the Nifty, 0.43 beat the Nifty, Rs -185,353 if every plan had been taken.
- Closed plans only: average +0.5%, Rs -34,277.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 566 | 242 | 79 / 85 / 78 | +0.6% | -0.6% | -23,710 |
| don55 | 266 | 57 | 15 / 38 / 4 | -0.1% | -0.4% | -31,972 |
| nr7 | 263 | 58 | 26 / 27 / 5 | +0.7% | +0.4% | 12,997 |
| hi52v | 137 | 22 | 2 / 17 / 3 | -0.8% | -0.9% | -70,170 |
| qdrop10 | 92 | 19 | 6 / 12 / 1 | -2.0% | -2.5% | -61,025 |
| volbreak | 49 | 20 | 4 / 9 / 7 | -0.6% | -1.1% | 1,379 |
| macd0 | 33 | 3 | 1 / 2 / 0 | -0.4% | -0.0% | -6,388 |
| downtrend | 24 | 6 | 4 / 2 / 0 | +1.6% | -0.6% | 2,293 |
| qdrop | 24 | 1 | 0 / 1 / 0 | -1.3% | -2.0% | -9,550 |
| rsnew | 2 | 0 | 0 / 0 / 0 | +1.1% | +0.8% | 792 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 115 | -1.9% | 0.322 |
| rising | 774 | -0.1% | 0.43 |
| score0 | 266 | -1.6% | 0.346 |
| score2 | 398 | -1.4% | 0.405 |
| score4 | 266 | -0.1% | 0.466 |
| score6 | 141 | +0.8% | 0.496 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 | WOCKPHARMA | flag | 2340 | 2125 | 2665 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | URBANCO | flag | 193.75 | 175.0 | 222.0 | 258 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | TITAN | nr7 | 4785 | 4530 | 5170 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | TDPOWERSYS | qdrop10 | 617 | 548 | 721 | 72 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | SYRMA | flag | 1608 | 1448 | 1848 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | SYNGENE | nr7 | 453.5 | 422.5 | 500.0 | 110 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | SUNPHARMA | hi52v | 2045 | 1935 | 2210 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | STLTECH | qdrop10 | 530 | 456 | 641 | 67 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | STARHEALTH | flag | 614 | 580 | 665 | 81 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | SONACOMS | flag | 999 | 941 | 1086 | 50 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | SOLARINDS | flag | 20100 | 18825 | 22025 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | SIEMENS | macd0 | 3700 | 3480 | 4030 | 13 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | SHRIPISTON | volbreak | 4740 | 4030 | 5805 | 7 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | SBIN | nr7 | 1120 | 1066 | 1202 | 44 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | SANSERA | hi52v | 5410 | 5040 | 5970 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | SAILIFE | flag | 2075 | 1910 | 2325 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | RUBICON | don55 | 2050 | 1805 | 2420 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | RRKABEL | qdrop10 | 1600 | 1458 | 1814 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | RKFORGE | hi52v | 914 | 845 | 1018 | 54 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | PRIVISCL | hi52v | 3955 | 3695 | 4345 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | PPLPHARMA | don55 | 273.0 | 252.5 | 304.0 | 183 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | POWERINDIA | nr7 | 30750 | 27700 | 35350 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | PNB | nr7 | 145.25 | 134.0 | 162.25 | 344 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | NYKAA | nr7 | 377.0 | 351.0 | 416.0 | 132 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | NETWEB | flag | 4410 | 4020 | 4995 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | NAVINFLUOR | flag | 11775 | 11025 | 12900 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | MPHASIS | macd0 | 2525 | 2340 | 2805 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | MOTHERSON | macd0 | 169.0 | 156.0 | 188.5 | 295 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | MINDACORP | hi52v | 798 | 732 | 897 | 62 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | MEDANTA | macd0 | 1522 | 1418 | 1678 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | MANKIND | don55 | 2820 | 2650 | 3075 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | MAHABANK | nr7 | 104.25 | 95.5 | 117.5 | 479 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | LTFOODS | macd0 | 431.5 | 397.0 | 483.5 | 115 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | LT | don55 | 4260 | 4060 | 4560 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | LICI | macd0 | 416.0 | 395.5 | 447.0 | 120 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | LAURUSLABS | flag | 2825 | 2640 | 3105 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | KIRLOSENG | qdrop10 | 1552 | 1396 | 1786 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | JYOTICNC | flag | 1164 | 1058 | 1324 | 42 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | JWL | flag | 199.0 | 170.5 | 241.75 | 175 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | INOXINDIA | flag | 2390 | 2200 | 2675 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | INDIANB | nr7 | 919 | 855 | 1015 | 54 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | IGIL | nr7 | 467.5 | 423.0 | 534.5 | 106 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | IEX | nr7 | 109.5 | 102.0 | 120.75 | 456 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | HSCL | flag | 589 | 534 | 672 | 84 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | HINDUNILVR | flag | 2180 | 2085 | 2325 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | HEGAM | qdrop10 | 336.5 | 283.0 | 417.0 | 93 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | HDFCLIFE | macd0 | 609 | 577 | 657 | 82 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | GROWW | nr7 | 234.25 | 209.0 | 272.25 | 198 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | GRASIM | nr7 | 3145 | 3005 | 3355 | 15 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | GRANULES | volbreak | 865 | 806 | 954 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | GODREJIND | macd0 | 1098 | 994 | 1254 | 45 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | GLENMARK | hi52v | 3085 | 2860 | 3425 | 16 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | GESHIP | qdrop10 | 1552 | 1370 | 1826 | 27 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | FLUOROCHEM | flag | 5570 | 5200 | 6130 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | FACT | macd0 | 804 | 746 | 891 | 62 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | ETERNAL | nr7 | 408.5 | 381.5 | 449.0 | 122 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | ENRIN | nr7 | 3410 | 3130 | 3830 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | EICHERMOT | don55 | 8460 | 8060 | 9060 | 5 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | DIVISLAB | nr7 | 12925 | 12200 | 14025 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | DEEPAKNTR | nr7 | 1620 | 1526 | 1762 | 30 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | DATAPATTNS | flag | 4645 | 4195 | 5320 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | CYIENT | flag | 1410 | 1272 | 1618 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | COROMANDEL | don55 | 2110 | 1955 | 2345 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | BOSCHLTD | flag | 58000 | 53700 | 64500 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | BIOCON | don55 | 421.0 | 395.0 | 460.0 | 118 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | BHARATFORG | flag | 1976 | 1846 | 2172 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | BDL | flag | 1142 | 1058 | 1268 | 43 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | BANKINDIA | flag | 174.5 | 160.0 | 196.25 | 286 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | BAJAJFINSV | macd0 | 1900 | 1806 | 2042 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | AZAD | flag | 2710 | 2505 | 3020 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | AVANTIFEED | don55 | 843 | 738 | 1001 | 47 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | AUROPHARMA | nr7 | 1918 | 1806 | 2086 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | ASTERDM | don55 | 856 | 782 | 967 | 58 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | APOLLOHOSP | don55 | 9580 | 9150 | 10230 | 5 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | AETHER | flag | 1890 | 1770 | 2070 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | AEGISVOPAK | nr7 | 313.5 | 288.0 | 352.0 | 159 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | ACUTAAS | flag | 4190 | 3865 | 4680 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | ABDL | qdrop10 | 798 | 729 | 902 | 62 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-15 | ABB | nr7 | 7430 | 6950 | 8150 | 6 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-14 | WOCKPHARMA | flag | 2310 | 2085 | 2650 | 21 | no | open | 1 | +1.3% | +1.4% | 492 |

Full ledger: `journal/recommendations.json` (1456 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-18 (out-of-sample from 2024-12-15, 497 stocks). 8 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 237 | +1.51% | +1.44% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 239 | +1.36% | +1.30% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1005 | +1.35% | +1.28% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 803 | +1.24% | +1.17% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2001 | +0.97% | +0.91% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 737 | +0.86% | +0.79% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 161 | +0.83% | +0.76% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2513 | +0.69% | +0.62% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1477 | +0.66% | +0.60% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3091 | +0.63% | +0.56% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | yes | no | 2461 | +0.42% | +0.35% | 0.434 | no |
| MACD crosses above its signal line while above zero | yes | no | 1699 | +0.40% | +0.33% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1048 | +0.34% | +0.28% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 45 | +0.30% | +0.23% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1330 | +0.29% | +0.22% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6394 | +0.26% | +0.19% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1911 | +0.20% | +0.13% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 853 | +0.18% | +0.11% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2833 | +0.17% | +0.10% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3168 | +0.14% | +0.07% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 114 | +0.12% | +0.06% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 517 | +0.09% | +0.03% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 2968 | +0.06% | -0.00% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9108 | +0.05% | -0.02% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 867 | +0.03% | -0.04% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1473 | -0.01% | -0.08% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1413 | -0.02% | -0.09% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1066 | -0.09% | -0.16% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1388 | -0.15% | -0.22% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-12 to 2026-12-14), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1672 | -0.23% | 39% | -6.55 | no | -87856 |
| 12:30 | 1672 | -0.07% | 42% | -3.1 | no | 32662 |
| 15:00 | 1672 | -0.10% | 42% | -8.79 | no | -19538 |

## Rule changes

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

Back-test 2015-11-18 to 2026-12-15 on 487 stocks; out of sample from 2023-12-16. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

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

