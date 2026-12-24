# Evidence Desk journal

Last updated by the daily run: **24 Dec 2026 16:56 IST**, market data as of the close of **2026-12-24**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,280.4 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 38, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1786 (947 closed, 839 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.5% | 2.72 | +2.1% | 3968 | +0.9% (t 1.65) | AETHER, BELRISE, COHANCE, ENGINERSIN |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.4% | 2.72 | +2.0% | 2750 | +1.0% (t 1.93) | AETHER, DIVISLAB, KALYANKJIL, MINDACORP, NAVINFLUOR, PETRONET, PHOENIXLTD, STARHEALTH |
| Up 10%+ in 10 days | leaning | +0.8% | 2.54 | +1.3% | 3915 | +0.5% (t 2.22) | ASTERDM, GLENMARK, JUBLINGREA, PFOCUS |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.7% | 1.83 | +1.5% | 2928 | +0.7% (t 1.79) | ANTHEM, ETERNAL, MSUMI |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.5% | -2.13 | -0.2% | 2462 | -0.3% (t -0.67) | ADANIENSOL, ARE&M, ATGL, ATUL, CHOLAHLDNG, COALINDIA, DEVYANI, EIDPARRY, FINCABLES, IDBI, INDIAMART, IOB +6 |
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.1% | -1.52 | -0.9% | 575 | -0.7% (t -1.09) | AAVAS, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BLS, BSOFT, COCHINSHIP, ECLERX, EIDPARRY +37 |
| Close above a rising 200-day average, first day | avoid | -1.1% | -2.05 | -0.1% | 1236 | -0.1% (t -0.33) | LICHSGFIN, LT, STLTECH |
| Close crosses below the 200-day average | avoid | -0.9% | -2.25 | +0.1% | 1746 | -0.4% (t -1.12) | ABREL, CARTRADE, CGCL, DEEPAKFERT, DIXON, ECLERX, EMAMILTD, GODREJPROP, HEROMOTOCO, LEMONTREE, MPHASIS, NETWEB +6 |
| Close crosses above the 200-day average | avoid | -0.7% | -1.71 | +0.2% | 1844 | -0.5% (t -1.81) | JUBLINGREA, LICHSGFIN, STLTECH |
| 20-day EMA crosses above the 50-day EMA | avoid | -0.7% | -1.58 | -0.2% | 1239 | -0.3% (t -0.97) | SJVN |
| Stochastic(14,3) %K crosses above %D below 20 | avoid | -0.7% | -1.52 | +0.6% | 2965 | -0.3% (t -1.27) | ADANIGREEN, BSOFT, CENTRALBK, CIEINDIA, CLEAN, GLAXO, HBLENGINE, HINDCOPPER, ICICILIFE, NAVA, NMDC, PAGEIND +13 |
| OBV crosses above its 20-day EMA | avoid | -0.4% | -1.82 | +0.6% | 6615 | -0.2% (t -1.77) | CLEAN, GRAVITA, HOMEFIRST, IRFC, LICHSGFIN, MUTHOOTFIN, PFOCUS, TATACOMM, TIMKEN, TITAGARH, WHIRLPOOL |
| Relative strength line crosses above its 50-day average | avoid | -0.3% | -1.5 | +0.6% | 4429 | -0.2% (t -1.3) | CEATLTD, CIEINDIA, FIRSTCRY, GLAXO, GMDCLTD, GODREJIND, JAINREC, JUBLINGREA, LICHSGFIN, MGL, POWERGRID, POWERINDIA +4 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-24: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 475 Nifty 500 stocks, Dhan daily data 2015-11-27 to 2026-12-24. In-sample: before 2023-12-25. Out-of-sample: 2023-12-25 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.58% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 1.** Relative strength line crosses above its 50-day average

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 5.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Gap up 3%+ that holds into the close | 3126 | +0.1% (t 0.26) | 1598 | +0.9% (t 2.07) | +1.8% | 0.6 | 0.019226 | **near** |
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3085 | +1.9% (t 4.66) | 1537 | +1.0% (t 2.04) | +1.4% | 0.501 | 0.020675 | **near** |
| MACD crosses below its signal line | 24570 | +0.1% (t 0.79) | 13167 | +0.2% (t 1.95) | +0.9% | 0.471 | 0.025588 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10900 | +0.6% (t 2.09) | 6488 | +0.7% (t 1.92) | +1.1% | 0.516 | 0.027429 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3745 | -0.0% (t -0.01) | 1843 | +1.5% (t 1.71) | +2.5% | 0.552 | 0.043633 | **drop** |
| Narrowest range in 7 days | 82102 | +0.0% (t 1.16) | 41142 | +0.1% (t 1.66) | +0.6% | 0.473 | 0.048457 | **near** |
| Factor: highest 10% 60-day volatility | 3086 | +0.8% (t 1.81) | 1537 | +0.7% (t 1.34) | +1.2% | 0.47 | 0.090123 | **drop** |
| New 52-week closing high | 15793 | -0.0% (t -0.12) | 7740 | +0.5% (t 1.29) | +0.9% | 0.516 | 0.098525 | **drop** |
| Down 10%+ in 5 days | 7330 | +0.4% (t 1.12) | 3331 | +0.5% (t 1.05) | +1.6% | 0.533 | 0.146859 | **drop** |
| Within 3% of the 52-week high, first day | 14686 | +0.2% (t 0.67) | 7456 | +0.4% (t 1.04) | +0.8% | 0.522 | 0.14917 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61724 | +0.3% (t 2.34) | 31376 | +0.2% (t 1.04) | +0.6% | 0.472 | 0.14917 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3731 | +0.4% (t 0.56) | 1708 | +0.7% (t 0.99) | +1.3% | 0.532 | 0.161087 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3208 | +0.4% (t 1.12) | 1561 | +0.4% (t 0.98) | +0.8% | 0.503 | 0.163543 | **drop** |
| Three down closes in a row above the 200-day average | 21689 | +0.5% (t 2.91) | 10859 | +0.2% (t 0.95) | +0.7% | 0.473 | 0.171056 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3085 | +1.7% (t 4.52) | 1537 | +0.5% (t 0.92) | +0.9% | 0.489 | 0.178786 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8586 | +0.3% (t 1.1) | 3588 | +0.2% (t 0.87) | +0.6% | 0.478 | 0.19215 | **drop** |
| New 52-week closing high on 1.5x average volume | 15056 | +0.3% (t 1.16) | 6395 | +0.4% (t 0.8) | +0.8% | 0.525 | 0.211855 | **drop** |
| Down day on 3x the 50-day average volume | 8024 | -0.0% (t -0.06) | 3730 | +0.2% (t 0.69) | +0.8% | 0.472 | 0.245097 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 304 | -1.3% (t -0.76) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Close above the prior 100-day high | 12514 | +0.1% (t 0.38) | 6049 | +0.2% (t 0.63) | +0.6% | 0.502 | 0.264347 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5102 | -0.0% (t -0.18) | 2322 | +0.2% (t 0.6) | +0.5% | 0.487 | 0.274253 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14405 | -0.2% (t -1.17) | 6762 | +0.1% (t 0.59) | +0.6% | 0.483 | 0.277595 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13744 | +0.3% (t 1.48) | 6563 | +0.2% (t 0.58) | +0.5% | 0.485 | 0.280957 | **drop** |
| Up day on 2x the 50-day average volume | 41554 | +0.2% (t 1.15) | 18321 | +0.1% (t 0.53) | +0.6% | 0.469 | 0.298056 | **drop** |
| Up 10%+ in 10 days | 17154 | +0.1% (t 0.54) | 8225 | +0.1% (t 0.46) | +0.5% | 0.489 | 0.322758 | **drop** |
| New 52-week closing low | 5973 | -0.2% (t -0.39) | 3030 | +0.2% (t 0.26) | +1.1% | 0.512 | 0.397432 | **drop** |
| Close above the prior 55-day high | 15879 | -0.0% (t -0.18) | 7630 | +0.1% (t 0.2) | +0.4% | 0.497 | 0.42074 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24436 | +0.1% (t 1.56) | 13274 | +0.0% (t 0.14) | +0.7% | 0.477 | 0.44433 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3085 | +0.7% (t 1.92) | 1537 | +0.0% (t 0.07) | +0.5% | 0.476 | 0.472097 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 9065 | +0.3% (t 1.8) | 3820 | -0.0% (t -0.01) | +0.4% | 0.458 | 0.503989 | **drop** |
| CCI(20) crosses above +100 | 32483 | +0.1% (t 0.85) | 15572 | -0.0% (t -0.02) | +0.5% | 0.478 | 0.507978 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1770 | -0.4% (t -0.9) | 852 | -0.0% (t -0.03) | +0.5% | 0.496 | 0.511966 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6846 | -0.1% (t -0.41) | 3196 | -0.0% (t -0.09) | +0.2% | 0.465 | 0.535856 | **drop** |
| RSI(14) crosses back above 30 | 7066 | -0.3% (t -1.06) | 4276 | -0.1% (t -0.12) | +0.8% | 0.466 | 0.547758 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 16091 | -0.0% (t -0.11) | 7426 | -0.0% (t -0.12) | +0.2% | 0.482 | 0.547758 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22705 | +0.0% (t 0.11) | 10130 | -0.0% (t -0.19) | +0.3% | 0.481 | 0.575345 | **drop** |
| Narrowest range in 4 days and an inside bar | 67563 | +0.1% (t 1.46) | 29105 | -0.0% (t -0.25) | +0.5% | 0.464 | 0.598706 | **drop** |
| Close above the prior 20-day high | 25106 | -0.2% (t -1.11) | 12289 | -0.1% (t -0.28) | +0.3% | 0.483 | 0.610261 | **drop** |
| RSI(14) falls back below 70 | 13643 | +0.2% (t 0.69) | 5497 | -0.1% (t -0.33) | +0.2% | 0.484 | 0.6293 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18866 | +0.0% (t 0.14) | 11160 | -0.1% (t -0.46) | +0.5% | 0.481 | 0.677242 | **drop** |
| Money Flow Index(14) under 20 | 6164 | -0.2% (t -1.03) | 3276 | -0.2% (t -0.51) | +0.6% | 0.477 | 0.694974 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4637 | -0.2% (t -0.78) | 2312 | -0.2% (t -0.65) | +0.5% | 0.453 | 0.742154 | **drop** |
| MACD crosses above zero | 10447 | -0.0% (t -0.03) | 5528 | -0.1% (t -0.69) | +0.3% | 0.463 | 0.754903 | **drop** |
| RSI(2) under 10 while above the 200-day average | 20018 | +0.4% (t 2.53) | 10394 | -0.1% (t -0.73) | +0.5% | 0.469 | 0.767305 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19565 | -0.1% (t -1.05) | 11056 | -0.2% (t -0.73) | +0.9% | 0.465 | 0.767305 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19357 | -0.1% (t -0.57) | 10262 | -0.1% (t -0.74) | -0.0% | 0.48 | 0.77035 | **drop** |
| OBV at a 50-day high while price is not | 22062 | +0.1% (t 0.53) | 10956 | -0.1% (t -0.75) | +0.4% | 0.456 | 0.773373 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13681 | +0.1% (t 0.56) | 5476 | -0.3% (t -0.76) | +0.0% | 0.491 | 0.776373 | **drop** |
| Factor: lowest 10% 60-day volatility | 3086 | -0.7% (t -2.13) | 1537 | -0.4% (t -0.84) | +0.0% | 0.455 | 0.799546 | **drop** |
| TRIX(15) turns positive | 7504 | +0.0% (t 0.2) | 3780 | -0.3% (t -0.89) | -0.0% | 0.465 | 0.813267 | **drop** |
| RSI(2) under 5 | 23072 | +0.2% (t 1.53) | 12588 | -0.2% (t -0.9) | +0.7% | 0.466 | 0.81594 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1687 | -0.5% (t -1.58) | 1070 | -0.4% (t -0.96) | +0.4% | 0.441 | 0.831472 | **drop** |
| Gap down 3%+ | 8156 | -0.4% (t -1.06) | 2935 | -0.5% (t -1.01) | +0.3% | 0.507 | 0.843752 | **drop** |
| Williams %R(14) crosses back above -80 | 38823 | -0.0% (t -0.49) | 22069 | -0.2% (t -1.07) | +0.8% | 0.472 | 0.85769 | **drop** |
| Bullish engulfing candle after a down day | 22306 | -0.0% (t -0.58) | 12612 | -0.1% (t -1.13) | +0.5% | 0.462 | 0.870762 | **drop** |
| 20-day rate of change turns positive | 30696 | +0.1% (t 1.45) | 16193 | -0.1% (t -1.16) | +0.5% | 0.471 | 0.876976 | **drop** |
| MACD crosses above its signal line below zero | 13438 | +0.0% (t 0.17) | 8002 | -0.3% (t -1.23) | +0.5% | 0.459 | 0.890651 | **drop** |
| Close crosses below the 200-day average | 9488 | -0.3% (t -2.16) | 5482 | -0.3% (t -1.27) | +0.4% | 0.442 | 0.897958 | **drop** |
| Money Flow Index(14) crosses above 80 | 15547 | -0.1% (t -0.43) | 7166 | -0.3% (t -1.33) | +0.0% | 0.467 | 0.908241 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15739 | -0.1% (t -0.42) | 9347 | -0.5% (t -1.37) | +0.6% | 0.481 | 0.914657 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15603 | +0.0% (t 0.29) | 7966 | -0.2% (t -1.37) | +0.2% | 0.46 | 0.914657 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5881 | -0.5% (t -2.28) | 2973 | -0.4% (t -1.4) | -0.1% | 0.472 | 0.919243 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13492 | -0.0% (t -0.26) | 7219 | -0.3% (t -1.45) | +0.3% | 0.465 | 0.926471 | **drop** |
| Close crosses above the 20-day average | 36202 | +0.0% (t 0.31) | 19144 | -0.1% (t -1.46) | +0.6% | 0.474 | 0.927855 | **drop** |
| Close back inside the lower Bollinger band | 15740 | -0.0% (t -0.27) | 9338 | -0.5% (t -1.51) | +0.6% | 0.47 | 0.934478 | **drop** |
| Close above the Ichimoku cloud, first day | 16084 | -0.2% (t -1.49) | 8274 | -0.3% (t -1.79) | +0.3% | 0.464 | 0.963273 | **drop** |
| Hammer after a 5-day decline | 9439 | -0.0% (t -0.01) | 6091 | -0.4% (t -1.81) | +0.6% | 0.481 | 0.964852 | **drop** |
| Close crosses above the 50-day average | 21284 | -0.2% (t -1.76) | 11583 | -0.3% (t -1.83) | +0.4% | 0.462 | 0.966375 | **drop** |
| CCI(20) crosses back above -100 | 26896 | -0.1% (t -1.12) | 16128 | -0.3% (t -1.87) | +0.6% | 0.47 | 0.969258 | **drop** |
| OBV crosses above its 20-day EMA | 35754 | -0.2% (t -3.11) | 18624 | -0.2% (t -1.89) | +0.5% | 0.468 | 0.970621 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3085 | -0.6% (t -1.22) | 1537 | -0.7% (t -1.95) | -0.3% | 0.426 | 0.974412 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17099 | -0.0% (t -0.2) | 8363 | -0.5% (t -1.97) | +0.1% | 0.462 | 0.975581 | **drop** |
| Close crosses above the 200-day average | 9635 | -0.5% (t -3.42) | 5287 | -0.5% (t -2.1) | +0.2% | 0.458 | 0.982136 | **drop** |
| Close above a rising 200-day average, first day | 6376 | -0.1% (t -0.43) | 3564 | -0.7% (t -2.12) | +0.1% | 0.459 | 0.982997 | **drop** |
| Parabolic SAR flips below price | 26808 | -0.1% (t -1.05) | 14483 | -0.2% (t -2.13) | +0.5% | 0.47 | 0.983414 | **drop** |
| RSI(14) crosses above 50 | 34133 | -0.1% (t -0.78) | 18088 | -0.3% (t -2.66) | +0.4% | 0.466 | 0.996093 | **drop** |
| Supertrend(10, 3) turns up | 7630 | -0.4% (t -2.12) | 4323 | -0.6% (t -2.93) | -0.1% | 0.451 | 0.998305 | **drop** |
| Relative strength line crosses above its 50-day average | 23822 | -0.3% (t -2.61) | 11654 | -0.3% (t -3.25) | +0.2% | 0.463 | 0.000577 | **avoid** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, BBOX, BELRISE, CEMPRO, CPPLUS, CRAFTSMAN, CUPID, DATAPATTNS, DIVISLAB, EMCURE, FINCABLES, GABRIEL, GLAND, GROWW, HFCL, HONASA, INOXINDIA, J&KBANK, JINDALSAW, KARURVYSYA, LAURUSLABS, LENSKART, MAHABANK and 19 more
- near: Narrowest range in 7 days: ABB, ABCAPITAL, ABDL, ACE, AEGISLOG, AFCONS, AFFLE, AIIL, AJANTPHARM, ALKEM, ANGELONE, ANTHEM, APARINDS, ASTERDM, AUROPHARMA, AVANTIFEED, AWL, AXISBANK, BAJAJFINSV, BANKBARODA, CANFINHOME, CHOICEIN, COALINDIA, COLPAL, CONCOR, CROMPTON, DEEPAKFERT, EIDPARRY, ELGIEQUIP, ETERNAL and 56 more
- near: MACD crosses below its signal line: ANANDRATHI, AUROPHARMA, BBOX, BHARTIHEXA, COFORGE, JMFINANCIL, KPITTECH, LT, LTTS, LUPIN, MAZDOCK, NATIONALUM, NETWEB, NLCINDIA, NYKAA, RKFORGE, SARDAEN, TBOTEK, TECHNOE, USHAMART
- near: Relative strength line vs Nifty at a 1-year high: AETHER, DIVISLAB, KALYANKJIL, MINDACORP, NAVINFLUOR, PETRONET, PHOENIXLTD, STARHEALTH
- near: Gap up 3%+ that holds into the close: JUBLINGREA

## Every recommendation and what happened

The desk printed **1786 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 947 (target 192, stop 454, time exit 301); open: 839.
- All plans, including open ones marked to the last close: average -0.8%, -0.1% vs the Nifty, 0.478 beat the Nifty, Rs -780,996 if every plan had been taken.
- Closed plans only: average -1.3%, Rs -597,928.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 652 | 450 | 103 / 154 / 193 | +0.2% | +0.2% | -55,726 |
| nr7 | 367 | 137 | 35 / 91 / 11 | -1.1% | +0.1% | -269,885 |
| don55 | 304 | 151 | 28 / 90 / 33 | -1.3% | -0.1% | -173,622 |
| hi52v | 187 | 68 | 6 / 49 / 13 | -1.5% | -0.0% | -103,407 |
| qdrop10 | 126 | 52 | 6 / 30 / 16 | -2.4% | -1.3% | -108,987 |
| volbreak | 49 | 31 | 6 / 16 / 9 | -1.2% | -0.5% | -7,952 |
| macd0 | 42 | 15 | 4 / 11 / 0 | -1.9% | +0.0% | -43,446 |
| downtrend | 24 | 24 | 4 / 2 / 18 | +1.1% | -0.3% | 1,304 |
| qdrop | 24 | 18 | 0 / 10 / 8 | -2.5% | -1.5% | -19,933 |
| rsnew | 11 | 1 | 0 / 1 / 0 | +0.7% | +1.9% | 658 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 149 | -0.7% | 0.436 |
| rising | 1018 | +0.3% | 0.527 |
| score0 | 327 | -1.4% | 0.361 |
| score2 | 559 | -0.8% | 0.411 |
| score4 | 342 | +0.1% | 0.485 |
| score6 | 163 | +1.3% | 0.491 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-24 | ZYDUSLIFE | flag | 1310 | 1238 | 1418 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | TRIDENT | nr7 | 24.45 | 22.15 | 27.9 | 2044 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | SWIGGY | flag | 206.0 | 182.25 | 241.75 | 210 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | SAILIFE | don55 | 2250 | 2060 | 2535 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | PHOENIXLTD | rsnew | 2295 | 2130 | 2545 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | PETRONET | rsnew | 340.0 | 320.0 | 370.0 | 147 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | NEULANDLAB | nr7 | 23675 | 21225 | 27350 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | NAVINFLUOR | flag | 12000 | 11200 | 13200 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | NATCOPHARM | nr7 | 863 | 794 | 967 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | MTARTECH | nr7 | 7370 | 6470 | 8720 | 5 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | MINDACORP | flag | 816 | 756 | 906 | 61 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | MARICO | nr7 | 950 | 906 | 1016 | 52 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | LENSKART | nr7 | 712 | 648 | 808 | 70 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | LAURUSLABS | don55 | 2915 | 2690 | 3255 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | JUBLINGREA | don55 | 662 | 598 | 758 | 75 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | INOXINDIA | flag | 2685 | 2360 | 3175 | 15 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | IGL | nr7 | 146.0 | 137.75 | 158.5 | 342 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | ICICIBANK | nr7 | 1630 | 1568 | 1724 | 30 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | HONASA | nr7 | 575 | 529 | 644 | 86 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | HINDALCO | nr7 | 920 | 868 | 998 | 54 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | HEGAM | qdrop10 | 323.0 | 279.5 | 388.5 | 114 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | GLENMARK | flag | 3295 | 3080 | 3620 | 15 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | FORCEMOT | nr7 | 26500 | 24200 | 29950 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | ETERNAL | nr7 | 407.0 | 379.5 | 448.5 | 122 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | ENGINERSIN | hi52v | 333.5 | 299.0 | 385.5 | 144 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | ENDURANCE | flag | 2855 | 2665 | 3140 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | DATAPATTNS | flag | 5230 | 4760 | 5940 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | CUPID | qdrop10 | 405.5 | 356.5 | 479.0 | 102 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | COHANCE | rsnew | 601 | 541 | 691 | 83 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | CARTRADE | qdrop10 | 2340 | 2035 | 2800 | 16 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | BOSCHLTD | qdrop10 | 2900 | 2480 | 3530 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | BELRISE | hi52v | 294.5 | 263.5 | 341.0 | 161 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | BAJAJFINSV | nr7 | 1824 | 1734 | 1960 | 27 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | AXISBANK | nr7 | 1394 | 1330 | 1490 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | AVANTIFEED | flag | 794 | 702 | 932 | 54 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | ASTERDM | flag | 875 | 809 | 974 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | ANTHEM | nr7 | 1068 | 996 | 1176 | 46 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-24 | AETHER | hi52v | 2085 | 1865 | 2415 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | UNOMINDA | nr7 | 1342 | 1244 | 1490 | 37 | no | open | 1 | -0.5% | +0.4% | -383 |
| 2026-12-23 | TATACHEM | nr7 | 646 | 607 | 705 | 77 | no | open | 1 | -1.2% | -0.2% | -725 |
| 2026-12-23 | SWIGGY | flag | 206.75 | 182.5 | 243.25 | 206 | no | open | 1 | -0.4% | +0.6% | -275 |
| 2026-12-23 | SWANCORP | nr7 | 263.0 | 239.0 | 299.0 | 190 | no | open | 1 | +1.6% | +2.6% | 694 |
| 2026-12-23 | SONACOMS | nr7 | 979 | 916 | 1074 | 51 | no | open | 1 | -0.5% | +0.4% | -382 |
| 2026-12-23 | SOLARINDS | nr7 | 19575 | 18425 | 21300 | 2 | no | open | 1 | -0.7% | +0.3% | -368 |
| 2026-12-23 | SJVN | don55 | 67.6 | 55.1 | 86.4 | 400 | no | open | 1 | -8.0% | -7.0% | -2,228 |
| 2026-12-23 | SAILIFE | flag | 2220 | 1975 | 2590 | 20 | no | open | 1 | +1.4% | +2.3% | 501 |
| 2026-12-23 | RKFORGE | flag | 888 | 812 | 1002 | 56 | no | open | 1 | -1.1% | -0.1% | -659 |
| 2026-12-23 | PWL | macd0 | 147.5 | 128.25 | 176.5 | 259 | no | open | 1 | -3.0% | -2.0% | -1,225 |
| 2026-12-23 | PRIVISCL | nr7 | 4155 | 3820 | 4660 | 12 | no | open | 1 | -0.9% | +0.0% | -587 |
| 2026-12-23 | POLYMED | hi52v | 2000 | 1815 | 2280 | 25 | no | open | 1 | -1.5% | -0.5% | -868 |
| 2026-12-23 | NEULANDLAB | don55 | 23875 | 21150 | 27975 | 1 | no | open | 1 | -0.8% | +0.1% | -260 |
| 2026-12-23 | MINDACORP | flag | 814 | 751 | 909 | 61 | no | open | 1 | +0.2% | +1.2% | -8 |
| 2026-12-23 | MCX | nr7 | 3995 | 3675 | 4475 | 12 | no | open | 1 | -1.4% | -0.4% | -780 |
| 2026-12-23 | MAZDOCK | nr7 | 1896 | 1752 | 2112 | 26 | no | open | 1 | -1.2% | -0.2% | -713 |
| 2026-12-23 | LAURUSLABS | don55 | 2880 | 2640 | 3240 | 17 | no | open | 1 | +1.2% | +2.2% | 490 |
| 2026-12-23 | INDUSINDBK | nr7 | 993 | 936 | 1079 | 50 | no | open | 1 | +2.2% | +3.2% | 986 |
| 2026-12-23 | INDHOTEL | nr7 | 885 | 836 | 959 | 56 | no | stop | 1 | -5.5% | -4.6% | -2,868 |
| 2026-12-23 | IIFL | qdrop10 | 469.0 | 402.5 | 569.0 | 75 | no | open | 1 | +1.3% | +2.2% | 358 |
| 2026-12-23 | HINDPETRO | nr7 | 391.0 | 366.0 | 428.5 | 127 | no | open | 1 | +0.6% | +1.5% | 155 |
| 2026-12-23 | HEGAM | qdrop10 | 330.0 | 283.0 | 400.5 | 106 | no | open | 1 | -2.0% | -1.1% | -803 |
| 2026-12-23 | HDFCLIFE | nr7 | 587 | 558 | 631 | 85 | no | open | 1 | -0.7% | +0.3% | -452 |
| 2026-12-23 | HDFCAMC | nr7 | 2670 | 2505 | 2920 | 18 | no | open | 1 | -1.9% | -0.9% | -1,020 |
| 2026-12-23 | GRSE | nr7 | 2175 | 1970 | 2485 | 22 | no | open | 1 | -0.9% | +0.1% | -538 |
| 2026-12-23 | GODREJIND | nr7 | 1056 | 980 | 1170 | 47 | no | open | 1 | -0.2% | +0.8% | -209 |
| 2026-12-23 | GLENMARK | nr7 | 3330 | 3125 | 3640 | 15 | no | open | 1 | -1.1% | -0.2% | -683 |
| 2026-12-23 | FORTIS | flag | 906 | 844 | 999 | 55 | no | open | 1 | +0.2% | +1.1% | -37 |
| 2026-12-23 | ENDURANCE | flag | 2910 | 2715 | 3205 | 17 | no | open | 1 | -1.8% | -0.9% | -1,030 |
| 2026-12-23 | EMAMILTD | nr7 | 408.0 | 385.5 | 442.0 | 122 | no | open | 1 | -2.7% | -1.7% | -1,460 |
| 2026-12-23 | EIHOTEL | nr7 | 351.0 | 321.5 | 395.5 | 142 | no | open | 1 | -0.9% | +0.0% | -593 |
| 2026-12-23 | EICHERMOT | nr7 | 8400 | 8020 | 8970 | 5 | no | open | 1 | -0.8% | +0.2% | -430 |
| 2026-12-23 | DATAPATTNS | flag | 5220 | 4730 | 5960 | 9 | no | open | 1 | +0.1% | +1.1% | -67 |
| 2026-12-23 | CYIENT | don55 | 1524 | 1406 | 1702 | 32 | no | open | 1 | -3.3% | -2.3% | -1,716 |
| 2026-12-23 | CUPID | qdrop10 | 408.0 | 350.0 | 495.0 | 86 | no | open | 1 | -0.7% | +0.3% | -316 |
| 2026-12-23 | CRAFTSMAN | flag | 13275 | 12200 | 14900 | 3 | no | open | 1 | -0.1% | +0.8% | -151 |
| 2026-12-23 | COHANCE | hi52v | 600 | 540 | 690 | 83 | no | open | 1 | +0.2% | +1.2% | -29 |
| 2026-12-23 | CDSL | nr7 | 1380 | 1288 | 1518 | 36 | no | open | 1 | -0.9% | +0.1% | -556 |
| 2026-12-23 | BOSCHLTD | hi52v | 3270 | 2865 | 3880 | 12 | no | open | 1 | -11.3% | -10.4% | -4,538 |
| 2026-12-23 | BIOCON | flag | 427.5 | 403.5 | 463.5 | 116 | no | open | 1 | -2.0% | -1.1% | -1,122 |
| 2026-12-23 | BEML | nr7 | 2430 | 2185 | 2800 | 20 | no | open | 1 | -1.9% | -1.0% | -1,052 |
| 2026-12-23 | BELRISE | hi52v | 285.0 | 252.5 | 334.0 | 153 | no | open | 1 | +3.4% | +4.3% | 1,366 |

Full ledger: `journal/recommendations.json` (1786 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-27 (out-of-sample from 2024-12-24, 497 stocks). 6 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 241 | +1.44% | +1.28% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 224 | +1.26% | +1.11% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1007 | +1.26% | +1.10% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 805 | +1.24% | +1.09% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2130 | +0.94% | +0.78% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 746 | +0.83% | +0.68% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 168 | +0.69% | +0.53% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1478 | +0.62% | +0.47% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3126 | +0.62% | +0.46% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2575 | +0.61% | +0.46% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1703 | +0.40% | +0.24% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2533 | +0.32% | +0.16% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1076 | +0.30% | +0.14% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1352 | +0.29% | +0.13% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1873 | +0.28% | +0.13% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3152 | +0.21% | +0.05% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6583 | +0.21% | +0.05% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 866 | +0.18% | +0.02% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2864 | +0.15% | -0.01% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 2948 | +0.12% | -0.04% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9206 | +0.10% | -0.05% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 863 | +0.02% | -0.14% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1423 | -0.01% | -0.17% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 535 | -0.02% | -0.18% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1474 | -0.03% | -0.19% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 112 | -0.06% | -0.21% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1065 | -0.16% | -0.31% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1401 | -0.18% | -0.33% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 49 | -0.39% | -0.54% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-23 to 2026-12-23), 490 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1411 | -0.10% | 37% | -2.37 | no | -49833 |
| 12:30 | 1411 | +0.01% | 45% | 0.54 | no | 18756 |
| 15:00 | 1411 | -0.08% | 39% | -6.54 | no | -11235 |

## Rule changes

- 2026-12-24: Relative strength line crosses above its 50-day average added to avoid; now a warning: Relative strength line crosses above its 50-day average; now a warning: Stochastic(14,3) %K crosses above %D below 20; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-12-23: no longer a warning: Stochastic(14,3) %K crosses above %D below 20
- 2026-12-22: now a warning: Stochastic(14,3) %K crosses above %D below 20; now a warning: Factor: bottom 10% by 12-1 month return (losers); now a warning: Factor: bottom 10% by last month's return (short-term reversal); no longer a warning: Close above the Ichimoku cloud, first day
- 2026-12-21: no longer favoured: Up day on 2x the 50-day average volume; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: Close above the Ichimoku cloud, first day; no longer a warning: Stochastic(14,3) %K crosses above %D below 20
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

- **2026-12-24** (run 24 Dec 2026 16:56 IST): Nifty 50 closed at 25,280.4 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 38, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1786 (947 closed, 839 open).
- **2026-12-23** (run 23 Dec 2026 16:55 IST): Nifty 50 closed at 25,526.0 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 1 for weak markets. Trade plans printed: 52, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1748 (894 closed, 854 open).
- **2026-12-22** (run 22 Dec 2026 16:57 IST): Nifty 50 closed at 25,465.2 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 1 for weak markets. Trade plans printed: 38, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1696 (814 closed, 882 open).
- **2026-12-21** (run 21 Dec 2026 16:47 IST): Nifty 50 closed at 25,562.5 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 47, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1658 (678 closed, 980 open).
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

Back-test 2015-11-27 to 2026-12-24 on 486 stocks; out of sample from 2023-12-25. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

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

