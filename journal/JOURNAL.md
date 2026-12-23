# Evidence Desk journal

Last updated by the daily run: **23 Dec 2026 16:55 IST**, market data as of the close of **2026-12-23**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,526.0 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 1 for weak markets. Trade plans printed: 52, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1748 (894 closed, 854 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.5% | 2.73 | +2.1% | 3966 | +0.9% (t 1.65) | AEGISLOG, AEGISVOPAK, BELRISE, BOSCHLTD, COHANCE, POLYMED |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.4% | 2.72 | +2.0% | 2750 | +1.0% (t 1.93) | BOSCHLTD, ETERNAL, FLUOROCHEM, POLYMED, POONAWALLA, SAILIFE, SANSERA, URBANCO |
| Up 10%+ in 10 days | leaning | +0.8% | 2.52 | +1.3% | 3905 | +0.5% (t 2.22) | AEGISLOG, BOSCHLTD, DATAPATTNS, FORCEMOT, NEULANDLAB, PTCIL, SAILIFE, URBANCO |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.7% | 1.83 | +1.5% | 2928 | +0.7% (t 1.79) | BLS, BOSCHLTD, PETRONET |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.7% | -2.58 | -1.9% | 532 | -0.9% (t -1.37) | AAVAS, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BLS, BSOFT, CHOLAHLDNG, COCHINSHIP, ECLERX +37 |
| Close back inside the lower Bollinger band | avoid | -1.6% | -2.15 | -0.2% | 2457 | -0.3% (t -0.67) | ABCAPITAL, ACC, ADANIENT, AMBER, AMBUJACEM, ASIANPAINT, AWL, CAPLIPOINT, CEATLTD, CGCL, CLEAN, DABUR +41 |
| Factor: bottom 10% by last month's return (short-term reversal) | avoid | -1.3% | -1.72 | -1.6% | 532 | -0.0% (t -0.08) | ACC, ADANIENSOL, ADANIENT, ADANIGREEN, AFCONS, AMBUJACEM, APTUS, ATGL, BANDHANBNK, BSOFT, CHENNPETRO, CLEAN +37 |
| Close above a rising 200-day average, first day | avoid | -1.1% | -1.96 | -0.1% | 1232 | -0.1% (t -0.33) | ABBOTINDIA, CGCL, GODREJPROP, TDPOWERSYS |
| Close crosses below the 200-day average | avoid | -0.9% | -2.24 | +0.1% | 1739 | -0.4% (t -1.12) | BLUESTARCO, LICI, SAGILITY |
| Close crosses above the 200-day average | avoid | -0.7% | -1.69 | +0.2% | 1834 | -0.5% (t -1.81) | ABBOTINDIA, CEATLTD, CGCL, ECLERX, FORTIS, GODREJPROP, SJVN, TDPOWERSYS |
| 20-day EMA crosses above the 50-day EMA | avoid | -0.7% | -1.6 | -0.2% | 1229 | -0.3% (t -0.97) | ALKEM, TIMKEN |
| OBV crosses above its 20-day EMA | avoid | -0.4% | -1.87 | +0.6% | 6588 | -0.2% (t -1.77) | APLAPOLLO, ASIANPAINT, BAJFINANCE, CAMS, CEATLTD, CGCL, DLF, ESCORTS, ETERNAL, GODFRYPHLP, GRASIM, HINDZINC +20 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-23: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 475 Nifty 500 stocks, Dhan daily data 2015-11-26 to 2026-12-23. In-sample: before 2023-12-24. Out-of-sample: 2023-12-24 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.72% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 5.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3084 | +2.0% (t 4.91) | 1537 | +1.2% (t 2.16) | +1.7% | 0.505 | 0.015386 | **near** |
| Gap up 3%+ that holds into the close | 3128 | +0.1% (t 0.3) | 1596 | +0.9% (t 2.05) | +1.8% | 0.6 | 0.020182 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10904 | +0.6% (t 2.13) | 6488 | +0.7% (t 1.92) | +1.1% | 0.516 | 0.027429 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3746 | -0.0% (t -0.01) | 1841 | +1.5% (t 1.7) | +2.5% | 0.551 | 0.044565 | **drop** |
| MACD crosses below its signal line | 24580 | +0.1% (t 0.79) | 13124 | +0.2% (t 1.69) | +0.9% | 0.471 | 0.045514 | **near** |
| Narrowest range in 7 days | 82148 | +0.0% (t 1.13) | 41114 | +0.1% (t 1.66) | +0.6% | 0.473 | 0.048457 | **near** |
| New 52-week closing high | 15795 | -0.0% (t -0.07) | 7730 | +0.4% (t 1.27) | +0.8% | 0.516 | 0.102042 | **drop** |
| Factor: highest 10% 60-day volatility | 3085 | +0.9% (t 1.89) | 1537 | +0.7% (t 1.27) | +1.2% | 0.478 | 0.102042 | **drop** |
| Within 3% of the 52-week high, first day | 14689 | +0.2% (t 0.69) | 7431 | +0.4% (t 1.06) | +0.8% | 0.522 | 0.144572 | **drop** |
| Down 10%+ in 5 days | 7331 | +0.4% (t 1.12) | 3329 | +0.5% (t 1.03) | +1.6% | 0.533 | 0.151505 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61737 | +0.3% (t 2.34) | 31346 | +0.2% (t 1.02) | +0.6% | 0.472 | 0.153864 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3733 | +0.4% (t 0.55) | 1708 | +0.7% (t 0.99) | +1.3% | 0.532 | 0.161087 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3083 | +1.7% (t 4.58) | 1537 | +0.5% (t 0.91) | +1.0% | 0.487 | 0.181411 | **drop** |
| Three down closes in a row above the 200-day average | 21723 | +0.5% (t 2.92) | 10845 | +0.2% (t 0.89) | +0.7% | 0.472 | 0.186733 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8586 | +0.3% (t 1.1) | 3578 | +0.2% (t 0.86) | +0.6% | 0.477 | 0.194895 | **drop** |
| New 52-week closing high on 1.5x average volume | 15058 | +0.3% (t 1.16) | 6393 | +0.4% (t 0.8) | +0.8% | 0.525 | 0.211855 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 304 | -1.3% (t -0.76) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Down day on 3x the 50-day average volume | 8025 | -0.0% (t -0.07) | 3724 | +0.1% (t 0.65) | +0.8% | 0.472 | 0.257846 | **drop** |
| Close above the prior 100-day high | 12515 | +0.1% (t 0.38) | 6043 | +0.2% (t 0.64) | +0.6% | 0.502 | 0.261086 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5105 | -0.0% (t -0.18) | 2318 | +0.2% (t 0.62) | +0.6% | 0.487 | 0.267629 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14419 | -0.2% (t -1.17) | 6762 | +0.1% (t 0.59) | +0.6% | 0.483 | 0.277595 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13747 | +0.3% (t 1.48) | 6547 | +0.2% (t 0.58) | +0.5% | 0.485 | 0.280957 | **drop** |
| Up day on 2x the 50-day average volume | 41561 | +0.2% (t 1.15) | 18290 | +0.1% (t 0.56) | +0.6% | 0.469 | 0.28774 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3084 | +0.5% (t 1.32) | 1537 | +0.2% (t 0.55) | +0.7% | 0.489 | 0.29116 | **drop** |
| Up 10%+ in 10 days | 17196 | +0.1% (t 0.55) | 8215 | +0.1% (t 0.45) | +0.5% | 0.489 | 0.326355 | **drop** |
| New 52-week closing low | 5975 | -0.2% (t -0.39) | 3026 | +0.2% (t 0.26) | +1.1% | 0.512 | 0.397432 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3313 | +0.2% (t 0.76) | 1587 | +0.1% (t 0.24) | +0.6% | 0.497 | 0.405165 | **drop** |
| Close above the prior 55-day high | 15881 | -0.0% (t -0.16) | 7614 | +0.1% (t 0.23) | +0.4% | 0.498 | 0.409046 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24448 | +0.1% (t 1.52) | 13266 | +0.0% (t 0.15) | +0.7% | 0.477 | 0.440382 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 9065 | +0.3% (t 1.8) | 3817 | +0.0% (t 0.02) | +0.4% | 0.458 | 0.492022 | **drop** |
| CCI(20) crosses above +100 | 32489 | +0.1% (t 0.85) | 15545 | -0.0% (t -0.03) | +0.4% | 0.479 | 0.511966 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6848 | -0.1% (t -0.4) | 3190 | -0.0% (t -0.04) | +0.2% | 0.465 | 0.515953 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1770 | -0.4% (t -0.9) | 850 | -0.0% (t -0.06) | +0.5% | 0.496 | 0.523922 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 16096 | -0.0% (t -0.05) | 7401 | -0.0% (t -0.1) | +0.2% | 0.482 | 0.539828 | **drop** |
| RSI(14) crosses back above 30 | 7068 | -0.3% (t -1.06) | 4274 | -0.1% (t -0.12) | +0.8% | 0.466 | 0.547758 | **drop** |
| Narrowest range in 4 days and an inside bar | 67604 | +0.1% (t 1.44) | 29073 | -0.0% (t -0.14) | +0.5% | 0.465 | 0.55567 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22711 | +0.0% (t 0.12) | 10111 | -0.0% (t -0.15) | +0.3% | 0.482 | 0.559618 | **drop** |
| Close above the prior 20-day high | 25108 | -0.2% (t -1.11) | 12258 | -0.1% (t -0.25) | +0.3% | 0.484 | 0.598706 | **drop** |
| RSI(14) falls back below 70 | 13643 | +0.2% (t 0.69) | 5489 | -0.1% (t -0.34) | +0.2% | 0.484 | 0.633072 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18879 | +0.0% (t 0.21) | 11144 | -0.0% (t -0.41) | +0.5% | 0.481 | 0.659097 | **drop** |
| Money Flow Index(14) under 20 | 6164 | -0.2% (t -1.03) | 3274 | -0.2% (t -0.49) | +0.6% | 0.477 | 0.687933 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4642 | -0.2% (t -0.79) | 2309 | -0.2% (t -0.64) | +0.5% | 0.453 | 0.738914 | **drop** |
| MACD crosses above zero | 10454 | -0.0% (t -0.02) | 5518 | -0.1% (t -0.7) | +0.3% | 0.463 | 0.758036 | **drop** |
| RSI(2) under 10 while above the 200-day average | 20029 | +0.4% (t 2.52) | 10384 | -0.1% (t -0.71) | +0.5% | 0.469 | 0.761148 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19569 | -0.1% (t -1.04) | 11050 | -0.2% (t -0.71) | +0.9% | 0.465 | 0.761148 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19365 | -0.1% (t -0.59) | 10238 | -0.1% (t -0.71) | -0.0% | 0.481 | 0.761148 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13684 | +0.1% (t 0.64) | 5463 | -0.3% (t -0.75) | +0.0% | 0.491 | 0.773373 | **drop** |
| OBV at a 50-day high while price is not | 22068 | +0.1% (t 0.52) | 10931 | -0.1% (t -0.76) | +0.4% | 0.456 | 0.776373 | **drop** |
| Factor: lowest 10% 60-day volatility | 3085 | -0.7% (t -2.1) | 1537 | -0.4% (t -0.77) | +0.1% | 0.465 | 0.77935 | **drop** |
| TRIX(15) turns positive | 7512 | +0.0% (t 0.19) | 3770 | -0.3% (t -0.91) | -0.0% | 0.465 | 0.818589 | **drop** |
| RSI(2) under 5 | 23081 | +0.2% (t 1.54) | 12568 | -0.2% (t -0.91) | +0.7% | 0.466 | 0.818589 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1688 | -0.5% (t -1.58) | 1066 | -0.4% (t -0.93) | +0.4% | 0.442 | 0.823814 | **drop** |
| Gap down 3%+ | 8156 | -0.4% (t -1.06) | 2931 | -0.5% (t -1.04) | +0.3% | 0.506 | 0.85083 | **drop** |
| Williams %R(14) crosses back above -80 | 38836 | -0.0% (t -0.49) | 22048 | -0.2% (t -1.06) | +0.8% | 0.472 | 0.855428 | **drop** |
| Bullish engulfing candle after a down day | 22322 | -0.0% (t -0.59) | 12605 | -0.1% (t -1.12) | +0.5% | 0.462 | 0.868643 | **drop** |
| 20-day rate of change turns positive | 30722 | +0.1% (t 1.45) | 16180 | -0.1% (t -1.15) | +0.5% | 0.471 | 0.874928 | **drop** |
| MACD crosses above its signal line below zero | 13448 | +0.0% (t 0.16) | 7998 | -0.3% (t -1.22) | +0.5% | 0.459 | 0.888768 | **drop** |
| Close crosses below the 200-day average | 9492 | -0.3% (t -2.15) | 5475 | -0.3% (t -1.27) | +0.4% | 0.442 | 0.897958 | **drop** |
| Money Flow Index(14) crosses above 80 | 15557 | -0.1% (t -0.43) | 7149 | -0.3% (t -1.3) | +0.0% | 0.467 | 0.9032 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15739 | -0.1% (t -0.42) | 9337 | -0.5% (t -1.34) | +0.6% | 0.481 | 0.909877 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15613 | +0.0% (t 0.29) | 7961 | -0.2% (t -1.37) | +0.2% | 0.46 | 0.914657 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5883 | -0.5% (t -2.28) | 2963 | -0.4% (t -1.41) | -0.1% | 0.471 | 0.92073 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13501 | -0.0% (t -0.25) | 7210 | -0.3% (t -1.45) | +0.2% | 0.465 | 0.926471 | **drop** |
| Close crosses above the 20-day average | 36232 | +0.0% (t 0.31) | 19121 | -0.1% (t -1.51) | +0.6% | 0.474 | 0.934478 | **drop** |
| Close back inside the lower Bollinger band | 15740 | -0.0% (t -0.27) | 9333 | -0.5% (t -1.52) | +0.6% | 0.47 | 0.935745 | **drop** |
| Close crosses above the 50-day average | 21296 | -0.2% (t -1.77) | 11561 | -0.3% (t -1.8) | +0.4% | 0.463 | 0.96407 | **drop** |
| Hammer after a 5-day decline | 9442 | +0.0% (t 0.01) | 6082 | -0.4% (t -1.81) | +0.6% | 0.481 | 0.964852 | **drop** |
| Close above the Ichimoku cloud, first day | 16092 | -0.2% (t -1.5) | 8256 | -0.3% (t -1.82) | +0.3% | 0.464 | 0.96562 | **drop** |
| CCI(20) crosses back above -100 | 26899 | -0.1% (t -1.13) | 16121 | -0.3% (t -1.86) | +0.6% | 0.47 | 0.968557 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17104 | -0.0% (t -0.21) | 8350 | -0.5% (t -1.88) | +0.1% | 0.462 | 0.969946 | **drop** |
| OBV crosses above its 20-day EMA | 35781 | -0.2% (t -3.12) | 18597 | -0.2% (t -1.91) | +0.5% | 0.468 | 0.971933 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3084 | -0.5% (t -0.97) | 1537 | -0.8% (t -1.93) | -0.3% | 0.429 | 0.973197 | **drop** |
| Close above a rising 200-day average, first day | 6379 | -0.1% (t -0.42) | 3560 | -0.7% (t -2.09) | +0.1% | 0.459 | 0.981691 | **drop** |
| Close crosses above the 200-day average | 9639 | -0.5% (t -3.42) | 5277 | -0.5% (t -2.1) | +0.2% | 0.458 | 0.982136 | **drop** |
| Parabolic SAR flips below price | 26814 | -0.1% (t -1.05) | 14467 | -0.2% (t -2.15) | +0.5% | 0.47 | 0.984222 | **drop** |
| RSI(14) crosses above 50 | 34165 | -0.1% (t -0.79) | 18061 | -0.3% (t -2.68) | +0.4% | 0.466 | 0.996319 | **drop** |
| Supertrend(10, 3) turns up | 7636 | -0.4% (t -2.11) | 4318 | -0.6% (t -2.92) | -0.1% | 0.451 | 0.99825 | **drop** |
| Relative strength line crosses above its 50-day average | 23834 | -0.3% (t -2.62) | 11646 | -0.3% (t -3.15) | +0.2% | 0.463 | 0.999184 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, BBOX, BELRISE, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DATAPATTNS, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GABRIEL, GLAND, GROWW, HFCL, HONASA, INOXINDIA, KARURVYSYA, LAURUSLABS, LENSKART and 19 more
- near: Narrowest range in 7 days: ABREL, ABSLAMC, ADANIPOWER, AETHER, AMBER, ANANDRATHI, APLAPOLLO, ASAHIINDIA, ASHOKLEY, ATHERENERG, BAJAJ-AUTO, BALKRISIND, BANDHANBNK, BANKINDIA, BDL, BEML, BRITANNIA, CAPLIPOINT, CARBORUNIV, CDSL, CESC, CHAMBLFERT, CHENNPETRO, CHOLAHLDNG, CLEAN, COCHINSHIP, CRAFTSMAN, CREDITACC, CRISIL, CUMMINSIND and 91 more
- near: Relative strength line vs Nifty at a 1-year high: BOSCHLTD, ETERNAL, FLUOROCHEM, POLYMED, POONAWALLA, SAILIFE, SANSERA, URBANCO
- near: MACD crosses below its signal line: ATUL, BAJAJHFL, CARBORUNIV, CARTRADE, CGPOWER, COROMANDEL, DEEPAKNTR, DOMS, HEXT, HONAUT, HUDCO, KEI, LTFOODS, MAXHEALTH, NESTLEIND, TORNTPHARM
- near: Gap up 3%+ that holds into the close: CGCL

## Every recommendation and what happened

The desk printed **1748 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 894 (target 190, stop 433, time exit 271); open: 854.
- All plans, including open ones marked to the last close: average -0.4%, -0.1% vs the Nifty, 0.465 beat the Nifty, Rs -477,034 if every plan had been taken.
- Closed plans only: average -1.2%, Rs -529,889.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 642 | 430 | 102 / 149 / 179 | +0.4% | +0.0% | 4,942 |
| nr7 | 352 | 125 | 34 / 81 / 10 | -0.7% | +0.0% | -179,879 |
| don55 | 301 | 146 | 28 / 89 / 29 | -0.7% | +0.1% | -93,984 |
| hi52v | 184 | 65 | 6 / 48 / 11 | -1.0% | -0.2% | -67,702 |
| qdrop10 | 122 | 45 | 6 / 28 / 11 | -2.0% | -1.4% | -84,641 |
| volbreak | 49 | 31 | 6 / 16 / 9 | -1.0% | -0.7% | -5,860 |
| macd0 | 42 | 13 | 4 / 9 / 0 | -1.2% | +0.1% | -27,794 |
| downtrend | 24 | 24 | 4 / 2 / 18 | +1.1% | -0.3% | 1,304 |
| qdrop | 24 | 14 | 0 / 10 / 4 | -3.1% | -2.5% | -24,130 |
| rsnew | 8 | 1 | 0 / 1 / 0 | +0.6% | +0.9% | 710 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 145 | -1.5% | 0.421 |
| rising | 990 | +0.1% | 0.506 |
| score0 | 307 | -1.8% | 0.306 |
| score2 | 525 | -1.0% | 0.377 |
| score4 | 323 | -0.0% | 0.474 |
| score6 | 159 | +1.3% | 0.516 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-23 | UNOMINDA | nr7 | 1342 | 1244 | 1490 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | TATACHEM | nr7 | 646 | 607 | 705 | 77 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | SWIGGY | flag | 206.75 | 182.5 | 243.25 | 206 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | SWANCORP | nr7 | 263.0 | 239.0 | 299.0 | 190 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | SONACOMS | nr7 | 979 | 916 | 1074 | 51 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | SOLARINDS | nr7 | 19575 | 18425 | 21300 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | SJVN | don55 | 67.6 | 55.1 | 86.4 | 400 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | SAILIFE | flag | 2220 | 1975 | 2590 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | RKFORGE | flag | 888 | 812 | 1002 | 56 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | PWL | macd0 | 147.5 | 128.25 | 176.5 | 259 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | PRIVISCL | nr7 | 4155 | 3820 | 4660 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | POLYMED | hi52v | 2000 | 1815 | 2280 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | NEULANDLAB | don55 | 23875 | 21150 | 27975 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | MINDACORP | flag | 814 | 751 | 909 | 61 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | MCX | nr7 | 3995 | 3675 | 4475 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | MAZDOCK | nr7 | 1896 | 1752 | 2112 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | LAURUSLABS | don55 | 2880 | 2640 | 3240 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | INDUSINDBK | nr7 | 993 | 936 | 1079 | 50 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | INDHOTEL | nr7 | 885 | 836 | 959 | 56 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | IIFL | qdrop10 | 469.0 | 402.5 | 569.0 | 75 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | HINDPETRO | nr7 | 391.0 | 366.0 | 428.5 | 127 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | HEGAM | qdrop10 | 330.0 | 283.0 | 400.5 | 106 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | HDFCLIFE | nr7 | 587 | 558 | 631 | 85 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | HDFCAMC | nr7 | 2670 | 2505 | 2920 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | GRSE | nr7 | 2175 | 1970 | 2485 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | GODREJIND | nr7 | 1056 | 980 | 1170 | 47 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | GLENMARK | nr7 | 3330 | 3125 | 3640 | 15 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | FORTIS | flag | 906 | 844 | 999 | 55 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | ENDURANCE | flag | 2910 | 2715 | 3205 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | EMAMILTD | nr7 | 408.0 | 385.5 | 442.0 | 122 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | EIHOTEL | nr7 | 351.0 | 321.5 | 395.5 | 142 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | EICHERMOT | nr7 | 8400 | 8020 | 8970 | 5 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | DATAPATTNS | flag | 5220 | 4730 | 5960 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | CYIENT | don55 | 1524 | 1406 | 1702 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | CUPID | qdrop10 | 408.0 | 350.0 | 495.0 | 86 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | CRAFTSMAN | flag | 13275 | 12200 | 14900 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | COHANCE | hi52v | 600 | 540 | 690 | 83 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | CDSL | nr7 | 1380 | 1288 | 1518 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | BOSCHLTD | hi52v | 3270 | 2865 | 3880 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | BIOCON | flag | 427.5 | 403.5 | 463.5 | 116 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | BEML | nr7 | 2430 | 2185 | 2800 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | BELRISE | hi52v | 285.0 | 252.5 | 334.0 | 153 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | BDL | nr7 | 1124 | 1036 | 1256 | 44 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | BALKRISIND | nr7 | 2320 | 2175 | 2540 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | ATHERENERG | nr7 | 2160 | 1920 | 2520 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | ASTERDM | flag | 860 | 794 | 959 | 58 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | ASAHIINDIA | nr7 | 1170 | 1088 | 1294 | 42 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | ANANDRATHI | nr7 | 2500 | 2350 | 2725 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | AETHER | nr7 | 2015 | 1870 | 2235 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | AEGISVOPAK | hi52v | 320.0 | 294.0 | 359.0 | 156 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | AEGISLOG | hi52v | 1574 | 1364 | 1890 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-23 | ACUTAAS | don55 | 4525 | 4135 | 5110 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | WELSPUNLIV | qdrop10 | 261.0 | 222.0 | 319.5 | 128 | no | open | 1 | +4.5% | +4.2% | 1,408 |
| 2026-12-22 | TRENT | nr7 | 3225 | 3005 | 3555 | 15 | no | open | 1 | -0.7% | -0.9% | -443 |
| 2026-12-22 | TITAN | macd0 | 4800 | 4555 | 5170 | 10 | no | open | 1 | +0.9% | +0.7% | 330 |
| 2026-12-22 | TDPOWERSYS | qdrop10 | 611 | 552 | 700 | 81 | no | open | 1 | +4.0% | +3.7% | 1,832 |
| 2026-12-22 | STARHEALTH | hi52v | 637 | 604 | 687 | 78 | no | open | 1 | -0.2% | -0.4% | -210 |
| 2026-12-22 | SJVN | don55 | 63.8 | 52.1 | 81.4 | 427 | no | open | 1 | +6.0% | +5.8% | 1,567 |
| 2026-12-22 | SCHNEIDER | qdrop10 | 1032 | 936 | 1176 | 48 | no | open | 1 | +1.7% | +1.5% | 721 |
| 2026-12-22 | SAILIFE | flag | 2120 | 1945 | 2385 | 23 | no | open | 1 | +4.6% | +4.4% | 2,130 |
| 2026-12-22 | RKFORGE | flag | 882 | 801 | 1004 | 56 | no | open | 1 | +0.7% | +0.5% | 229 |
| 2026-12-22 | RAINBOW | nr7 | 1316 | 1232 | 1442 | 37 | no | open | 1 | -0.5% | -0.7% | -344 |
| 2026-12-22 | RADICO | qdrop10 | 4240 | 3915 | 4730 | 11 | no | open | 1 | +1.7% | +1.4% | 663 |
| 2026-12-22 | POLYMED | hi52v | 1928 | 1756 | 2186 | 25 | no | open | 1 | +3.8% | +3.6% | 1,712 |
| 2026-12-22 | NAVINFLUOR | flag | 11625 | 10750 | 12950 | 4 | no | open | 1 | +1.3% | +1.1% | 496 |
| 2026-12-22 | MINDACORP | flag | 816 | 752 | 912 | 61 | no | open | 1 | -0.2% | -0.4% | -222 |
| 2026-12-22 | MAXHEALTH | nr7 | 1130 | 1052 | 1248 | 44 | no | open | 1 | -1.9% | -2.1% | -1,048 |
| 2026-12-22 | MANAPPURAM | qdrop10 | 239.0 | 215.25 | 274.75 | 209 | no | open | 1 | +7.8% | +7.6% | 3,773 |
| 2026-12-22 | LTTS | don55 | 4710 | 4400 | 5175 | 10 | no | open | 1 | -0.3% | -0.6% | -277 |
| 2026-12-22 | LAURUSLABS | hi52v | 2860 | 2605 | 3245 | 17 | no | open | 1 | +0.7% | +0.5% | 241 |
| 2026-12-22 | IIFL | qdrop10 | 444.0 | 353.5 | 580.0 | 55 | no | open | 1 | +5.7% | +5.4% | 1,328 |
| 2026-12-22 | HAL | rsnew | 5750 | 5350 | 6350 | 8 | no | open | 1 | -0.4% | -0.6% | -299 |
| 2026-12-22 | GLENMARK | hi52v | 3330 | 3120 | 3645 | 15 | no | open | 1 | -0.0% | -0.3% | -135 |
| 2026-12-22 | FORCEMOT | hi52v | 26300 | 23950 | 29850 | 1 | no | open | 1 | +1.6% | +1.4% | 354 |
| 2026-12-22 | ENGINERSIN | hi52v | 327.5 | 293.0 | 379.5 | 144 | no | open | 1 | -0.9% | -1.1% | -521 |
| 2026-12-22 | ENDURANCE | flag | 2920 | 2715 | 3230 | 17 | no | open | 1 | -0.3% | -0.6% | -284 |
| 2026-12-22 | EMAMILTD | nr7 | 410.0 | 387.0 | 444.5 | 121 | no | open | 1 | -0.5% | -0.7% | -360 |
| 2026-12-22 | CYIENT | don55 | 1494 | 1378 | 1668 | 33 | no | open | 1 | +1.9% | +1.7% | 837 |
| 2026-12-22 | CUPID | qdrop10 | 403.0 | 333.0 | 508.0 | 71 | no | open | 1 | +1.3% | +1.1% | 301 |
| 2026-12-22 | CUB | qdrop10 | 193.75 | 174.0 | 223.5 | 253 | no | open | 1 | +2.2% | +2.0% | 955 |

Full ledger: `journal/recommendations.json` (1748 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-26 (out-of-sample from 2024-12-23, 497 stocks). 7 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 240 | +1.47% | +1.41% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 224 | +1.26% | +1.20% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1006 | +1.26% | +1.20% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 805 | +1.24% | +1.18% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2114 | +0.92% | +0.85% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 744 | +0.84% | +0.77% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 167 | +0.68% | +0.61% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2559 | +0.63% | +0.57% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3119 | +0.62% | +0.56% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1475 | +0.62% | +0.56% | 0.434 | no |
| MACD crosses above its signal line while above zero | yes | no | 1699 | +0.40% | +0.33% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2510 | +0.35% | +0.28% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1073 | +0.30% | +0.24% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1345 | +0.28% | +0.22% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1870 | +0.27% | +0.20% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6521 | +0.21% | +0.15% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3138 | +0.18% | +0.11% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 864 | +0.17% | +0.10% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2851 | +0.16% | +0.10% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 2938 | +0.10% | +0.03% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9176 | +0.09% | +0.03% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 861 | +0.01% | -0.05% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 530 | -0.01% | -0.07% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1419 | -0.02% | -0.09% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1471 | -0.04% | -0.10% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 112 | -0.06% | -0.12% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1060 | -0.16% | -0.22% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1396 | -0.18% | -0.24% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 49 | -0.39% | -0.45% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-20 to 2026-12-22), 490 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1476 | -0.14% | 39% | -3.67 | no | -62790 |
| 12:30 | 1476 | -0.00% | 46% | -0.03 | no | 31428 |
| 15:00 | 1476 | -0.08% | 39% | -6.53 | no | -12968 |

## Rule changes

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

Back-test 2015-11-26 to 2026-12-23 on 487 stocks; out of sample from 2023-12-24. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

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

