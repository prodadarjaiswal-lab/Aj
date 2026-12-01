# Evidence Desk journal

Last updated by the daily run: **01 Dec 2026 16:56 IST**, market data as of the close of **2026-12-01**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,893.2 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 3 for weak markets. Trade plans printed: 67, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 861 (67 closed, 794 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.82 | +2.2% | 4344 | +0.9% (t 1.66) | BAJAJHLDNG, BOSCHLTD, GLENMARK, HAL, HEGAM, IGIL, JYOTICNC, MAHABANK, RKFORGE, SHYAMMETL, WOCKPHARMA |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.2% | 2.38 | +1.8% | 2886 | +1.0% (t 1.85) | ANGELONE, BEML, CUPID, GLENMARK, HEGAM, KOTAKBANK, NAVINFLUOR |
| Up 10%+ in 10 days | leaning | +0.9% | 2.99 | +1.4% | 3967 | +0.6% (t 2.36) | AETHER, AFCONS, ANTHEM, BOSCHLTD, CYIENT, ESCORTS, FORCEMOT, GLENMARK, HAL, HEGAM, LAURUSLABS, MTARTECH +6 |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.16 | +1.7% | 3055 | +0.6% (t 1.53) | ACE, BBOX, BLUESTARCO, CPPLUS, EIHOTEL, GESHIP, HEGAM, LEMONTREE, MAHABANK, MOTILALOFS, WOCKPHARMA |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.56 | +1.2% | 8357 | +0.6% (t 2.78) | ADANIENSOL, AFCONS, BAJAJHLDNG, BOSCHLTD, CARBORUNIV, CCL, DATAPATTNS, EIHOTEL, ESCORTS, HAL, HEGAM, IGIL +17 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.5% | -1.77 | -0.7% | 619 | -0.7% (t -1.26) | AAVAS, ABREL, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BDL, BLS, COCHINSHIP, DALBHARAT +37 |
| Close back inside the lower Bollinger band | avoid | -1.3% | -2.03 | +0.1% | 2482 | -0.4% (t -0.83) | ADANIENSOL, JSWENERGY, ONESOURCE |
| Close crosses below the 200-day average | avoid | -1.0% | -2.41 | +0.1% | 1692 | -0.5% (t -1.33) | ADANIGREEN, AUBANK, BAJAJ-AUTO, BAJAJFINSV, CAMS, COROMANDEL, SRF |
| Close crosses above the 200-day average | avoid | -0.7% | -1.73 | +0.2% | 1790 | -0.4% (t -1.48) | BEL, ELECON, HBLENGINE, IOC, MTARTECH, OFSS, TATACHEM, TATAINVEST |
| 20-day EMA crosses above the 50-day EMA | avoid | -0.6% | -1.56 | -0.0% | 1195 | -0.3% (t -0.95) | ENDURANCE, JSL, POWERINDIA |
| OBV crosses above its 20-day EMA | avoid | -0.3% | -1.6 | +0.7% | 6644 | -0.1% (t -1.07) | AARTIIND, AFCONS, BERGEPAINT, BRITANNIA, CGPOWER, COALINDIA, CROMPTON, DRREDDY, ECLERX, EIDPARRY, HBLENGINE, HDFCAMC +18 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-01: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 473 Nifty 500 stocks, Dhan daily data 2015-11-04 to 2026-12-01. In-sample: before 2023-12-02. Out-of-sample: 2023-12-02 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.62% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 1.** Relative strength line crosses above its 50-day average

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 4.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3076 | +1.7% (t 3.92) | 1533 | +1.2% (t 2.4) | +2.0% | 0.498 | 0.008198 | **near** |
| Gap up 3%+ that holds into the close | 3125 | +0.1% (t 0.15) | 1582 | +0.9% (t 2.02) | +1.8% | 0.607 | 0.021692 | **near** |
| MACD crosses below its signal line | 24336 | +0.0% (t 0.28) | 13263 | +0.2% (t 1.8) | +0.9% | 0.476 | 0.03593 | **near** |
| Down 10%+ in 5 days | 7457 | +0.4% (t 1.13) | 3303 | +0.7% (t 1.69) | +1.9% | 0.538 | 0.045514 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10830 | +0.5% (t 1.95) | 6609 | +0.6% (t 1.64) | +1.0% | 0.52 | 0.050503 | **drop** |
| Close 15%+ below the 50-day average (stretched down) | 3827 | +0.0% (t 0.05) | 1794 | +1.4% (t 1.58) | +2.6% | 0.554 | 0.057053 | **drop** |
| Factor: highest 10% 60-day volatility | 3077 | +1.0% (t 2.24) | 1533 | +0.9% (t 1.42) | +1.7% | 0.471 | 0.077804 | **drop** |
| Narrowest range in 7 days | 82181 | +0.0% (t 1.39) | 40789 | +0.1% (t 1.41) | +0.6% | 0.477 | 0.07927 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3075 | +1.3% (t 3.39) | 1533 | +0.9% (t 1.38) | +1.7% | 0.493 | 0.083793 | **drop** |
| New 52-week closing high | 15390 | +0.0% (t 0.02) | 8037 | +0.4% (t 1.11) | +0.8% | 0.52 | 0.1335 | **drop** |
| Up day on 2x the 50-day average volume | 41145 | +0.2% (t 1.11) | 18316 | +0.2% (t 1.09) | +0.7% | 0.478 | 0.137857 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3655 | +0.3% (t 0.47) | 1780 | +0.7% (t 0.97) | +1.3% | 0.542 | 0.166023 | **drop** |
| Down day on 3x the 50-day average volume | 8015 | -0.1% (t -0.64) | 3706 | +0.2% (t 0.95) | +0.9% | 0.478 | 0.171056 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3212 | +0.3% (t 0.8) | 1598 | +0.4% (t 0.92) | +1.2% | 0.511 | 0.178786 | **drop** |
| Within 3% of the 52-week high, first day | 14313 | +0.2% (t 0.73) | 7712 | +0.3% (t 0.88) | +0.8% | 0.526 | 0.18943 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14383 | -0.2% (t -1.56) | 6853 | +0.2% (t 0.79) | +0.6% | 0.487 | 0.214764 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3076 | +0.2% (t 0.68) | 1533 | +0.3% (t 0.74) | +1.1% | 0.485 | 0.22965 | **drop** |
| New 52-week closing high on 1.5x average volume | 14643 | +0.3% (t 1.04) | 6725 | +0.4% (t 0.72) | +0.8% | 0.532 | 0.235762 | **drop** |
| Up 10%+ in 10 days | 17046 | +0.1% (t 0.68) | 8066 | +0.2% (t 0.69) | +0.6% | 0.498 | 0.245097 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 8943 | +0.3% (t 1.68) | 3885 | +0.1% (t 0.54) | +0.5% | 0.467 | 0.294599 | **drop** |
| Close above the prior 100-day high | 12228 | +0.1% (t 0.32) | 6216 | +0.2% (t 0.54) | +0.5% | 0.508 | 0.294599 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5018 | +0.0% (t 0.01) | 2330 | +0.1% (t 0.49) | +0.5% | 0.487 | 0.312067 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24537 | +0.1% (t 1.41) | 13154 | +0.1% (t 0.48) | +0.8% | 0.482 | 0.315614 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13550 | +0.2% (t 0.67) | 6433 | +0.1% (t 0.41) | +0.4% | 0.493 | 0.340903 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61167 | +0.3% (t 2.2) | 31784 | +0.1% (t 0.4) | +0.5% | 0.477 | 0.344578 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8475 | +0.3% (t 1.17) | 3630 | +0.1% (t 0.35) | +0.5% | 0.48 | 0.363169 | **drop** |
| New 52-week closing low | 6030 | -0.2% (t -0.29) | 2983 | +0.2% (t 0.33) | +1.2% | 0.516 | 0.3707 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1766 | -0.5% (t -1.05) | 848 | +0.2% (t 0.3) | +0.7% | 0.499 | 0.382089 | **drop** |
| Close above the prior 55-day high | 15542 | -0.1% (t -0.23) | 7774 | +0.1% (t 0.21) | +0.4% | 0.502 | 0.416834 | **drop** |
| Three down closes in a row above the 200-day average | 21547 | +0.6% (t 2.98) | 11003 | +0.0% (t 0.2) | +0.6% | 0.476 | 0.42074 | **drop** |
| CCI(20) crosses above +100 | 32133 | +0.1% (t 0.78) | 15493 | +0.0% (t 0.15) | +0.5% | 0.486 | 0.440382 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6730 | -0.0% (t -0.07) | 3232 | +0.0% (t 0.06) | +0.2% | 0.47 | 0.476078 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19638 | -0.1% (t -0.81) | 10999 | -0.0% (t -0.04) | +1.1% | 0.468 | 0.515953 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22374 | +0.0% (t 0.08) | 10190 | -0.0% (t -0.04) | +0.4% | 0.49 | 0.515953 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15754 | -0.1% (t -0.42) | 7481 | -0.0% (t -0.07) | +0.2% | 0.49 | 0.527903 | **drop** |
| Close above the prior 20-day high | 24669 | -0.2% (t -1.26) | 12256 | -0.0% (t -0.08) | +0.3% | 0.492 | 0.531881 | **drop** |
| Money Flow Index(14) under 20 | 6229 | -0.3% (t -1.36) | 3249 | -0.0% (t -0.09) | +0.8% | 0.48 | 0.535856 | **drop** |
| RSI(14) crosses back above 30 | 7227 | -0.3% (t -1.08) | 4193 | -0.1% (t -0.15) | +1.1% | 0.472 | 0.559618 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4642 | -0.3% (t -1.26) | 2171 | -0.1% (t -0.29) | +0.7% | 0.473 | 0.614092 | **drop** |
| 20-day rate of change turns positive | 30700 | +0.1% (t 1.39) | 15840 | -0.0% (t -0.41) | +0.7% | 0.478 | 0.659097 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19043 | -0.0% (t -0.26) | 10156 | -0.1% (t -0.54) | +0.0% | 0.488 | 0.705401 | **drop** |
| RSI(14) falls back below 70 | 13302 | +0.2% (t 0.96) | 5698 | -0.2% (t -0.55) | +0.1% | 0.498 | 0.70884 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18717 | +0.1% (t 0.51) | 11064 | -0.1% (t -0.59) | +0.5% | 0.487 | 0.722405 | **drop** |
| MACD crosses above zero | 10449 | +0.0% (t 0.0) | 5325 | -0.1% (t -0.61) | +0.4% | 0.471 | 0.729069 | **drop** |
| Narrowest range in 4 days and an inside bar | 67651 | +0.1% (t 1.68) | 29024 | -0.0% (t -0.62) | +0.5% | 0.468 | 0.732371 | **drop** |
| Williams %R(14) crosses back above -80 | 38869 | -0.1% (t -0.69) | 21988 | -0.1% (t -0.63) | +0.9% | 0.476 | 0.735653 | **drop** |
| RSI(2) under 5 | 23127 | +0.3% (t 2.12) | 12519 | -0.1% (t -0.64) | +0.8% | 0.468 | 0.738914 | **drop** |
| TRIX(15) turns positive | 7454 | -0.0% (t -0.14) | 3621 | -0.2% (t -0.66) | +0.1% | 0.469 | 0.745373 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13378 | +0.1% (t 0.34) | 5618 | -0.3% (t -0.8) | +0.0% | 0.5 | 0.788145 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15650 | +0.0% (t 0.36) | 7693 | -0.1% (t -0.85) | +0.4% | 0.467 | 0.802337 | **drop** |
| Close crosses above the 20-day average | 36210 | +0.0% (t 0.21) | 18899 | -0.1% (t -0.91) | +0.7% | 0.48 | 0.818589 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1706 | -0.5% (t -1.42) | 1038 | -0.4% (t -0.99) | +0.4% | 0.443 | 0.838913 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13508 | -0.1% (t -0.64) | 6984 | -0.1% (t -0.99) | +0.4% | 0.473 | 0.838913 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19908 | +0.5% (t 2.78) | 10550 | -0.2% (t -1.0) | +0.5% | 0.473 | 0.841345 | **drop** |
| Gap down 3%+ | 8156 | -0.6% (t -1.38) | 2887 | -0.5% (t -1.1) | +0.3% | 0.512 | 0.864334 | **drop** |
| MACD crosses above its signal line below zero | 13653 | +0.1% (t 0.42) | 7771 | -0.3% (t -1.11) | +0.6% | 0.464 | 0.8665 | **drop** |
| Money Flow Index(14) crosses above 80 | 15321 | -0.1% (t -0.56) | 7152 | -0.3% (t -1.13) | +0.1% | 0.473 | 0.870762 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15864 | -0.1% (t -0.66) | 9329 | -0.4% (t -1.23) | +0.8% | 0.482 | 0.890651 | **drop** |
| Bullish engulfing candle after a down day | 22277 | -0.0% (t -0.16) | 12354 | -0.1% (t -1.25) | +0.5% | 0.468 | 0.89435 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5844 | -0.6% (t -2.46) | 2870 | -0.4% (t -1.33) | -0.1% | 0.476 | 0.908241 | **drop** |
| Close back inside the lower Bollinger band | 15958 | -0.1% (t -0.56) | 9309 | -0.3% (t -1.39) | +0.8% | 0.471 | 0.917736 | **drop** |
| Factor: lowest 10% 60-day volatility | 3077 | -0.7% (t -2.17) | 1533 | -0.7% (t -1.42) | +0.2% | 0.475 | 0.922196 | **drop** |
| OBV at a 50-day high while price is not | 21885 | +0.0% (t 0.38) | 10870 | -0.2% (t -1.46) | +0.3% | 0.463 | 0.927855 | **drop** |
| Close crosses below the 200-day average | 9580 | -0.4% (t -2.02) | 5379 | -0.4% (t -1.47) | +0.4% | 0.443 | 0.929219 | **drop** |
| OBV crosses above its 20-day EMA | 35834 | -0.2% (t -2.2) | 18365 | -0.2% (t -1.62) | +0.6% | 0.474 | 0.947384 | **drop** |
| Close crosses above the 50-day average | 21298 | -0.2% (t -1.69) | 11297 | -0.2% (t -1.68) | +0.5% | 0.469 | 0.953521 | **drop** |
| Close above the Ichimoku cloud, first day | 16031 | -0.2% (t -1.49) | 8137 | -0.2% (t -1.69) | +0.4% | 0.469 | 0.954486 | **drop** |
| CCI(20) crosses back above -100 | 27124 | -0.1% (t -1.24) | 15979 | -0.3% (t -1.74) | +0.7% | 0.473 | 0.95907 | **drop** |
| Parabolic SAR flips below price | 26752 | -0.1% (t -1.24) | 14398 | -0.2% (t -1.85) | +0.6% | 0.477 | 0.967843 | **drop** |
| Close crosses above the 200-day average | 9702 | -0.5% (t -2.96) | 5107 | -0.5% (t -2.03) | +0.2% | 0.463 | 0.978822 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3076 | -0.6% (t -1.56) | 1533 | -0.9% (t -2.14) | -0.0% | 0.44 | 0.983823 | **drop** |
| Close above a rising 200-day average, first day | 6438 | +0.0% (t 0.17) | 3485 | -0.6% (t -2.17) | +0.2% | 0.462 | 0.984997 | **drop** |
| Hammer after a 5-day decline | 9462 | -0.1% (t -0.77) | 6056 | -0.2% (t -2.21) | +0.8% | 0.482 | 0.986447 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 16981 | +0.0% (t 0.07) | 8355 | -0.3% (t -2.38) | +0.3% | 0.466 | 0.991344 | **drop** |
| RSI(14) crosses above 50 | 34155 | -0.1% (t -0.65) | 17768 | -0.2% (t -2.45) | +0.5% | 0.473 | 0.992857 | **drop** |
| Supertrend(10, 3) turns up | 7591 | -0.5% (t -2.36) | 4145 | -0.5% (t -2.83) | -0.0% | 0.463 | 0.997673 | **drop** |
| Relative strength line crosses above its 50-day average | 23776 | -0.3% (t -2.81) | 11678 | -0.3% (t -3.53) | +0.2% | 0.466 | 0.000208 | **avoid** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, AZAD, BBOX, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DIVISLAB, FINCABLES, GESHIP, GLAND, GRANULES, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, KIRLOSENG, LAURUSLABS, LENSKART, LLOYDSME, MCX and 19 more
- near: MACD crosses below its signal line: ACC, BAJAJFINSV, BANKBARODA, CARTRADE, COROMANDEL, CUB, FLUOROCHEM, GABRIEL, IFCI, LINDEINDIA, M&M, MEDANTA, PHOENIXLTD, REDINGTON, RELIANCE, SHREECEM, SUNDARMFIN, ULTRACEMCO
- near: Down 10%+ in 5 days: CHENNPETRO, FIVESTAR
- near: Gap up 3%+ that holds into the close: AFCONS, MTARTECH, TATAINVEST

## Every recommendation and what happened

The desk printed **861 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 67 (target 33, stop 34, time exit 0); open: 794.
- All plans, including open ones marked to the last close: average +0.8%, -0.3% vs the Nifty, 0.457 beat the Nifty, Rs 17,256 if every plan had been taken.
- Closed plans only: average +1.8%, Rs 7,212.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 417 | 46 | 22 / 24 / 0 | +1.0% | -0.6% | 23,884 |
| don55 | 127 | 5 | 2 / 3 / 0 | -0.3% | -0.8% | -17,409 |
| nr7 | 113 | 6 | 4 / 2 / 0 | +1.6% | +1.0% | 21,737 |
| hi52v | 66 | 2 | 0 / 2 / 0 | -0.1% | -0.3% | -13,093 |
| qdrop10 | 48 | 2 | 2 / 0 / 0 | +0.6% | -0.3% | 728 |
| volbreak | 38 | 2 | 1 / 1 / 0 | -0.3% | -0.9% | -4,038 |
| downtrend | 24 | 3 | 2 / 1 / 0 | +1.8% | -0.4% | 2,254 |
| qdrop | 18 | 1 | 0 / 1 / 0 | +2.6% | +1.9% | 3,970 |
| macd0 | 10 | 0 | 0 / 0 / 0 | +0.1% | +1.1% | -777 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 65 | +1.1% | 0.477 |
| rising | 354 | -0.1% | 0.427 |
| score0 | 160 | +0.0% | 0.5 |
| score2 | 346 | -0.8% | 0.416 |
| score4 | 220 | +0.1% | 0.468 |
| score6 | 109 | +1.0% | 0.532 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-01 | ZENTEC | don55 | 1910 | 1686 | 2246 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | WOCKPHARMA | hi52v | 2445 | 2125 | 2925 | 15 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | VIJAYA | nr7 | 1548 | 1424 | 1734 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | VBL | nr7 | 432.0 | 399.0 | 481.5 | 115 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | UNIONBANK | flag | 215.75 | 200.0 | 239.5 | 231 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | TATATECH | nr7 | 711 | 655 | 795 | 70 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | SUNDARMFIN | nr7 | 4260 | 3990 | 4665 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | SONACOMS | don55 | 942 | 883 | 1031 | 53 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | SHYAMMETL | hi52v | 1390 | 1286 | 1546 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | SBIN | nr7 | 1136 | 1058 | 1254 | 44 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | SARDAEN | nr7 | 475.0 | 435.5 | 534.5 | 105 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | RUBICON | don55 | 1948 | 1674 | 2360 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | RKFORGE | hi52v | 809 | 747 | 902 | 61 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | PVRINOX | nr7 | 1650 | 1526 | 1836 | 30 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | PTCIL | don55 | 26200 | 23500 | 30250 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | POWERINDIA | don55 | 33150 | 29750 | 38250 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | POLICYBZR | nr7 | 1190 | 1068 | 1374 | 40 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | PNBHOUSING | nr7 | 1180 | 1098 | 1304 | 42 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | PNB | flag | 150.25 | 140.5 | 165.0 | 332 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | PFC | nr7 | 330.5 | 300.5 | 375.5 | 151 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | PERSISTENT | nr7 | 6290 | 5810 | 7010 | 7 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | NUVOCO | nr7 | 363.0 | 341.5 | 395.5 | 137 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | MFSL | flag | 1412 | 1318 | 1554 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | MARICO | don55 | 943 | 887 | 1027 | 53 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | MANKIND | don55 | 2750 | 2585 | 3000 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | MAHABANK | hi52v | 99.7 | 91.8 | 111.6 | 501 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | LUPIN | don55 | 2150 | 2020 | 2345 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | LINDEINDIA | nr7 | 6820 | 6210 | 7740 | 7 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | KIMS | nr7 | 784 | 737 | 855 | 63 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | KARURVYSYA | qdrop10 | 354.0 | 320.0 | 405.0 | 141 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | JYOTICNC | hi52v | 1132 | 1024 | 1294 | 44 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | JWL | nr7 | 213.75 | 171.0 | 278.0 | 116 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | ITI | flag | 263.5 | 222.5 | 325.0 | 121 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | ITC | nr7 | 308.0 | 295.5 | 327.0 | 162 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | IREDA | flag | 126.5 | 114.75 | 144.25 | 395 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | INFY | nr7 | 1176 | 1108 | 1278 | 42 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | IIFL | qdrop10 | 571 | 516 | 654 | 87 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | IGIL | hi52v | 471.0 | 432.0 | 529.5 | 106 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | IEX | nr7 | 110.75 | 102.75 | 122.75 | 451 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | ICICIBANK | nr7 | 1646 | 1528 | 1824 | 30 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | HONASA | flag | 524 | 476 | 596 | 95 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | HEGAM | hi52v | 332.0 | 246.5 | 460.5 | 58 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | HDFCLIFE | nr7 | 592 | 557 | 645 | 84 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | HAL | hi52v | 5410 | 4970 | 6070 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | GLENMARK | hi52v | 2915 | 2700 | 3240 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | GLAXO | nr7 | 2865 | 2675 | 3150 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | GLAND | don55 | 3505 | 3255 | 3880 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | FORTIS | nr7 | 825 | 767 | 912 | 60 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | EIHOTEL | don55 | 359.0 | 330.5 | 402.0 | 139 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | DELHIVERY | nr7 | 460.5 | 430.5 | 505.5 | 108 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | DEEPAKFERT | don55 | 1520 | 1386 | 1722 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | CUPID | don55 | 431.5 | 373.5 | 518.5 | 86 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | CRAFTSMAN | flag | 12200 | 11275 | 13600 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | CHENNPETRO | qdrop10 | 1288 | 1136 | 1516 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | CEATLTD | nr7 | 3585 | 3340 | 3955 | 13 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | BSE | don55 | 4080 | 3740 | 4590 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | BOSCHLTD | hi52v | 53800 | 49700 | 60000 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | BLUESTARCO | flag | 1752 | 1608 | 1968 | 28 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | BANKINDIA | nr7 | 165.25 | 152.5 | 184.5 | 302 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | BAJAJHLDNG | hi52v | 12650 | 11400 | 14525 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | AMBER | nr7 | 6810 | 6230 | 7680 | 7 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | AETHER | don55 | 1832 | 1656 | 2096 | 27 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | ADANIENSOL | qdrop10 | 1340 | 1224 | 1514 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | ACUTAAS | nr7 | 4115 | 3800 | 4590 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | ABREL | flag | 1292 | 1192 | 1442 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | ABDL | don55 | 872 | 800 | 980 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-01 | ABBOTINDIA | nr7 | 27800 | 26450 | 29850 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | WELSPUNLIV | don55 | 287.0 | 261.5 | 325.5 | 174 | no | open | 1 | -1.4% | -0.4% | -821 |
| 2026-11-30 | VBL | macd0 | 440.0 | 407.0 | 489.5 | 113 | no | open | 1 | -1.8% | -0.8% | -1,017 |
| 2026-11-30 | URBANCO | hi52v | 187.75 | 159.0 | 231.0 | 173 | no | open | 1 | -2.8% | -1.8% | -976 |
| 2026-11-30 | UNIONBANK | flag | 213.75 | 197.75 | 237.75 | 233 | no | open | 1 | +1.0% | +2.0% | 365 |
| 2026-11-30 | ULTRACEMCO | nr7 | 12825 | 12175 | 13800 | 3 | no | open | 1 | -1.7% | -0.7% | -753 |
| 2026-11-30 | TVSMOTOR | hi52v | 4615 | 4370 | 4985 | 10 | no | stop | 1 | -5.3% | -4.3% | -2,565 |
| 2026-11-30 | TORNTPHARM | hi52v | 5180 | 4890 | 5620 | 9 | no | open | 1 | -2.1% | -1.1% | -1,106 |
| 2026-11-30 | TECHM | hi52v | 950 | 870 | 1070 | 52 | no | open | 1 | -2.7% | -1.7% | -1,452 |
| 2026-11-30 | SUNPHARMA | don55 | 1970 | 1878 | 2108 | 25 | no | open | 1 | -2.9% | -1.9% | -1,538 |
| 2026-11-30 | SRF | don55 | 2620 | 2475 | 2840 | 19 | no | open | 1 | -1.2% | -0.2% | -727 |
| 2026-11-30 | SOBHA | don55 | 1356 | 1234 | 1540 | 36 | no | open | 1 | +0.7% | +1.7% | 220 |
| 2026-11-30 | SHREECEM | don55 | 26200 | 24950 | 28100 | 1 | no | open | 1 | -2.8% | -1.8% | -806 |
| 2026-11-30 | SBILIFE | don55 | 1888 | 1800 | 2020 | 26 | no | open | 1 | -0.2% | +0.8% | -201 |

Full ledger: `journal/recommendations.json` (861 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-04 (out-of-sample from 2024-12-01, 498 stocks). 7 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 229 | +1.66% | +1.38% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1026 | +1.51% | +1.23% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 257 | +1.44% | +1.16% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 826 | +1.25% | +0.97% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | yes | yes | 157 | +1.16% | +0.88% | 0.434 | no |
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
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6481 | +0.38% | +0.10% | 0.434 | no |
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
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 884 | +0.06% | -0.22% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | yes | 1066 | -0.05% | -0.33% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-10-28 to 2026-11-30), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1448 | -0.23% | 43% | -6.0 | no | -29868 |
| 12:30 | 1448 | -0.07% | 42% | -2.7 | no | 9446 |
| 15:00 | 1448 | -0.10% | 43% | -7.49 | no | -48564 |

## Rule changes

- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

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

Back-test 2015-11-04 to 2026-12-01 on 483 stocks; out of sample from 2023-12-02. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

| Rule | Verdict | In-sample vs avg stock /month (t) | Out-of-sample vs avg stock (t) | OOS net vs Nifty /month | OOS a year | Nifty a year | OOS worst fall | Turnover |
|---|---|---|---|---|---|---|---|---|
| Momentum 12-1: top 30 by 12-month return, skipping the last month | LEANING | +1.98% (5.03) | +1.21% (1.8) | +1.87% | +29.5% | +6.2% | -30% | 29% |
| Risk-adjusted momentum (NSE Momentum 30 style): 6- and 12-month return divided by volatility | LEANING | +1.63% (4.14) | +0.85% (1.27) | +1.49% | +24.6% | +6.2% | -26% | 36% |
| Residual momentum: 12-1 month return left after the Nifty's move, divided by its own noise | LEANING | +1.28% (3.6) | +0.91% (1.7) | +1.55% | +25.8% | +6.2% | -27% | 33% |
| Closest to the 52-week high | DROP | +0.39% (1.02) | +0.03% (0.06) | +0.53% | +12.0% | +6.2% | -21% | 76% |
| Low volatility: lowest 1-year volatility | DROP | -0.62% (-1.58) | -0.76% (-1.29) | -0.03% | +5.8% | +6.2% | -15% | 9% |
| Low beta: least sensitive to the Nifty over 1 year | DROP | +0.16% (0.4) | -0.36% (-0.84) | +0.34% | +10.8% | +6.2% | -16% | 18% |
| Momentum + low volatility blend (average of the two scores) | DROP | +0.33% (0.88) | -0.34% (-0.66) | +0.31% | +9.8% | +6.2% | -19% | 32% |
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

