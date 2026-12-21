# Evidence Desk journal

Last updated by the daily run: **21 Dec 2026 16:47 IST**, market data as of the close of **2026-12-21**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,562.5 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 6 for rising markets, 1 for weak markets. Trade plans printed: 47, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1658 (678 closed, 980 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.8 | +2.2% | 3980 | +0.9% (t 1.65) | AETHER, ANURAS, AUROPHARMA, BELRISE, DATAPATTNS, ENGINERSIN, HAL, PRIVISCL |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.4% | 2.72 | +2.0% | 2751 | +1.0% (t 1.94) | BELRISE, FORCEMOT, GLENMARK, HAL, INOXINDIA, PRIVISCL, SAILIFE |
| Up 10%+ in 10 days | leaning | +0.9% | 2.93 | +1.3% | 3898 | +0.5% (t 2.2) | AZAD, BELRISE, CEMPRO, GLENMARK |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.1 | +1.6% | 2933 | +0.7% (t 1.79) | ENGINERSIN, ICICIBANK, PRIVISCL |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.4% | -2.21 | -0.1% | 2456 | -0.3% (t -0.69) | AFFLE, BSOFT, CANFINHOME, IKS, INDUSTOWER, NTPCGREEN, UPL |
| Close above a rising 200-day average, first day | avoid | -1.0% | -1.87 | -0.1% | 1228 | -0.1% (t -0.31) | AFFLE, RAINBOW |
| Close crosses below the 200-day average | avoid | -0.9% | -2.26 | +0.1% | 1721 | -0.4% (t -1.12) | ALKEM, CENTRALBK, ELGIEQUIP, FACT, HFCL, KARURVYSYA, LUPIN, PGEL, SBILIFE, TDPOWERSYS |
| Close crosses above the 200-day average | avoid | -0.8% | -1.64 | +0.0% | 1826 | -0.5% (t -1.76) | ABREL, AFFLE, EMAMILTD, RAINBOW |
| 20-day EMA crosses above the 50-day EMA | avoid | -0.7% | -1.53 | -0.2% | 1213 | -0.3% (t -0.97) | CANFINHOME, POLICYBZR |
| OBV crosses above its 20-day EMA | avoid | -0.4% | -1.98 | +0.5% | 6575 | -0.2% (t -1.76) | AFFLE, ASIANPAINT, CANFINHOME, CHENNPETRO, EMAMILTD, JSL, JUBLINGREA, LTM, MAZDOCK, MFSL, MRPL, PHOENIXLTD +3 |
| Close above the Ichimoku cloud, first day | avoid | -0.3% | -1.57 | +0.6% | 3414 | -0.2% (t -1.06) | AFFLE, AZAD, CANFINHOME, TITAN, WIPRO |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-21: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 475 Nifty 500 stocks, Dhan daily data 2015-11-24 to 2026-12-21. In-sample: before 2023-12-22. Out-of-sample: 2023-12-22 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.53% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 5.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| MACD crosses below its signal line | 24579 | +0.1% (t 0.77) | 13094 | +0.2% (t 1.99) | +0.9% | 0.471 | 0.023295 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10899 | +0.6% (t 2.13) | 6489 | +0.7% (t 1.93) | +1.1% | 0.517 | 0.026803 | **near** |
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3084 | +1.8% (t 4.85) | 1537 | +0.9% (t 1.86) | +1.3% | 0.499 | 0.031443 | **near** |
| Gap up 3%+ that holds into the close | 3126 | +0.1% (t 0.31) | 1598 | +0.8% (t 1.82) | +1.7% | 0.6 | 0.03438 | **near** |
| Narrowest range in 7 days | 82129 | +0.0% (t 0.98) | 41084 | +0.1% (t 1.72) | +0.6% | 0.473 | 0.042716 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3750 | -0.0% (t -0.02) | 1834 | +1.5% (t 1.68) | +2.5% | 0.551 | 0.046479 | **drop** |
| Factor: highest 10% 60-day volatility | 3085 | +0.9% (t 1.79) | 1537 | +0.7% (t 1.34) | +1.2% | 0.468 | 0.090123 | **drop** |
| New 52-week closing high | 15766 | -0.0% (t -0.07) | 7747 | +0.4% (t 1.26) | +0.8% | 0.516 | 0.103835 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3282 | +0.5% (t 1.63) | 1609 | +0.6% (t 1.23) | +1.0% | 0.517 | 0.109349 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3084 | +1.6% (t 4.98) | 1537 | +0.5% (t 1.11) | +1.0% | 0.472 | 0.1335 | **drop** |
| Within 3% of the 52-week high, first day | 14645 | +0.2% (t 0.71) | 7460 | +0.4% (t 1.04) | +0.8% | 0.522 | 0.14917 | **drop** |
| Down 10%+ in 5 days | 7332 | +0.4% (t 1.12) | 3323 | +0.4% (t 1.01) | +1.6% | 0.533 | 0.156248 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3727 | +0.4% (t 0.55) | 1714 | +0.7% (t 0.97) | +1.2% | 0.533 | 0.166023 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61749 | +0.3% (t 2.35) | 31275 | +0.2% (t 0.94) | +0.6% | 0.472 | 0.173609 | **drop** |
| New 52-week closing high on 1.5x average volume | 15032 | +0.3% (t 1.15) | 6407 | +0.4% (t 0.84) | +0.8% | 0.526 | 0.200454 | **drop** |
| Three down closes in a row above the 200-day average | 21723 | +0.5% (t 2.91) | 10840 | +0.2% (t 0.82) | +0.7% | 0.472 | 0.206108 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8584 | +0.3% (t 1.1) | 3554 | +0.2% (t 0.8) | +0.6% | 0.477 | 0.211855 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14416 | -0.2% (t -1.16) | 6767 | +0.2% (t 0.78) | +0.6% | 0.484 | 0.217695 | **drop** |
| Close above the prior 100-day high | 12500 | +0.1% (t 0.38) | 6039 | +0.3% (t 0.7) | +0.6% | 0.503 | 0.241964 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5107 | -0.0% (t -0.18) | 2300 | +0.2% (t 0.67) | +0.6% | 0.487 | 0.251429 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 304 | -1.3% (t -0.76) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Up 10%+ in 10 days | 17185 | +0.1% (t 0.54) | 8208 | +0.2% (t 0.62) | +0.5% | 0.49 | 0.267629 | **drop** |
| Up day on 2x the 50-day average volume | 41533 | +0.2% (t 1.16) | 18267 | +0.1% (t 0.62) | +0.6% | 0.469 | 0.267629 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13743 | +0.3% (t 1.48) | 6488 | +0.2% (t 0.58) | +0.5% | 0.485 | 0.280957 | **drop** |
| Down day on 3x the 50-day average volume | 8025 | -0.0% (t -0.04) | 3718 | +0.1% (t 0.45) | +0.8% | 0.473 | 0.326355 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3084 | +0.7% (t 1.94) | 1537 | +0.2% (t 0.42) | +0.7% | 0.491 | 0.337243 | **drop** |
| Close above the prior 55-day high | 15863 | -0.0% (t -0.17) | 7612 | +0.1% (t 0.3) | +0.4% | 0.499 | 0.382089 | **drop** |
| New 52-week closing low | 5977 | -0.2% (t -0.37) | 3018 | +0.2% (t 0.3) | +1.1% | 0.513 | 0.382089 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24439 | +0.1% (t 1.59) | 13270 | +0.0% (t 0.02) | +0.7% | 0.477 | 0.492022 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 9056 | +0.4% (t 1.82) | 3822 | -0.0% (t -0.04) | +0.4% | 0.458 | 0.515953 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6850 | -0.1% (t -0.39) | 3183 | -0.0% (t -0.05) | +0.2% | 0.465 | 0.519939 | **drop** |
| CCI(20) crosses above +100 | 32433 | +0.1% (t 0.87) | 15545 | -0.0% (t -0.07) | +0.4% | 0.479 | 0.527903 | **drop** |
| Narrowest range in 4 days and an inside bar | 67588 | +0.1% (t 1.41) | 29029 | -0.0% (t -0.1) | +0.5% | 0.465 | 0.539828 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 16070 | -0.0% (t -0.04) | 7403 | -0.0% (t -0.11) | +0.2% | 0.483 | 0.543795 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1771 | -0.5% (t -1.02) | 849 | -0.1% (t -0.12) | +0.4% | 0.496 | 0.547758 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22689 | +0.0% (t 0.14) | 10111 | -0.0% (t -0.21) | +0.3% | 0.482 | 0.583166 | **drop** |
| Close above the prior 20-day high | 25090 | -0.2% (t -1.1) | 12232 | -0.0% (t -0.21) | +0.3% | 0.485 | 0.583166 | **drop** |
| RSI(14) crosses back above 30 | 7067 | -0.3% (t -1.05) | 4274 | -0.1% (t -0.26) | +0.9% | 0.466 | 0.602568 | **drop** |
| RSI(14) falls back below 70 | 13645 | +0.2% (t 0.74) | 5453 | -0.1% (t -0.31) | +0.2% | 0.485 | 0.62172 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18866 | +0.0% (t 0.21) | 11134 | -0.0% (t -0.42) | +0.5% | 0.482 | 0.662757 | **drop** |
| Money Flow Index(14) under 20 | 6165 | -0.2% (t -1.02) | 3265 | -0.2% (t -0.47) | +0.6% | 0.478 | 0.680822 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19557 | -0.1% (t -1.02) | 11038 | -0.1% (t -0.55) | +0.9% | 0.465 | 0.70884 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4622 | -0.1% (t -0.63) | 2325 | -0.2% (t -0.58) | +0.5% | 0.455 | 0.719043 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19378 | -0.1% (t -0.55) | 10185 | -0.2% (t -0.75) | -0.0% | 0.481 | 0.773373 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13666 | +0.1% (t 0.64) | 5462 | -0.3% (t -0.77) | -0.0% | 0.491 | 0.77935 | **drop** |
| MACD crosses above zero | 10456 | +0.0% (t 0.01) | 5513 | -0.2% (t -0.78) | +0.3% | 0.464 | 0.782305 | **drop** |
| RSI(2) under 10 while above the 200-day average | 20036 | +0.4% (t 2.54) | 10373 | -0.2% (t -0.82) | +0.4% | 0.469 | 0.793892 | **drop** |
| TRIX(15) turns positive | 7511 | +0.0% (t 0.18) | 3741 | -0.2% (t -0.85) | +0.0% | 0.465 | 0.802337 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1690 | -0.5% (t -1.57) | 1062 | -0.4% (t -0.88) | +0.4% | 0.444 | 0.81057 | **drop** |
| 20-day rate of change turns positive | 30714 | +0.1% (t 1.44) | 16154 | -0.1% (t -0.93) | +0.5% | 0.472 | 0.823814 | **drop** |
| RSI(2) under 5 | 23084 | +0.2% (t 1.6) | 12542 | -0.2% (t -0.95) | +0.6% | 0.466 | 0.828944 | **drop** |
| Factor: lowest 10% 60-day volatility | 3085 | -0.7% (t -1.94) | 1537 | -0.5% (t -0.98) | -0.0% | 0.463 | 0.836457 | **drop** |
| Gap down 3%+ | 8157 | -0.4% (t -1.06) | 2922 | -0.5% (t -1.03) | +0.3% | 0.507 | 0.848495 | **drop** |
| Williams %R(14) crosses back above -80 | 38820 | -0.0% (t -0.46) | 22033 | -0.2% (t -1.06) | +0.8% | 0.472 | 0.855428 | **drop** |
| OBV at a 50-day high while price is not | 22033 | +0.1% (t 0.51) | 10934 | -0.2% (t -1.08) | +0.3% | 0.456 | 0.859929 | **drop** |
| Bullish engulfing candle after a down day | 22323 | -0.0% (t -0.59) | 12572 | -0.1% (t -1.15) | +0.5% | 0.463 | 0.874928 | **drop** |
| MACD crosses above its signal line below zero | 13451 | +0.0% (t 0.17) | 7993 | -0.3% (t -1.23) | +0.5% | 0.459 | 0.890651 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15739 | -0.1% (t -0.43) | 9325 | -0.4% (t -1.25) | +0.7% | 0.482 | 0.89435 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15620 | +0.0% (t 0.24) | 7948 | -0.1% (t -1.25) | +0.3% | 0.46 | 0.89435 | **drop** |
| Close crosses below the 200-day average | 9507 | -0.3% (t -2.17) | 5457 | -0.3% (t -1.27) | +0.4% | 0.442 | 0.897958 | **drop** |
| Money Flow Index(14) crosses above 80 | 15556 | -0.1% (t -0.42) | 7129 | -0.3% (t -1.27) | +0.0% | 0.468 | 0.897958 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5888 | -0.5% (t -2.28) | 2947 | -0.4% (t -1.37) | -0.1% | 0.472 | 0.914657 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13499 | -0.0% (t -0.26) | 7207 | -0.2% (t -1.42) | +0.3% | 0.465 | 0.922196 | **drop** |
| Close crosses above the 20-day average | 36203 | +0.0% (t 0.34) | 19128 | -0.1% (t -1.55) | +0.6% | 0.474 | 0.939429 | **drop** |
| Close back inside the lower Bollinger band | 15732 | -0.1% (t -0.3) | 9332 | -0.4% (t -1.55) | +0.7% | 0.47 | 0.939429 | **drop** |
| Close crosses above the 50-day average | 21287 | -0.2% (t -1.74) | 11546 | -0.3% (t -1.83) | +0.4% | 0.463 | 0.966375 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17102 | -0.0% (t -0.22) | 8325 | -0.4% (t -1.83) | +0.2% | 0.462 | 0.966375 | **drop** |
| Close above the Ichimoku cloud, first day | 16084 | -0.2% (t -1.51) | 8245 | -0.3% (t -1.84) | +0.3% | 0.464 | 0.967116 | **drop** |
| CCI(20) crosses back above -100 | 26861 | -0.1% (t -1.11) | 16134 | -0.3% (t -1.87) | +0.6% | 0.47 | 0.969258 | **drop** |
| Hammer after a 5-day decline | 9438 | -0.0% (t -0.09) | 6067 | -0.2% (t -1.88) | +0.7% | 0.481 | 0.969946 | **drop** |
| OBV crosses above its 20-day EMA | 35762 | -0.2% (t -3.1) | 18584 | -0.2% (t -1.95) | +0.5% | 0.468 | 0.974412 | **drop** |
| Close crosses above the 200-day average | 9635 | -0.5% (t -3.37) | 5269 | -0.6% (t -2.05) | +0.1% | 0.458 | 0.979818 | **drop** |
| Close above a rising 200-day average, first day | 6376 | -0.1% (t -0.4) | 3556 | -0.7% (t -2.06) | +0.1% | 0.46 | 0.980301 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3084 | -0.7% (t -1.34) | 1537 | -0.8% (t -2.07) | -0.3% | 0.44 | 0.980774 | **drop** |
| Parabolic SAR flips below price | 26783 | -0.1% (t -0.98) | 14465 | -0.2% (t -2.21) | +0.4% | 0.471 | 0.986447 | **drop** |
| RSI(14) crosses above 50 | 34143 | -0.1% (t -0.72) | 18055 | -0.3% (t -2.61) | +0.4% | 0.466 | 0.995473 | **drop** |
| Supertrend(10, 3) turns up | 7635 | -0.4% (t -2.1) | 4313 | -0.6% (t -2.86) | -0.1% | 0.452 | 0.997882 | **drop** |
| Relative strength line crosses above its 50-day average | 23818 | -0.3% (t -2.59) | 11644 | -0.3% (t -3.06) | +0.2% | 0.463 | 0.998893 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, BBOX, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DATAPATTNS, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GABRIEL, GLAND, GROWW, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, LAURUSLABS, LENSKART, MAHABANK and 19 more
- near: MACD crosses below its signal line: BAJAJFINSV, BALKRISIND, BDL, CCL, ELGIEQUIP, GABRIEL, GILLETTE, GODREJIND, HDFCLIFE, HSCL, KPRMILL, LICI, MSUMI, NAUKRI, RBLBANK, SCHAEFFLER, SONACOMS, TEGA, TMPV
- near: Narrowest range in 7 days: AADHARHFC, ABSLAMC, ANGELONE, AXISBANK, BAJAJHLDNG, BANDHANBNK, BBOX, BIOCON, BRITANNIA, COALINDIA, COLPAL, DLF, EIDPARRY, GPIL, GRAVITA, HBLENGINE, HCLTECH, HDFCBANK, HINDPETRO, HUDCO, ICICIGI, INDIGO, INOXWIND, IOC, IRB, ITC, JSWCEMENT, JSWINFRA, JUBLFOOD, JUBLINGREA and 23 more
- near: Relative strength line vs Nifty at a 1-year high: BELRISE, FORCEMOT, GLENMARK, HAL, INOXINDIA, PRIVISCL, SAILIFE
- near: Gap up 3%+ that holds into the close: BELRISE

## Every recommendation and what happened

The desk printed **1658 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 678 (target 184, stop 333, time exit 161); open: 980.
- All plans, including open ones marked to the last close: average -0.2%, +0.0% vs the Nifty, 0.487 beat the Nifty, Rs -374,252 if every plan had been taken.
- Closed plans only: average -0.5%, Rs -268,341.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 625 | 346 | 98 / 128 / 120 | +0.5% | +0.1% | 6,585 |
| nr7 | 317 | 98 | 33 / 58 / 7 | -0.3% | +0.3% | -117,690 |
| don55 | 292 | 101 | 26 / 65 / 10 | -0.5% | +0.2% | -61,832 |
| hi52v | 172 | 43 | 7 / 32 / 4 | -0.9% | -0.0% | -82,605 |
| qdrop10 | 110 | 29 | 6 / 21 / 2 | -2.3% | -1.8% | -85,791 |
| volbreak | 49 | 26 | 6 / 13 / 7 | -0.7% | -0.5% | 853 |
| macd0 | 40 | 11 | 4 / 7 / 0 | -0.5% | +0.7% | -13,963 |
| downtrend | 24 | 17 | 4 / 2 / 11 | +1.2% | -0.2% | 1,698 |
| qdrop | 24 | 7 | 0 / 7 / 0 | -2.3% | -1.8% | -19,928 |
| rsnew | 5 | 0 | 0 / 0 / 0 | -0.7% | +0.1% | -1,578 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 133 | -1.6% | 0.391 |
| rising | 930 | +0.6% | 0.519 |
| score0 | 272 | -1.6% | 0.368 |
| score2 | 404 | -1.1% | 0.436 |
| score4 | 273 | +0.7% | 0.502 |
| score6 | 149 | +1.7% | 0.523 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-21 | ZENSARTECH | flag | 564 | 521 | 629 | 88 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | TRIDENT | flag | 25.25 | 22.75 | 29.0 | 1980 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | TDPOWERSYS | qdrop10 | 614 | 551 | 709 | 79 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | SWIGGY | flag | 213.0 | 187.5 | 251.25 | 196 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | SWANCORP | flag | 268.0 | 241.0 | 308.5 | 185 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | SUMICHEM | nr7 | 370.5 | 342.5 | 412.5 | 134 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | SOBHA | nr7 | 1318 | 1232 | 1448 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | SHRIPISTON | nr7 | 4520 | 4095 | 5160 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | SANSERA | nr7 | 5270 | 4910 | 5810 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | SAILIFE | flag | 2150 | 1975 | 2415 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | RRKABEL | qdrop10 | 1612 | 1488 | 1798 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | PRIVISCL | hi52v | 4180 | 3775 | 4790 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | PPLPHARMA | flag | 269.5 | 249.5 | 299.5 | 185 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | POLYMED | hi52v | 1886 | 1714 | 2144 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | PETRONET | nr7 | 332.5 | 308.0 | 369.5 | 150 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | NESTLEIND | nr7 | 1310 | 1256 | 1392 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | NAVINFLUOR | flag | 11725 | 10675 | 13300 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | MSUMI | nr7 | 42.0 | 39.55 | 45.7 | 1190 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | MOTILALOFS | nr7 | 1308 | 1198 | 1474 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | MANAPPURAM | qdrop10 | 247.0 | 224.25 | 281.25 | 202 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | M&M | nr7 | 3485 | 3310 | 3750 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | KOTAKBANK | nr7 | 522 | 499 | 557 | 95 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | JSWCEMENT | nr7 | 123.5 | 116.5 | 134.0 | 404 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | ITC | nr7 | 301.0 | 287.5 | 321.5 | 166 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | IOC | nr7 | 144.0 | 136.25 | 155.75 | 347 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | INOXINDIA | rsnew | 2685 | 2310 | 3250 | 13 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | INDIGO | nr7 | 5540 | 5190 | 6070 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | IIFL | qdrop10 | 458.5 | 305.5 | 688.0 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | HINDPETRO | nr7 | 390.0 | 364.5 | 428.5 | 128 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | HDFCBANK | nr7 | 868 | 836 | 916 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | HAL | rsnew | 5760 | 5330 | 6410 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | FORCEMOT | flag | 25950 | 23600 | 29500 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | ENGINERSIN | hi52v | 325.5 | 290.5 | 378.0 | 142 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | DATAPATTNS | hi52v | 5190 | 4680 | 5960 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | CUB | qdrop10 | 193.0 | 163.75 | 237.0 | 170 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | CROMPTON | don55 | 226.5 | 207.75 | 254.75 | 220 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | CONCORDBIO | flag | 578 | 529 | 652 | 86 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | COHANCE | flag | 555 | 501 | 636 | 90 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | BRITANNIA | nr7 | 4835 | 4630 | 5145 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | BIOCON | flag | 435.0 | 410.5 | 472.0 | 114 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | BELRISE | hi52v | 279.5 | 217.5 | 372.5 | 80 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | BBOX | nr7 | 1122 | 988 | 1324 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | BANKINDIA | qdrop10 | 160.75 | 143.25 | 187.0 | 285 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | BAJAJHLDNG | nr7 | 11675 | 10925 | 12800 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | AUROPHARMA | hi52v | 1940 | 1826 | 2112 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | ANURAS | hi52v | 1440 | 1370 | 1546 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | AETHER | hi52v | 2030 | 1885 | 2250 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-18 | ZENTEC | flag | 1860 | 1698 | 2104 | 26 | no | open | 1 | +3.0% | +3.7% | 1,353 |
| 2026-12-18 | WELSPUNLIV | nr7 | 291.0 | 265.0 | 330.0 | 171 | no | open | 1 | -5.4% | -4.7% | -2,801 |
| 2026-12-18 | URBANCO | hi52v | 206.25 | 178.75 | 247.5 | 181 | no | open | 1 | -1.1% | -0.4% | -497 |
| 2026-12-18 | TVSMOTOR | nr7 | 4350 | 4055 | 4795 | 11 | no | open | 1 | -2.1% | -1.5% | -1,132 |
| 2026-12-18 | TRIDENT | flag | 26.0 | 23.5 | 29.75 | 1923 | no | open | 1 | -2.8% | -2.2% | -1,529 |
| 2026-12-18 | TORNTPHARM | don55 | 5260 | 5020 | 5620 | 9 | no | open | 1 | -2.6% | -1.9% | -1,338 |
| 2026-12-18 | TENNIND | flag | 488.5 | 435.0 | 569.0 | 93 | no | open | 1 | -4.2% | -3.5% | -2,002 |
| 2026-12-18 | SWIGGY | nr7 | 213.0 | 187.0 | 252.0 | 192 | no | open | 1 | -0.0% | +0.6% | -104 |
| 2026-12-18 | SWANCORP | flag | 272.0 | 243.5 | 315.0 | 175 | no | open | 1 | -1.6% | -0.9% | -859 |
| 2026-12-18 | SUNPHARMA | hi52v | 2170 | 2035 | 2375 | 23 | no | open | 1 | -0.5% | +0.2% | -355 |
| 2026-12-18 | RUBICON | hi52v | 2190 | 1930 | 2580 | 19 | no | open | 1 | -5.1% | -4.4% | -2,205 |
| 2026-12-18 | RRKABEL | qdrop10 | 1610 | 1484 | 1800 | 31 | no | open | 1 | +0.1% | +0.8% | -63 |
| 2026-12-18 | RAINBOW | macd0 | 1332 | 1238 | 1474 | 37 | no | open | 1 | +0.8% | +1.5% | 276 |
| 2026-12-18 | PWL | flag | 144.75 | 126.0 | 173.0 | 266 | no | open | 1 | +0.2% | +0.9% | -6 |
| 2026-12-18 | PPLPHARMA | flag | 274.0 | 253.5 | 305.0 | 182 | no | open | 1 | -1.6% | -0.9% | -900 |
| 2026-12-18 | POONAWALLA | don55 | 542 | 503 | 601 | 92 | no | open | 1 | -0.8% | -0.1% | -520 |
| 2026-12-18 | POLYMED | don55 | 1834 | 1666 | 2086 | 27 | no | open | 1 | +2.8% | +3.5% | 1,275 |
| 2026-12-18 | NYKAA | don55 | 385.0 | 360.5 | 422.0 | 129 | no | open | 1 | -0.4% | +0.3% | -298 |
| 2026-12-18 | NESTLEIND | macd0 | 1318 | 1258 | 1408 | 37 | no | open | 1 | -0.6% | +0.0% | -418 |
| 2026-12-18 | NAVINFLUOR | don55 | 12100 | 11350 | 13225 | 4 | no | open | 1 | -3.0% | -2.4% | -1,577 |
| 2026-12-18 | MINDACORP | don55 | 829 | 762 | 930 | 60 | no | open | 1 | -1.1% | -0.4% | -658 |
| 2026-12-18 | MEDANTA | hi52v | 1596 | 1480 | 1770 | 31 | no | open | 1 | -2.0% | -1.3% | -1,091 |
| 2026-12-18 | MAXHEALTH | don55 | 1142 | 1060 | 1266 | 43 | no | open | 1 | -0.5% | +0.2% | -359 |
| 2026-12-18 | MARUTI | nr7 | 13575 | 13000 | 14450 | 3 | no | open | 1 | +0.5% | +1.1% | 90 |
| 2026-12-18 | MARICO | don55 | 972 | 924 | 1044 | 51 | no | open | 1 | -2.3% | -1.6% | -1,246 |
| 2026-12-18 | MAHABANK | qdrop10 | 94.0 | 84.5 | 108.3 | 526 | no | open | 1 | -6.6% | -5.9% | -3,364 |
| 2026-12-18 | M&M | nr7 | 3460 | 3280 | 3730 | 14 | no | open | 1 | +0.7% | +1.4% | 223 |
| 2026-12-18 | LUPIN | don55 | 2285 | 2140 | 2505 | 21 | no | open | 1 | -5.1% | -4.4% | -2,562 |
| 2026-12-18 | KPRMILL | nr7 | 1258 | 1172 | 1388 | 39 | no | open | 1 | -1.6% | -0.9% | -891 |
| 2026-12-18 | KFINTECH | macd0 | 1016 | 936 | 1136 | 49 | no | open | 1 | -1.2% | -0.5% | -712 |
| 2026-12-18 | JYOTICNC | flag | 1180 | 1072 | 1342 | 42 | no | open | 1 | -1.4% | -0.8% | -830 |
| 2026-12-18 | INDUSINDBK | don55 | 1016 | 946 | 1122 | 49 | no | open | 1 | -2.0% | -1.4% | -1,122 |
| 2026-12-18 | IGIL | flag | 460.5 | 415.5 | 528.0 | 108 | no | open | 1 | +0.1% | +0.7% | -86 |

Full ledger: `journal/recommendations.json` (1658 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-24 (out-of-sample from 2024-12-21, 497 stocks). 6 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 240 | +1.47% | +1.33% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 997 | +1.28% | +1.13% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 224 | +1.26% | +1.11% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 803 | +1.26% | +1.11% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2050 | +0.95% | +0.80% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 737 | +0.88% | +0.73% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 162 | +0.79% | +0.64% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2536 | +0.66% | +0.51% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1472 | +0.63% | +0.48% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3100 | +0.61% | +0.46% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1695 | +0.40% | +0.25% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2478 | +0.38% | +0.23% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1067 | +0.31% | +0.16% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1338 | +0.26% | +0.11% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1863 | +0.24% | +0.09% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6475 | +0.23% | +0.08% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 856 | +0.19% | +0.04% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2820 | +0.17% | +0.02% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3123 | +0.16% | +0.01% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 2919 | +0.09% | -0.06% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9070 | +0.08% | -0.07% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 526 | +0.02% | -0.13% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 855 | +0.01% | -0.13% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1414 | -0.04% | -0.19% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1467 | -0.04% | -0.19% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 112 | -0.06% | -0.21% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 47 | -0.11% | -0.26% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1054 | -0.14% | -0.29% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1390 | -0.16% | -0.31% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-18 to 2026-12-18), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1451 | -0.20% | 41% | -4.99 | no | -97778 |
| 12:30 | 1451 | -0.03% | 46% | -1.24 | no | 24894 |
| 15:00 | 1451 | -0.09% | 40% | -7.1 | no | -26415 |

## Rule changes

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

Back-test 2015-11-24 to 2026-12-21 on 487 stocks; out of sample from 2023-12-22. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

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

