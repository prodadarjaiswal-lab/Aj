# Evidence Desk journal

Last updated by the daily run: **02 Dec 2026 16:57 IST**, market data as of the close of **2026-12-02**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,670.0 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 3 for weak markets. Trade plans printed: 55, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 916 (92 closed, 824 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.82 | +2.2% | 4344 | +0.9% (t 1.66) | AETHER, BOSCHLTD, HAL, HEGAM, IGIL, KALYANKJIL, TRENT |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.2% | 2.38 | +1.8% | 2886 | +1.0% (t 1.85) | INDHOTEL, WELSPUNLIV |
| Up 10%+ in 10 days | leaning | +0.9% | 2.99 | +1.4% | 3967 | +0.6% (t 2.36) | AEGISLOG, DIVISLAB, NAVINFLUOR, PTCIL |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.16 | +1.7% | 3055 | +0.6% (t 1.53) | ADANIPORTS, DRREDDY, GLENMARK, ITC, KALYANKJIL, PHOENIXLTD, TRENT |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.56 | +1.2% | 8357 | +0.6% (t 2.78) | AEGISLOG, AETHER, APARINDS, APLAPOLLO, CONCORDBIO, CUB, FORCEMOT, HEGAM, IGIL, IPCALAB, JSWCEMENT, TECHNOE +2 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.3% | -2.03 | +0.1% | 2482 | -0.4% (t -0.83) | LLOYDSME |
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.3% | -1.71 | -0.4% | 619 | -0.9% (t -1.63) | AAVAS, ABREL, ACC, AFCONS, AMBUJACEM, AWL, BATAINDIA, BDL, DALBHARAT, EIDPARRY, ESCORTS, FIRSTCRY +37 |
| Close crosses below the 200-day average | avoid | -1.0% | -2.41 | +0.1% | 1692 | -0.5% (t -1.33) | ADANIPOWER, APOLLOTYRE, CANBK, CGCL, ELECON, ENDURANCE, GMRAIRPORT, GODREJIND, HBLENGINE, HINDPETRO, ICICIGI, INFY +9 |
| Close crosses above the 200-day average | avoid | -0.7% | -1.73 | +0.2% | 1790 | -0.4% (t -1.48) | SRF |
| 20-day EMA crosses above the 50-day EMA | avoid | -0.6% | -1.56 | -0.0% | 1195 | -0.3% (t -0.95) | DATAPATTNS, ENRIN |
| OBV crosses above its 20-day EMA | avoid | -0.3% | -1.6 | +0.7% | 6644 | -0.1% (t -1.07) | ADANIPORTS, APARINDS, APLAPOLLO, CONCORDBIO, IKS, NEULANDLAB, RBLBANK, SBICARD, SIEMENS, TATACOMM, TECHNOE, TVSMOTOR |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-02: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 473 Nifty 500 stocks, Dhan daily data 2015-11-05 to 2026-12-02. In-sample: before 2023-12-03. Out-of-sample: 2023-12-03 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.59% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 1.** Relative strength line crosses above its 50-day average

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 3.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3077 | +1.7% (t 4.31) | 1533 | +1.5% (t 2.51) | +2.3% | 0.518 | 0.006037 | **near** |
| Gap up 3%+ that holds into the close | 3124 | +0.1% (t 0.17) | 1588 | +0.9% (t 2.06) | +1.7% | 0.606 | 0.019699 | **near** |
| Narrowest range in 7 days | 82176 | +0.0% (t 1.38) | 40846 | +0.1% (t 1.75) | +0.5% | 0.477 | 0.040059 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10818 | +0.5% (t 1.96) | 6609 | +0.6% (t 1.64) | +1.0% | 0.52 | 0.050503 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3076 | +1.4% (t 3.87) | 1533 | +0.9% (t 1.45) | +1.7% | 0.502 | 0.073529 | **drop** |
| Close 15%+ below the 50-day average (stretched down) | 3792 | +0.0% (t 0.05) | 1798 | +1.2% (t 1.4) | +2.2% | 0.553 | 0.080757 | **drop** |
| New 52-week closing high | 15390 | +0.0% (t 0.01) | 8041 | +0.5% (t 1.37) | +0.8% | 0.52 | 0.085343 | **drop** |
| Within 3% of the 52-week high, first day | 14312 | +0.2% (t 0.73) | 7713 | +0.7% (t 1.35) | +1.0% | 0.526 | 0.088508 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3188 | +0.5% (t 1.52) | 1631 | +0.6% (t 1.35) | +1.4% | 0.525 | 0.088508 | **drop** |
| Factor: highest 10% 60-day volatility | 3078 | +0.8% (t 1.9) | 1533 | +0.9% (t 1.25) | +1.6% | 0.483 | 0.10565 | **drop** |
| New 52-week closing high on 1.5x average volume | 14642 | +0.3% (t 1.04) | 6727 | +0.8% (t 1.22) | +1.1% | 0.532 | 0.111232 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3655 | +0.3% (t 0.47) | 1782 | +0.9% (t 1.17) | +1.3% | 0.542 | 0.121 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14375 | -0.2% (t -1.54) | 6863 | +0.3% (t 1.15) | +0.6% | 0.487 | 0.125072 | **drop** |
| Up day on 2x the 50-day average volume | 41132 | +0.2% (t 1.14) | 18363 | +0.1% (t 1.06) | +0.6% | 0.477 | 0.144572 | **drop** |
| Down day on 3x the 50-day average volume | 7994 | -0.1% (t -0.61) | 3712 | +0.2% (t 0.99) | +0.8% | 0.478 | 0.161087 | **drop** |
| Close above the prior 100-day high | 12228 | +0.1% (t 0.32) | 6218 | +0.4% (t 0.91) | +0.6% | 0.508 | 0.181411 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13550 | +0.2% (t 0.67) | 6436 | +0.3% (t 0.91) | +0.5% | 0.493 | 0.181411 | **drop** |
| New 52-week closing low | 6023 | -0.1% (t -0.27) | 2987 | +0.5% (t 0.78) | +1.4% | 0.517 | 0.217695 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3077 | +0.1% (t 0.53) | 1533 | +0.3% (t 0.74) | +1.1% | 0.488 | 0.22965 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6730 | -0.0% (t -0.07) | 3234 | +0.2% (t 0.67) | +0.3% | 0.47 | 0.251429 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| MACD crosses below its signal line | 24313 | +0.0% (t 0.11) | 13269 | +0.1% (t 0.55) | +0.7% | 0.476 | 0.29116 | **drop** |
| Down 10%+ in 5 days | 7383 | +0.4% (t 1.16) | 3308 | +0.3% (t 0.52) | +1.4% | 0.537 | 0.301532 | **drop** |
| CCI(20) crosses above +100 | 32132 | +0.1% (t 0.8) | 15526 | +0.1% (t 0.46) | +0.4% | 0.486 | 0.322758 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 8943 | +0.3% (t 1.68) | 3893 | +0.1% (t 0.46) | +0.4% | 0.468 | 0.322758 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5018 | +0.0% (t 0.01) | 2333 | +0.1% (t 0.42) | +0.4% | 0.487 | 0.337243 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8475 | +0.3% (t 1.17) | 3632 | +0.1% (t 0.37) | +0.3% | 0.48 | 0.355691 | **drop** |
| Close above the prior 55-day high | 15542 | -0.1% (t -0.23) | 7777 | +0.1% (t 0.36) | +0.3% | 0.502 | 0.359424 | **drop** |
| Up 10%+ in 10 days | 17045 | +0.1% (t 0.69) | 8070 | +0.1% (t 0.32) | +0.4% | 0.498 | 0.374484 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1766 | -0.5% (t -1.05) | 848 | +0.2% (t 0.3) | +0.7% | 0.499 | 0.382089 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24533 | +0.1% (t 1.42) | 13201 | +0.0% (t 0.21) | +0.7% | 0.481 | 0.416834 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22371 | +0.0% (t 0.11) | 10214 | +0.0% (t 0.2) | +0.3% | 0.49 | 0.42074 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61140 | +0.3% (t 2.21) | 31793 | +0.0% (t 0.2) | +0.4% | 0.477 | 0.42074 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19041 | -0.0% (t -0.24) | 10164 | +0.0% (t 0.05) | +0.0% | 0.488 | 0.480061 | **drop** |
| Close above the prior 20-day high | 24667 | -0.2% (t -1.22) | 12283 | -0.0% (t -0.03) | +0.2% | 0.492 | 0.511966 | **drop** |
| Narrowest range in 4 days and an inside bar | 67643 | +0.1% (t 1.69) | 29066 | -0.0% (t -0.11) | +0.4% | 0.468 | 0.543795 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4640 | -0.3% (t -1.26) | 2192 | -0.0% (t -0.11) | +0.6% | 0.472 | 0.543795 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15753 | -0.1% (t -0.36) | 7489 | -0.0% (t -0.18) | +0.1% | 0.49 | 0.571424 | **drop** |
| Money Flow Index(14) under 20 | 6219 | -0.4% (t -1.37) | 3257 | -0.1% (t -0.2) | +0.6% | 0.481 | 0.57926 | **drop** |
| RSI(14) crosses back above 30 | 7224 | -0.3% (t -1.08) | 4238 | -0.1% (t -0.24) | +0.9% | 0.468 | 0.594835 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13506 | -0.1% (t -0.62) | 7007 | -0.0% (t -0.26) | +0.4% | 0.473 | 0.602568 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19635 | -0.1% (t -0.8) | 11024 | -0.1% (t -0.27) | +0.9% | 0.468 | 0.60642 | **drop** |
| Three down closes in a row above the 200-day average | 21542 | +0.6% (t 2.98) | 11007 | -0.1% (t -0.31) | +0.4% | 0.476 | 0.62172 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18708 | +0.1% (t 0.55) | 11096 | -0.0% (t -0.43) | +0.4% | 0.486 | 0.666402 | **drop** |
| TRIX(15) turns positive | 7453 | -0.0% (t -0.14) | 3624 | -0.1% (t -0.56) | -0.0% | 0.469 | 0.71226 | **drop** |
| Williams %R(14) crosses back above -80 | 38859 | -0.1% (t -0.66) | 22080 | -0.1% (t -0.75) | +0.8% | 0.475 | 0.773373 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1706 | -0.5% (t -1.42) | 1039 | -0.4% (t -0.82) | +0.3% | 0.443 | 0.793892 | **drop** |
| RSI(14) falls back below 70 | 13300 | +0.2% (t 0.99) | 5700 | -0.3% (t -0.87) | -0.1% | 0.498 | 0.80785 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5842 | -0.6% (t -2.46) | 2875 | -0.3% (t -0.89) | -0.1% | 0.476 | 0.813267 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13378 | +0.1% (t 0.34) | 5625 | -0.3% (t -0.91) | -0.1% | 0.5 | 0.818589 | **drop** |
| MACD crosses above zero | 10447 | +0.0% (t 0.04) | 5335 | -0.2% (t -0.96) | +0.2% | 0.47 | 0.831472 | **drop** |
| Close above the Ichimoku cloud, first day | 16028 | -0.2% (t -1.46) | 8157 | -0.2% (t -1.03) | +0.3% | 0.469 | 0.848495 | **drop** |
| Money Flow Index(14) crosses above 80 | 15321 | -0.1% (t -0.56) | 7162 | -0.2% (t -1.06) | -0.0% | 0.473 | 0.855428 | **drop** |
| Bullish engulfing candle after a down day | 22275 | -0.0% (t -0.16) | 12400 | -0.1% (t -1.06) | +0.4% | 0.468 | 0.855428 | **drop** |
| RSI(2) under 5 | 23087 | +0.3% (t 2.13) | 12525 | -0.2% (t -1.07) | +0.5% | 0.468 | 0.85769 | **drop** |
| Factor: lowest 10% 60-day volatility | 3078 | -0.5% (t -1.63) | 1533 | -0.6% (t -1.08) | +0.2% | 0.481 | 0.859929 | **drop** |
| Close crosses above the 20-day average | 36206 | +0.0% (t 0.22) | 18972 | -0.1% (t -1.1) | +0.6% | 0.479 | 0.864334 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15778 | -0.1% (t -0.66) | 9337 | -0.3% (t -1.1) | +0.7% | 0.482 | 0.864334 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15649 | +0.0% (t 0.34) | 7702 | -0.1% (t -1.17) | +0.2% | 0.467 | 0.879 | **drop** |
| MACD crosses above its signal line below zero | 13650 | +0.1% (t 0.43) | 7813 | -0.3% (t -1.28) | +0.4% | 0.463 | 0.899727 | **drop** |
| Close crosses below the 200-day average | 9549 | -0.4% (t -2.01) | 5383 | -0.4% (t -1.37) | +0.3% | 0.443 | 0.914657 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19858 | +0.5% (t 2.81) | 10552 | -0.5% (t -1.37) | +0.0% | 0.473 | 0.914657 | **drop** |
| Gap down 3%+ | 8150 | -0.6% (t -1.38) | 2894 | -0.7% (t -1.47) | -0.1% | 0.511 | 0.929219 | **drop** |
| Close back inside the lower Bollinger band | 15952 | -0.1% (t -0.57) | 9334 | -0.3% (t -1.48) | +0.7% | 0.471 | 0.930563 | **drop** |
| OBV at a 50-day high while price is not | 21882 | +0.0% (t 0.38) | 10886 | -0.2% (t -1.5) | +0.2% | 0.463 | 0.933193 | **drop** |
| Hammer after a 5-day decline | 9449 | -0.1% (t -0.71) | 6058 | -0.2% (t -1.53) | +0.7% | 0.482 | 0.936992 | **drop** |
| Close crosses above the 50-day average | 21295 | -0.2% (t -1.68) | 11326 | -0.2% (t -1.73) | +0.4% | 0.468 | 0.958185 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3077 | -0.8% (t -2.1) | 1533 | -0.7% (t -1.81) | +0.1% | 0.444 | 0.964852 | **drop** |
| CCI(20) crosses back above -100 | 27123 | -0.1% (t -1.24) | 16064 | -0.3% (t -1.92) | +0.5% | 0.472 | 0.972571 | **drop** |
| OBV crosses above its 20-day EMA | 35827 | -0.2% (t -2.19) | 18432 | -0.3% (t -1.94) | +0.4% | 0.473 | 0.97381 | **drop** |
| Parabolic SAR flips below price | 26751 | -0.1% (t -1.24) | 14455 | -0.2% (t -2.06) | +0.4% | 0.476 | 0.980301 | **drop** |
| Close crosses above the 200-day average | 9700 | -0.5% (t -2.96) | 5130 | -0.5% (t -2.25) | +0.1% | 0.461 | 0.987776 | **drop** |
| Close above a rising 200-day average, first day | 6438 | +0.0% (t 0.17) | 3499 | -0.7% (t -2.41) | -0.0% | 0.461 | 0.992024 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 16981 | +0.0% (t 0.07) | 8364 | -0.4% (t -2.62) | +0.1% | 0.466 | 0.995604 | **drop** |
| RSI(14) crosses above 50 | 34150 | -0.1% (t -0.65) | 17834 | -0.3% (t -2.71) | +0.4% | 0.472 | 0.996636 | **drop** |
| Supertrend(10, 3) turns up | 7590 | -0.5% (t -2.35) | 4168 | -0.5% (t -2.91) | -0.1% | 0.461 | 0.998193 | **drop** |
| Relative strength line crosses above its 50-day average | 23765 | -0.3% (t -2.8) | 11694 | -0.4% (t -3.71) | +0.1% | 0.466 | 0.000104 | **avoid** |
| 20-day rate of change turns positive | 30691 | +0.1% (t 1.43) | 15896 | +0.0% (t 0.0) | +0.6% | 0.477 | 0.5 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AZAD, BBOX, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DIVISLAB, ENGINERSIN, FINCABLES, GESHIP, GLAND, GRANULES, GVT&D, HFCL, HONASA, INOXINDIA, JINDALSAW, KIRLOSENG, LAURUSLABS, LENSKART, LLOYDSME, MCX, MOTHERSON and 19 more
- near: Narrowest range in 7 days: ABREL, ABSLAMC, ADANIENSOL, ADANIENT, ADANIGREEN, ANGELONE, ASAHIINDIA, ASTRAL, ATGL, AUROPHARMA, AVANTIFEED, AXISBANK, AZAD, BAJFINANCE, BEL, BEML, BLUESTARCO, CAMS, CANFINHOME, COFORGE, CROMPTON, DIXON, ELGIEQUIP, EMAMILTD, ETERNAL, FIRSTCRY, FSL, GLENMARK, GMRAIRPORT, GRAVITA and 35 more

## Every recommendation and what happened

The desk printed **916 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 92 (target 38, stop 54, time exit 0); open: 824.
- All plans, including open ones marked to the last close: average +0.1%, -0.1% vs the Nifty, 0.472 beat the Nifty, Rs -73,562 if every plan had been taken.
- Closed plans only: average +0.4%, Rs 3,528.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 432 | 58 | 25 / 33 / 0 | +0.4% | -0.4% | -5,413 |
| don55 | 135 | 12 | 2 / 10 / 0 | -0.8% | -0.4% | -25,801 |
| nr7 | 131 | 11 | 6 / 5 / 0 | +0.7% | +1.1% | -3,884 |
| hi52v | 73 | 3 | 0 / 3 / 0 | -0.3% | +0.5% | -19,136 |
| qdrop10 | 53 | 2 | 2 / 0 / 0 | -0.6% | -0.6% | -6,447 |
| volbreak | 38 | 2 | 1 / 1 / 0 | -1.3% | -1.1% | -8,747 |
| downtrend | 24 | 3 | 2 / 1 / 0 | +0.7% | -0.7% | 218 |
| qdrop | 20 | 1 | 0 / 1 / 0 | +2.9% | +3.0% | 2,888 |
| macd0 | 10 | 0 | 0 / 0 / 0 | -1.2% | +0.6% | -7,239 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 72 | +1.7% | 0.417 |
| rising | 384 | +0.5% | 0.471 |
| score0 | 180 | -0.1% | 0.422 |
| score2 | 371 | -0.7% | 0.404 |
| score4 | 223 | +0.4% | 0.498 |
| score6 | 110 | +1.7% | 0.545 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-02 | ZENTEC | don55 | 1936 | 1744 | 2224 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | ZENSARTECH | nr7 | 532 | 484 | 604 | 93 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | WIPRO | nr7 | 193.0 | 181.0 | 211.0 | 259 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | VOLTAS | flag | 1188 | 1092 | 1332 | 42 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | VIJAYA | flag | 1564 | 1446 | 1742 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | UCOBANK | nr7 | 24.7 | 23.15 | 27.05 | 2024 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | TRENT | hi52v | 3450 | 3215 | 3805 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | SUNTV | nr7 | 655 | 586 | 759 | 72 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | RUBICON | don55 | 1972 | 1700 | 2380 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | RADICO | nr7 | 4590 | 4195 | 5185 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | PTCIL | don55 | 26450 | 23950 | 30200 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | POLICYBZR | flag | 1200 | 1086 | 1372 | 41 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | PNB | flag | 149.75 | 140.5 | 163.75 | 333 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | PFOCUS | qdrop | 231.25 | 199.75 | 278.5 | 158 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | NYKAA | nr7 | 360.5 | 337.5 | 395.0 | 138 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | NUVAMA | nr7 | 1854 | 1700 | 2086 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | NAVINFLUOR | don55 | 10900 | 10125 | 12075 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | NAM-INDIA | qdrop10 | 952 | 845 | 1113 | 46 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | MFSL | flag | 1388 | 1294 | 1530 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | LTTS | nr7 | 4360 | 4055 | 4820 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | LEMONTREE | nr7 | 126.5 | 118.25 | 139.0 | 395 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | KPRMILL | nr7 | 1196 | 1110 | 1326 | 41 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | KOTAKBANK | nr7 | 519 | 493 | 558 | 96 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | KARURVYSYA | qdrop10 | 352.5 | 322.0 | 398.5 | 141 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | KALYANKJIL | hi52v | 711 | 639 | 819 | 69 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | JKCEMENT | flag | 5450 | 5110 | 5960 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | J&KBANK | qdrop10 | 148.5 | 131.5 | 174.0 | 294 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | ITC | flag | 303.5 | 289.0 | 325.5 | 164 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | INTELLECT | flag | 559 | 511 | 631 | 89 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | IIFL | qdrop | 553 | 490 | 648 | 79 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | IGIL | hi52v | 494.0 | 451.0 | 558.5 | 101 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | IEX | nr7 | 110.0 | 102.25 | 121.75 | 454 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | HEGAM | hi52v | 377.0 | 265.5 | 544.5 | 44 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | HAL | hi52v | 5460 | 5050 | 6080 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | GRAVITA | nr7 | 1494 | 1386 | 1656 | 33 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | GODREJCP | flag | 934 | 876 | 1021 | 53 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | GESHIP | don55 | 1662 | 1538 | 1848 | 30 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | FORCEMOT | don55 | 22725 | 20575 | 25950 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | DIXON | nr7 | 13175 | 12100 | 14800 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | DIVISLAB | don55 | 12450 | 11600 | 13725 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | DABUR | flag | 411.0 | 380.5 | 457.0 | 121 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | CROMPTON | nr7 | 211.75 | 198.5 | 231.75 | 236 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | COHANCE | flag | 486.0 | 449.0 | 541.5 | 102 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | CHENNPETRO | qdrop10 | 1270 | 1126 | 1486 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | CGCL | qdrop10 | 215.75 | 202.5 | 235.75 | 231 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | CANHLIFE | flag | 132.5 | 114.0 | 160.25 | 270 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | CANFINHOME | nr7 | 783 | 735 | 855 | 63 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | BOSCHLTD | hi52v | 53800 | 49700 | 60000 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | BELRISE | flag | 242.75 | 222.75 | 272.75 | 205 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | BEL | nr7 | 417.5 | 394.5 | 452.0 | 119 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | AXISBANK | nr7 | 1408 | 1342 | 1508 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | AMBER | flag | 6730 | 6160 | 7590 | 7 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | AETHER | hi52v | 1918 | 1654 | 2314 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | ABREL | flag | 1308 | 1208 | 1458 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | ABB | don55 | 7450 | 6930 | 8230 | 6 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | ZENTEC | don55 | 1910 | 1686 | 2246 | 22 | no | open | 1 | +1.3% | +2.2% | 452 |
| 2026-12-01 | WOCKPHARMA | hi52v | 2445 | 2125 | 2925 | 15 | no | open | 1 | -2.5% | -1.6% | -992 |
| 2026-12-01 | VIJAYA | nr7 | 1548 | 1424 | 1734 | 32 | no | open | 1 | +1.1% | +1.9% | 411 |
| 2026-12-01 | VBL | nr7 | 432.0 | 399.0 | 481.5 | 115 | no | open | 1 | -1.5% | -0.6% | -866 |
| 2026-12-01 | UNIONBANK | flag | 215.75 | 200.0 | 239.5 | 231 | no | open | 1 | -1.7% | -0.8% | -956 |
| 2026-12-01 | TATATECH | nr7 | 711 | 655 | 795 | 70 | no | open | 1 | -1.8% | -1.0% | -1,034 |
| 2026-12-01 | SUNDARMFIN | nr7 | 4260 | 3990 | 4665 | 11 | no | open | 1 | -2.1% | -1.3% | -1,110 |
| 2026-12-01 | SONACOMS | don55 | 942 | 883 | 1031 | 53 | no | open | 1 | -0.3% | +0.6% | -276 |
| 2026-12-01 | SHYAMMETL | hi52v | 1390 | 1286 | 1546 | 35 | no | open | 1 | -2.1% | -1.3% | -1,158 |
| 2026-12-01 | SBIN | nr7 | 1136 | 1058 | 1254 | 44 | no | open | 1 | -0.2% | +0.6% | -235 |
| 2026-12-01 | SARDAEN | nr7 | 475.0 | 435.5 | 534.5 | 105 | no | open | 1 | -0.1% | +0.8% | -156 |
| 2026-12-01 | RUBICON | don55 | 1948 | 1674 | 2360 | 18 | no | open | 1 | +1.2% | +2.1% | 342 |
| 2026-12-01 | RKFORGE | hi52v | 809 | 747 | 902 | 61 | no | open | 1 | -0.7% | +0.2% | -453 |
| 2026-12-01 | PVRINOX | nr7 | 1650 | 1526 | 1836 | 30 | no | open | 1 | +1.2% | +2.1% | 473 |
| 2026-12-01 | PTCIL | don55 | 26200 | 23500 | 30250 | 1 | no | open | 1 | +1.0% | +1.9% | 200 |
| 2026-12-01 | POWERINDIA | don55 | 33150 | 29750 | 38250 | 1 | no | open | 1 | -2.7% | -1.8% | -963 |
| 2026-12-01 | POLICYBZR | nr7 | 1190 | 1068 | 1374 | 40 | no | open | 1 | +0.9% | +1.8% | 309 |
| 2026-12-01 | PNBHOUSING | nr7 | 1180 | 1098 | 1304 | 42 | no | open | 1 | -1.7% | -0.8% | -964 |
| 2026-12-01 | PNB | flag | 150.25 | 140.5 | 165.0 | 332 | no | open | 1 | -0.3% | +0.6% | -264 |
| 2026-12-01 | PFC | nr7 | 330.5 | 300.5 | 375.5 | 151 | no | open | 1 | -2.6% | -1.7% | -1,408 |
| 2026-12-01 | PERSISTENT | nr7 | 6290 | 5810 | 7010 | 7 | no | open | 1 | -1.7% | -0.8% | -859 |
| 2026-12-01 | NUVOCO | nr7 | 363.0 | 341.5 | 395.5 | 137 | no | open | 1 | -1.5% | -0.6% | -850 |
| 2026-12-01 | MFSL | flag | 1412 | 1318 | 1554 | 35 | no | open | 1 | -1.8% | -0.9% | -998 |
| 2026-12-01 | MARICO | don55 | 943 | 887 | 1027 | 53 | no | open | 1 | -1.9% | -1.0% | -1,079 |
| 2026-12-01 | MANKIND | don55 | 2750 | 2585 | 3000 | 18 | no | open | 1 | -1.0% | -0.1% | -608 |

Full ledger: `journal/recommendations.json` (916 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-05 (out-of-sample from 2024-12-02, 498 stocks). 7 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 229 | +1.66% | +1.38% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1026 | +1.51% | +1.23% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 257 | +1.44% | +1.16% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | yes | 826 | +1.25% | +0.97% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | yes | no | 157 | +1.16% | +0.88% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2056 | +1.09% | +0.81% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 729 | +0.95% | +0.67% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2514 | +0.81% | +0.53% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1477 | +0.73% | +0.45% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 39 | +0.68% | +0.40% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3180 | +0.66% | +0.38% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2454 | +0.54% | +0.26% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1715 | +0.47% | +0.19% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1088 | +0.44% | +0.16% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 118 | +0.41% | +0.13% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6481 | +0.38% | +0.11% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1354 | +0.33% | +0.05% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 851 | +0.28% | +0.00% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1937 | +0.28% | -0.00% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2851 | +0.27% | -0.01% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3243 | +0.18% | -0.10% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 510 | +0.16% | -0.12% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9193 | +0.13% | -0.15% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1378 | +0.11% | -0.17% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1504 | +0.10% | -0.18% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 3025 | +0.10% | -0.18% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1430 | +0.09% | -0.19% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 884 | +0.06% | -0.21% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | yes | 1066 | -0.05% | -0.33% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-10-29 to 2026-12-01), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1465 | -0.21% | 42% | -5.32 | no | -38316 |
| 12:30 | 1465 | -0.11% | 40% | -4.33 | no | 25964 |
| 15:00 | 1465 | -0.11% | 42% | -8.2 | no | -25135 |

## Rule changes

- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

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

Back-test 2015-11-05 to 2026-12-02 on 484 stocks; out of sample from 2023-12-03. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

| Rule | Verdict | In-sample vs avg stock /month (t) | Out-of-sample vs avg stock (t) | OOS net vs Nifty /month | OOS a year | Nifty a year | OOS worst fall | Turnover |
|---|---|---|---|---|---|---|---|---|
| Momentum 12-1: top 30 by 12-month return, skipping the last month | LEANING | +1.98% (5.03) | +1.21% (1.8) | +1.87% | +29.5% | +6.2% | -30% | 29% |
| Risk-adjusted momentum (NSE Momentum 30 style): 6- and 12-month return divided by volatility | LEANING | +1.63% (4.14) | +0.85% (1.27) | +1.49% | +24.6% | +6.2% | -26% | 36% |
| Residual momentum: 12-1 month return left after the Nifty's move, divided by its own noise | LEANING | +1.28% (3.6) | +0.91% (1.7) | +1.55% | +25.8% | +6.2% | -27% | 33% |
| Closest to the 52-week high | DROP | +0.39% (1.02) | +0.03% (0.06) | +0.53% | +12.0% | +6.2% | -21% | 76% |
| Low volatility: lowest 1-year volatility | DROP | -0.62% (-1.58) | -0.76% (-1.29) | -0.03% | +5.8% | +6.2% | -15% | 9% |
| Low beta: least sensitive to the Nifty over 1 year | DROP | +0.16% (0.4) | -0.36% (-0.84) | +0.34% | +10.8% | +6.2% | -16% | 18% |
| Momentum + low volatility blend (average of the two scores) | DROP | +0.33% (0.88) | -0.35% (-0.69) | +0.30% | +9.6% | +6.2% | -19% | 32% |
| Momentum when the Nifty is above its 200-day average, low volatility when it is below | LEANING | +1.34% (3.15) | +0.19% (0.3) | +0.83% | +16.8% | +6.2% | -14% | 33% |
| 3-year losers (price-only value proxy, long-term reversal) | DROP | +1.07% (1.54) | -0.08% (-0.27) | +0.60% | +13.0% | +6.2% | -20% | 23% |

- Not tested: Value (cheap on book value or earnings): needs point-in-time fundamentals, which this repo does not store.
- Not tested: Quality (high ROE, low debt, steady earnings): needs point-in-time fundamentals, which this repo does not store.

### Factor picks, live record

| Formed | Rule | Names | Settled | Portfolio | Nifty | Net vs Nifty | P&L (Rs) |
|---|---|---|---|---|---|---|---|
| 2026-12-01 | mom12_1 (leaning) | 30 | open | n/a | n/a | n/a |  |
| 2026-12-01 | mom_nse (leaning) | 30 | open | n/a | n/a | n/a |  |
| 2026-12-01 | resid_mom (leaning) | 30 | open | n/a | n/a | n/a |  |
| 2026-12-01 | mom_trend (leaning) | 30 | open | n/a | n/a | n/a |  |

