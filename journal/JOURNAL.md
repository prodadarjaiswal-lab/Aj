# Evidence Desk journal

Last updated by the daily run: **17 Dec 2026 16:57 IST**, market data as of the close of **2026-12-17**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,660.2 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 2 for weak markets. Trade plans printed: 42, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1547 (578 closed, 969 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.98 | +2.2% | 4039 | +0.9% (t 1.65) | ANANDRATHI, DATAPATTNS, GLENMARK, HONASA, INOXINDIA, ZYDUSLIFE |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.4% | 2.68 | +1.9% | 2788 | +1.0% (t 1.94) | HONASA, INOXINDIA, ITCHOTELS, MARICO, POONAWALLA, SONACOMS, WELSPUNLIV |
| Up 10%+ in 10 days | leaning | +0.9% | 2.88 | +1.3% | 3930 | +0.5% (t 2.23) | GLENMARK, INOXINDIA, NAVINFLUOR, POLYMED, ZYDUSLIFE |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.25 | +1.6% | 2963 | +0.6% (t 1.74) | AETHER, BLS, BSE, CPPLUS, CRAFTSMAN, DRREDDY, FLUOROCHEM, ICICIBANK, INOXINDIA, KALYANKJIL, POONAWALLA |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.54 | +1.0% | 8085 | +0.6% (t 2.73) | ABB, APARINDS, APLAPOLLO, BLS, CESC, CGPOWER, CLEAN, CRISIL, CROMPTON, DATAPATTNS, DEVYANI, GLENMARK +13 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.5% | -2.32 | -0.2% | 2470 | -0.4% (t -0.71) | AFCONS, CANFINHOME, CLEAN, COALINDIA, ELECON, GMDCLTD, GODFRYPHLP, HINDCOPPER, IDFCFIRSTB, IFCI, INDIACEM, INDIANB +20 |
| Close crosses below the 200-day average | avoid | -1.0% | -2.41 | -0.1% | 1724 | -0.3% (t -1.05) | AIIL, BAJAJ-AUTO, CENTRALBK, ELGIEQUIP, EMAMILTD, GODREJIND, HFCL, J&KBANK, LTM, TATATECH |
| Close above a rising 200-day average, first day | avoid | -1.0% | -1.94 | -0.1% | 1222 | -0.1% (t -0.25) | KIMS, KPIL, TDPOWERSYS |
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -0.9% | -1.62 | -0.2% | 662 | -0.3% (t -0.57) | AAVAS, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BDL, BLS, BSOFT, COCHINSHIP, ECLERX +37 |
| Close crosses above the 200-day average | avoid | -0.8% | -1.58 | +0.0% | 1821 | -0.5% (t -1.66) | KIMS, KPIL, SBILIFE, SYNGENE, TDPOWERSYS |
| OBV crosses above its 20-day EMA | avoid | -0.4% | -2.02 | +0.5% | 6596 | -0.2% (t -1.65) | AJANTPHARM, APLAPOLLO, CGPOWER, CROMPTON, DIXON, FINCABLES, GLAXO, GRAPHITE, ICICIBANK, IDFCFIRSTB, IGL, INDIANB +15 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-17: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 475 Nifty 500 stocks, Dhan daily data 2015-11-20 to 2026-12-17. In-sample: before 2023-12-18. Out-of-sample: 2023-12-18 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.57% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 5.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3083 | +1.7% (t 4.36) | 1535 | +1.1% (t 2.09) | +1.5% | 0.496 | 0.018309 | **near** |
| Factor: top 10% by closeness to the 52-week high | 3199 | +0.4% (t 1.14) | 1610 | +0.9% (t 2.08) | +1.3% | 0.507 | 0.018763 | **near** |
| MACD crosses below its signal line | 24424 | +0.1% (t 0.85) | 13198 | +0.2% (t 2.01) | +0.9% | 0.474 | 0.022216 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10867 | +0.8% (t 2.35) | 6526 | +0.7% (t 1.89) | +1.1% | 0.518 | 0.029379 | **near** |
| Narrowest range in 7 days | 82114 | +0.0% (t 1.27) | 41018 | +0.1% (t 1.71) | +0.6% | 0.474 | 0.043633 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3751 | -0.0% (t -0.02) | 1824 | +1.5% (t 1.68) | +2.5% | 0.552 | 0.046479 | **drop** |
| Gap up 3%+ that holds into the close | 3127 | +0.1% (t 0.11) | 1598 | +0.7% (t 1.63) | +1.6% | 0.6 | 0.051551 | **drop** |
| Down 10%+ in 5 days | 7319 | +0.4% (t 1.01) | 3331 | +0.6% (t 1.43) | +1.8% | 0.535 | 0.076359 | **drop** |
| New 52-week closing high | 15690 | -0.1% (t -0.19) | 7817 | +0.5% (t 1.35) | +0.8% | 0.518 | 0.088508 | **drop** |
| Within 3% of the 52-week high, first day | 14565 | +0.2% (t 0.62) | 7526 | +0.4% (t 1.1) | +0.8% | 0.524 | 0.135666 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3083 | +1.4% (t 3.95) | 1535 | +0.6% (t 1.08) | +0.9% | 0.464 | 0.140071 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14397 | -0.2% (t -1.38) | 6797 | +0.2% (t 1.05) | +0.6% | 0.485 | 0.146859 | **drop** |
| Factor: highest 10% 60-day volatility | 3083 | +0.8% (t 1.71) | 1535 | +0.5% (t 0.96) | +0.9% | 0.45 | 0.168528 | **drop** |
| Up day on 2x the 50-day average volume | 41435 | +0.1% (t 1.0) | 18341 | +0.1% (t 0.94) | +0.6% | 0.471 | 0.173609 | **drop** |
| New 52-week closing high on 1.5x average volume | 14963 | +0.3% (t 1.1) | 6466 | +0.5% (t 0.93) | +0.8% | 0.528 | 0.176186 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3705 | +0.4% (t 0.57) | 1738 | +0.7% (t 0.92) | +1.2% | 0.534 | 0.178786 | **drop** |
| Down day on 3x the 50-day average volume | 8013 | -0.1% (t -0.32) | 3732 | +0.2% (t 0.86) | +0.9% | 0.474 | 0.194895 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61507 | +0.3% (t 2.43) | 31546 | +0.1% (t 0.82) | +0.6% | 0.475 | 0.206108 | **drop** |
| Close above the prior 100-day high | 12455 | +0.0% (t 0.1) | 6074 | +0.3% (t 0.8) | +0.6% | 0.506 | 0.211855 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8570 | +0.3% (t 1.11) | 3559 | +0.1% (t 0.61) | +0.5% | 0.477 | 0.270931 | **drop** |
| Up 10%+ in 10 days | 17179 | +0.1% (t 0.32) | 8240 | +0.1% (t 0.59) | +0.5% | 0.49 | 0.277595 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13675 | +0.2% (t 0.82) | 6493 | +0.2% (t 0.53) | +0.4% | 0.487 | 0.298056 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5088 | +0.0% (t 0.03) | 2305 | +0.1% (t 0.48) | +0.5% | 0.485 | 0.315614 | **drop** |
| Three down closes in a row above the 200-day average | 21625 | +0.5% (t 3.07) | 10927 | +0.1% (t 0.48) | +0.6% | 0.474 | 0.315614 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6837 | +0.1% (t 0.51) | 3198 | +0.1% (t 0.44) | +0.3% | 0.467 | 0.329969 | **drop** |
| Close above the prior 55-day high | 15809 | -0.1% (t -0.31) | 7643 | +0.1% (t 0.43) | +0.4% | 0.501 | 0.333598 | **drop** |
| New 52-week closing low | 5977 | -0.2% (t -0.37) | 3012 | +0.2% (t 0.33) | +1.1% | 0.514 | 0.3707 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 9036 | +0.5% (t 2.12) | 3841 | +0.0% (t 0.14) | +0.4% | 0.46 | 0.44433 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24465 | +0.1% (t 1.72) | 13303 | +0.0% (t 0.02) | +0.7% | 0.477 | 0.492022 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 16020 | -0.1% (t -0.32) | 7428 | +0.0% (t 0.01) | +0.2% | 0.485 | 0.496011 | **drop** |
| CCI(20) crosses above +100 | 32387 | +0.1% (t 0.95) | 15586 | -0.0% (t -0.02) | +0.4% | 0.48 | 0.507978 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1768 | -0.4% (t -0.81) | 851 | -0.0% (t -0.05) | +0.5% | 0.497 | 0.519939 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22637 | +0.0% (t 0.13) | 10160 | -0.0% (t -0.09) | +0.3% | 0.484 | 0.535856 | **drop** |
| Close above the prior 20-day high | 25026 | -0.2% (t -1.02) | 12258 | -0.0% (t -0.11) | +0.3% | 0.486 | 0.543795 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3083 | +0.4% (t 1.2) | 1535 | -0.0% (t -0.11) | +0.3% | 0.468 | 0.543795 | **drop** |
| RSI(14) crosses back above 30 | 7067 | -0.3% (t -1.02) | 4275 | -0.1% (t -0.13) | +0.9% | 0.467 | 0.551717 | **drop** |
| RSI(14) falls back below 70 | 13491 | +0.1% (t 0.57) | 5592 | -0.1% (t -0.26) | +0.2% | 0.493 | 0.602568 | **drop** |
| Narrowest range in 4 days and an inside bar | 67551 | +0.1% (t 1.52) | 29047 | -0.0% (t -0.29) | +0.5% | 0.465 | 0.614092 | **drop** |
| Money Flow Index(14) under 20 | 6165 | -0.2% (t -1.1) | 3269 | -0.1% (t -0.41) | +0.6% | 0.478 | 0.659097 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19310 | -0.1% (t -0.53) | 10243 | -0.1% (t -0.46) | +0.0% | 0.483 | 0.677242 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19540 | -0.1% (t -0.9) | 11043 | -0.1% (t -0.52) | +0.9% | 0.466 | 0.698468 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4632 | -0.2% (t -0.77) | 2320 | -0.2% (t -0.57) | +0.5% | 0.455 | 0.715661 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19893 | +0.4% (t 2.65) | 10497 | -0.1% (t -0.6) | +0.5% | 0.472 | 0.725747 | **drop** |
| RSI(2) under 5 | 23031 | +0.2% (t 1.53) | 12533 | -0.1% (t -0.63) | +0.7% | 0.468 | 0.735653 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13606 | +0.1% (t 0.52) | 5507 | -0.2% (t -0.67) | +0.0% | 0.494 | 0.748571 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18820 | +0.0% (t 0.25) | 11151 | -0.1% (t -0.68) | +0.4% | 0.482 | 0.751748 | **drop** |
| TRIX(15) turns positive | 7518 | +0.0% (t 0.06) | 3720 | -0.2% (t -0.74) | +0.0% | 0.465 | 0.77035 | **drop** |
| MACD crosses above zero | 10471 | +0.0% (t 0.05) | 5506 | -0.2% (t -0.75) | +0.3% | 0.464 | 0.773373 | **drop** |
| 20-day rate of change turns positive | 30695 | +0.1% (t 1.69) | 16149 | -0.1% (t -0.81) | +0.5% | 0.473 | 0.79103 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1690 | -0.5% (t -1.57) | 1061 | -0.4% (t -0.82) | +0.4% | 0.445 | 0.793892 | **drop** |
| Williams %R(14) crosses back above -80 | 38713 | -0.0% (t -0.4) | 22120 | -0.1% (t -0.92) | +0.8% | 0.473 | 0.821214 | **drop** |
| Close crosses above the 20-day average | 36192 | +0.0% (t 0.09) | 19177 | -0.1% (t -1.0) | +0.6% | 0.475 | 0.841345 | **drop** |
| Factor: lowest 10% 60-day volatility | 3083 | -0.6% (t -1.64) | 1535 | -0.4% (t -1.01) | -0.1% | 0.457 | 0.843752 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5886 | -0.5% (t -2.45) | 2940 | -0.3% (t -1.08) | -0.0% | 0.473 | 0.859929 | **drop** |
| MACD crosses above its signal line below zero | 13512 | +0.0% (t 0.09) | 7992 | -0.3% (t -1.11) | +0.5% | 0.459 | 0.8665 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15705 | -0.1% (t -0.53) | 9346 | -0.3% (t -1.11) | +0.8% | 0.482 | 0.8665 | **drop** |
| Money Flow Index(14) crosses above 80 | 15512 | -0.1% (t -0.45) | 7140 | -0.3% (t -1.18) | +0.0% | 0.469 | 0.881 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15631 | +0.0% (t 0.34) | 7948 | -0.1% (t -1.22) | +0.3% | 0.461 | 0.888768 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13518 | -0.0% (t -0.42) | 7208 | -0.2% (t -1.3) | +0.3% | 0.465 | 0.9032 | **drop** |
| OBV at a 50-day high while price is not | 21990 | +0.1% (t 0.53) | 10967 | -0.2% (t -1.35) | +0.3% | 0.457 | 0.911492 | **drop** |
| Bullish engulfing candle after a down day | 22274 | -0.0% (t -0.41) | 12551 | -0.2% (t -1.4) | +0.4% | 0.465 | 0.919243 | **drop** |
| Close crosses below the 200-day average | 9500 | -0.3% (t -1.9) | 5460 | -0.4% (t -1.48) | +0.3% | 0.442 | 0.930563 | **drop** |
| Gap down 3%+ | 8144 | -0.4% (t -0.93) | 2931 | -0.6% (t -1.49) | +0.1% | 0.509 | 0.931888 | **drop** |
| Close back inside the lower Bollinger band | 15706 | -0.1% (t -0.33) | 9346 | -0.4% (t -1.54) | +0.7% | 0.47 | 0.93822 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3083 | -0.4% (t -0.78) | 1535 | -0.7% (t -1.56) | -0.3% | 0.424 | 0.94062 | **drop** |
| Close above the Ichimoku cloud, first day | 16074 | -0.2% (t -1.53) | 8239 | -0.2% (t -1.67) | +0.3% | 0.465 | 0.95254 | **drop** |
| Close crosses above the 50-day average | 21291 | -0.2% (t -1.81) | 11531 | -0.2% (t -1.71) | +0.4% | 0.464 | 0.956367 | **drop** |
| CCI(20) crosses back above -100 | 26850 | -0.1% (t -1.19) | 16139 | -0.3% (t -1.92) | +0.5% | 0.471 | 0.972571 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17078 | -0.0% (t -0.25) | 8347 | -0.4% (t -1.93) | +0.2% | 0.463 | 0.973197 | **drop** |
| Hammer after a 5-day decline | 9420 | -0.0% (t -0.18) | 6059 | -0.2% (t -1.93) | +0.7% | 0.481 | 0.973197 | **drop** |
| OBV crosses above its 20-day EMA | 35762 | -0.2% (t -3.17) | 18605 | -0.2% (t -1.99) | +0.4% | 0.469 | 0.976705 | **drop** |
| Close crosses above the 200-day average | 9637 | -0.5% (t -2.98) | 5264 | -0.6% (t -2.06) | +0.1% | 0.458 | 0.980301 | **drop** |
| Close above a rising 200-day average, first day | 6379 | -0.0% (t -0.19) | 3550 | -0.6% (t -2.12) | +0.1% | 0.459 | 0.982997 | **drop** |
| Parabolic SAR flips below price | 26757 | -0.0% (t -0.73) | 14515 | -0.2% (t -2.21) | +0.4% | 0.471 | 0.986447 | **drop** |
| RSI(14) crosses above 50 | 34122 | -0.1% (t -0.99) | 18083 | -0.2% (t -2.71) | +0.5% | 0.468 | 0.996636 | **drop** |
| Supertrend(10, 3) turns up | 7630 | -0.4% (t -1.92) | 4321 | -0.6% (t -2.92) | -0.2% | 0.451 | 0.99825 | **drop** |
| Relative strength line crosses above its 50-day average | 23776 | -0.3% (t -2.7) | 11683 | -0.3% (t -2.98) | +0.2% | 0.464 | 0.998559 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, ADANIENSOL, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, BBOX, BELRISE, BHEL, CEMPRO, CPPLUS, CRAFTSMAN, CUPID, DATAPATTNS, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GABRIEL, GLAND, GROWW, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, LAURUSLABS and 19 more
- near: Factor: top 10% by closeness to the 52-week high: 360ONE, ACE, AETHER, ANANDRATHI, ANURAS, APOLLOHOSP, ASTERDM, ATHERENERG, AUROPHARMA, BHEL, BOSCHLTD, CIPLA, COFORGE, COHANCE, CRAFTSMAN, DATAPATTNS, DIVISLAB, DLF, EICHERMOT, ETERNAL, GLENMARK, HAL, HONASA, ICICIBANK, INOXINDIA, ITCHOTELS, KALYANKJIL, KPRMILL, LALPATHLAB, MANKIND and 19 more
- near: MACD crosses below its signal line: ARE&M, BEL, CEATLTD, CIEINDIA, COCHINSHIP, CPPLUS, GALLANTT, HCLTECH, LAURUSLABS, LTM, MAZDOCK, MMTC, MPHASIS, OFSS, OLECTRA, PCBL, RAINBOW, SUNDARMFIN, TECHM, TITAN, UBL, URBANCO
- near: Narrowest range in 7 days: ACC, ACUTAAS, ADANIENT, APOLLOTYRE, ARE&M, AUBANK, BAJAJFINSV, BANDHANBNK, BBOX, BELRISE, BHEL, CANBK, CENTRALBK, CUB, CYIENT, EMAMILTD, FINCABLES, HCLTECH, HDBFS, HEROMOTOCO, HEXT, HONAUT, IDEA, INDUSTOWER, IRB, IRCTC, IREDA, JINDALSAW, JKCEMENT, JKTYRE and 32 more
- near: Relative strength line vs Nifty at a 1-year high: HONASA, INOXINDIA, ITCHOTELS, MARICO, POONAWALLA, SONACOMS, WELSPUNLIV

## Every recommendation and what happened

The desk printed **1547 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 578 (target 155, stop 262, time exit 161); open: 969.
- All plans, including open ones marked to the last close: average -0.0%, -0.0% vs the Nifty, 0.49 beat the Nifty, Rs -256,457 if every plan had been taken.
- Closed plans only: average -0.1%, Rs -148,517.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 600 | 311 | 85 / 106 / 120 | +0.6% | -0.1% | 5,148 |
| nr7 | 287 | 75 | 29 / 39 / 7 | +0.2% | +0.6% | -45,151 |
| don55 | 274 | 81 | 19 / 52 / 10 | -0.4% | +0.1% | -52,138 |
| hi52v | 151 | 34 | 4 / 26 / 4 | -0.9% | -0.3% | -89,234 |
| qdrop10 | 102 | 26 | 6 / 18 / 2 | -1.9% | -1.6% | -60,596 |
| volbreak | 49 | 23 | 5 / 11 / 7 | -0.4% | -0.3% | 5,094 |
| macd0 | 33 | 9 | 3 / 6 / 0 | -0.6% | +0.5% | -12,844 |
| downtrend | 24 | 17 | 4 / 2 / 11 | +1.2% | -0.3% | 1,569 |
| qdrop | 24 | 2 | 0 / 2 / 0 | -1.2% | -1.0% | -11,519 |
| rsnew | 3 | 0 | 0 / 0 / 0 | +3.7% | +4.3% | 3,214 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 125 | -0.8% | 0.384 |
| rising | 842 | +0.6% | 0.512 |
| score0 | 268 | -1.3% | 0.362 |
| score2 | 400 | -0.9% | 0.435 |
| score4 | 271 | +0.6% | 0.509 |
| score6 | 144 | +1.6% | 0.549 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 | ZYDUSLIFE | hi52v | 1334 | 1192 | 1548 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | WOCKPHARMA | qdrop10 | 2250 | 2020 | 2595 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | WELSPUNLIV | rsnew | 292.5 | 265.5 | 333.0 | 170 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | VIJAYA | nr7 | 1566 | 1450 | 1740 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | UNIONBANK | nr7 | 199.0 | 179.25 | 228.75 | 251 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | TRIDENT | flag | 26.2 | 23.55 | 30.2 | 1886 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | TENNIND | nr7 | 493.0 | 438.5 | 575.0 | 91 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | SWANCORP | flag | 267.5 | 237.0 | 313.5 | 163 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | SONACOMS | flag | 1004 | 942 | 1098 | 49 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | SOLARINDS | flag | 19900 | 18700 | 21700 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | SANSERA | flag | 5250 | 4870 | 5820 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | SAILIFE | don55 | 2155 | 1935 | 2485 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | RUBICON | hi52v | 2160 | 1905 | 2545 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | RRKABEL | qdrop10 | 1610 | 1480 | 1806 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | POONAWALLA | don55 | 536 | 496 | 596 | 93 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | NAVINFLUOR | flag | 11950 | 11150 | 13150 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | MAHABANK | qdrop10 | 93.6 | 79.8 | 114.3 | 362 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | LUPIN | don55 | 2200 | 2080 | 2380 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | KPITTECH | flag | 554 | 502 | 632 | 90 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | KOTAKBANK | nr7 | 519 | 495 | 555 | 96 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | KIRLOSENG | qdrop10 | 1642 | 1468 | 1904 | 28 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | KALYANKJIL | flag | 707 | 650 | 793 | 70 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | INOXINDIA | hi52v | 2685 | 2260 | 3325 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | HONASA | hi52v | 559 | 508 | 636 | 89 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | HFCL | flag | 176.75 | 157.5 | 205.75 | 259 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | GLENMARK | hi52v | 3290 | 3050 | 3650 | 15 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | GESHIP | qdrop10 | 1536 | 1392 | 1752 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | FORCEMOT | flag | 25200 | 22850 | 28750 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | FLUOROCHEM | flag | 5550 | 5200 | 6080 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | ETERNAL | flag | 412.5 | 386.0 | 452.5 | 121 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | DATAPATTNS | hi52v | 5070 | 4500 | 5930 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | CYIENT | nr7 | 1446 | 1318 | 1638 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | COFORGE | flag | 2260 | 2100 | 2500 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | BLS | don55 | 280.5 | 243.5 | 336.0 | 135 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | BIOCON | don55 | 430.0 | 404.5 | 468.5 | 116 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | BEML | flag | 2315 | 2065 | 2690 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | BBOX | nr7 | 1026 | 920 | 1186 | 47 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | AUBANK | nr7 | 957 | 893 | 1053 | 52 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | ATHERENERG | don55 | 2175 | 1925 | 2550 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | ANANDRATHI | hi52v | 2505 | 2330 | 2770 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | AEGISVOPAK | flag | 312.0 | 287.0 | 349.5 | 160 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-17 | ACUTAAS | nr7 | 4210 | 3900 | 4675 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-16 | UNOMINDA | nr7 | 1442 | 1346 | 1586 | 34 | no | open | 1 | -1.9% | -1.9% | -1,058 |
| 2026-12-16 | TORNTPHARM | hi52v | 5180 | 4940 | 5540 | 9 | no | open | 1 | -0.1% | -0.0% | -148 |
| 2026-12-16 | TDPOWERSYS | qdrop10 | 615 | 552 | 710 | 79 | no | open | 1 | +2.0% | +2.0% | 834 |
| 2026-12-16 | TATACHEM | nr7 | 670 | 619 | 747 | 74 | no | open | 1 | -1.3% | -1.3% | -782 |
| 2026-12-16 | SYRMA | flag | 1596 | 1440 | 1830 | 31 | no | open | 1 | +5.3% | +5.3% | 2,480 |
| 2026-12-16 | SUNPHARMA | hi52v | 2085 | 1975 | 2250 | 23 | no | open | 1 | -0.5% | -0.5% | -350 |
| 2026-12-16 | SUNDARMFIN | nr7 | 4240 | 4010 | 4585 | 11 | no | open | 1 | -2.6% | -2.5% | -1,313 |
| 2026-12-16 | STARHEALTH | nr7 | 614 | 580 | 665 | 81 | no | open | 1 | +0.5% | +0.5% | 135 |
| 2026-12-16 | SONACOMS | flag | 981 | 921 | 1071 | 50 | no | open | 1 | +2.4% | +2.5% | 1,077 |
| 2026-12-16 | SOLARINDS | flag | 19975 | 18725 | 21850 | 2 | no | open | 1 | -0.4% | -0.4% | -250 |
| 2026-12-16 | SANSERA | flag | 5270 | 4880 | 5860 | 9 | no | open | 1 | -0.4% | -0.4% | -318 |
| 2026-12-16 | SAILIFE | flag | 2070 | 1915 | 2305 | 24 | no | open | 1 | +4.2% | +4.2% | 1,964 |
| 2026-12-16 | RUBICON | hi52v | 2130 | 1875 | 2515 | 19 | no | open | 1 | +1.3% | +1.3% | 431 |
| 2026-12-16 | PGEL | nr7 | 561 | 504 | 647 | 87 | no | open | 1 | +0.1% | +0.1% | -78 |
| 2026-12-16 | NETWEB | flag | 4370 | 3985 | 4950 | 11 | no | open | 1 | +0.6% | +0.6% | 157 |
| 2026-12-16 | NAVINFLUOR | flag | 11700 | 10975 | 12800 | 4 | no | open | 1 | +2.2% | +2.2% | 919 |
| 2026-12-16 | MINDACORP | hi52v | 807 | 741 | 906 | 61 | no | open | 1 | -0.7% | -0.7% | -471 |
| 2026-12-16 | MAHABANK | qdrop10 | 94.8 | 72.3 | 128.6 | 222 | no | open | 1 | -1.3% | -1.3% | -328 |
| 2026-12-16 | LT | don55 | 4290 | 4095 | 4585 | 11 | no | open | 1 | +0.0% | +0.0% | -118 |
| 2026-12-16 | KALYANKJIL | flag | 703 | 643 | 793 | 71 | no | open | 1 | +0.6% | +0.6% | 159 |
| 2026-12-16 | ITCHOTELS | nr7 | 201.5 | 191.0 | 217.25 | 248 | no | open | 1 | +1.7% | +1.7% | 708 |
| 2026-12-16 | INOXINDIA | flag | 2385 | 2200 | 2665 | 20 | no | target | 1 | +11.7% | +11.8% | 5,481 |
| 2026-12-16 | ICICILIFE | nr7 | 467.0 | 439.5 | 508.5 | 107 | no | open | 1 | -2.5% | -2.5% | -1,388 |
| 2026-12-16 | HEGAM | qdrop10 | 334.5 | 288.5 | 403.5 | 108 | no | open | 1 | +3.7% | +3.8% | 1,260 |
| 2026-12-16 | HDFCLIFE | nr7 | 613 | 582 | 660 | 81 | no | open | 1 | -1.5% | -1.4% | -853 |
| 2026-12-16 | GRASIM | nr7 | 3135 | 3000 | 3340 | 15 | no | open | 1 | -0.9% | -0.8% | -526 |
| 2026-12-16 | GODREJPROP | nr7 | 1912 | 1782 | 2108 | 26 | no | open | 1 | -2.7% | -2.7% | -1,476 |
| 2026-12-16 | GLENMARK | hi52v | 3125 | 2920 | 3435 | 16 | no | open | 1 | +5.3% | +5.3% | 2,531 |
| 2026-12-16 | GESHIP | qdrop10 | 1544 | 1384 | 1784 | 31 | no | open | 1 | -0.5% | -0.4% | -346 |
| 2026-12-16 | FLUOROCHEM | flag | 5520 | 5160 | 6060 | 9 | no | open | 1 | +0.5% | +0.5% | 130 |
| 2026-12-16 | ENGINERSIN | flag | 301.5 | 270.5 | 348.0 | 161 | no | open | 1 | -0.9% | -0.9% | -548 |
| 2026-12-16 | EIHOTEL | nr7 | 375.0 | 350.0 | 412.5 | 133 | no | open | 1 | -2.6% | -2.6% | -1,441 |
| 2026-12-16 | DOMS | nr7 | 2350 | 2175 | 2615 | 21 | no | open | 1 | +1.3% | +1.3% | 502 |
| 2026-12-16 | DATAPATTNS | hi52v | 5050 | 4400 | 6030 | 7 | no | open | 1 | +0.4% | +0.4% | 38 |
| 2026-12-16 | CYIENT | flag | 1454 | 1314 | 1664 | 34 | no | open | 1 | -0.6% | -0.6% | -423 |
| 2026-12-16 | COFORGE | flag | 2260 | 2100 | 2500 | 22 | no | open | 1 | -0.1% | -0.1% | -168 |
| 2026-12-16 | CGCL | nr7 | 247.0 | 221.5 | 285.25 | 196 | no | open | 1 | -0.8% | -0.7% | -495 |
| 2026-12-16 | CARBORUNIV | nr7 | 1094 | 1016 | 1212 | 45 | no | open | 1 | +0.4% | +0.4% | 57 |

Full ledger: `journal/recommendations.json` (1547 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-20 (out-of-sample from 2024-12-17, 497 stocks). 6 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 239 | +1.52% | +1.36% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 238 | +1.38% | +1.23% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1002 | +1.32% | +1.17% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 801 | +1.26% | +1.10% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2025 | +0.95% | +0.80% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 742 | +0.83% | +0.68% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 162 | +0.76% | +0.61% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2523 | +0.68% | +0.52% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1476 | +0.65% | +0.49% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3084 | +0.63% | +0.48% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1699 | +0.41% | +0.25% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2465 | +0.40% | +0.25% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1065 | +0.36% | +0.20% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1332 | +0.27% | +0.11% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6442 | +0.25% | +0.10% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1908 | +0.19% | +0.04% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 859 | +0.17% | +0.01% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2837 | +0.16% | +0.01% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3177 | +0.12% | -0.03% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 521 | +0.10% | -0.05% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9135 | +0.06% | -0.09% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 2980 | +0.05% | -0.11% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 113 | +0.04% | -0.11% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 868 | +0.03% | -0.12% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1412 | -0.02% | -0.18% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1472 | -0.04% | -0.19% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | yes | 1067 | -0.10% | -0.26% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 47 | -0.11% | -0.26% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1388 | -0.16% | -0.32% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-16 to 2026-12-16), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1595 | -0.24% | 39% | -6.58 | no | -101418 |
| 12:30 | 1595 | -0.05% | 42% | -2.13 | no | 23257 |
| 15:00 | 1595 | -0.10% | 40% | -8.37 | no | -24702 |

## Rule changes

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

Back-test 2015-11-20 to 2026-12-17 on 487 stocks; out of sample from 2023-12-18. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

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

