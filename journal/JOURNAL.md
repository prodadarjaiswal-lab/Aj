# Evidence Desk journal

Last updated by the daily run: **07 Dec 2026 16:44 IST**, market data as of the close of **2026-12-07**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,921.2 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 9 for rising markets, 1 for weak markets. Trade plans printed: 88, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1102 (163 closed, 939 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.78 | +2.2% | 4200 | +0.9% (t 1.66) | ANTHEM, BEML, BOSCHLTD, DRREDDY, FLUOROCHEM, GAIL, JYOTICNC, LAURUSLABS, PRIVISCL, SAILIFE, TECHM, WOCKPHARMA |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.2% | 2.37 | +1.8% | 2843 | +1.0% (t 1.93) | ANTHEM, BEML, BOSCHLTD, COHANCE, FLUOROCHEM, LAURUSLABS, NAVINFLUOR |
| Up 10%+ in 10 days | leaning | +0.9% | 2.94 | +1.4% | 3885 | +0.5% (t 2.26) | ACUTAAS, AZAD, BALRAMCHIN, BBOX, BOSCHLTD, ECLERX, GESHIP, HCLTECH, INFY, JYOTICNC, LTTS, SAILIFE +5 |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.18 | +1.7% | 3018 | +0.6% (t 1.67) | BANKINDIA, BOSCHLTD, SAILIFE, TECHM |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.3% | -2.03 | +0.1% | 2476 | -0.4% (t -0.71) | AAVAS, ADANIPOWER, BAJAJ-AUTO, BAJAJFINSV, BANDHANBNK, BATAINDIA, CEATLTD, CROMPTON, CUB, JIOFIN, KARURVYSYA, M&MFIN +1 |
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.3% | -1.53 | -0.6% | 528 | -0.7% (t -1.22) | ABREL, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BLS, ECLERX, EIDPARRY, ESCORTS, FIRSTCRY +37 |
| Close crosses below the 200-day average | avoid | -1.1% | -2.4 | -0.0% | 1685 | -0.3% (t -0.84) | ABREL, CAMS, ELGIEQUIP, GMRAIRPORT, GODREJPROP, HFCL |
| Close above a rising 200-day average, first day | avoid | -1.0% | -2.07 | -0.0% | 1207 | -0.0% (t -0.15) | INDUSINDBK, ITCHOTELS, LTFOODS, OFSS, PERSISTENT |
| Close crosses above the 200-day average | avoid | -0.9% | -1.79 | +0.1% | 1771 | -0.4% (t -1.5) | COROMANDEL, GILLETTE, HDFCLIFE, INDUSINDBK, LICI, LTFOODS, LTM, OFSS, TATAELXSI |
| OBV crosses above its 20-day EMA | avoid | -0.3% | -1.62 | +0.7% | 6582 | -0.2% (t -1.6) | ANANTRAJ, BAJFINANCE, BPCL, DIXON, HBLENGINE, HINDCOPPER, HSCL, JIOFIN, LALPATHLAB, LT, MANAPPURAM, MPHASIS +9 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-07: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 474 Nifty 500 stocks, Dhan daily data 2015-11-10 to 2026-12-07. In-sample: before 2023-12-08. Out-of-sample: 2023-12-08 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.74% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 4.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3079 | +1.8% (t 4.77) | 1533 | +1.3% (t 2.22) | +1.8% | 0.515 | 0.013209 | **near** |
| Gap up 3%+ that holds into the close | 3134 | +0.1% (t 0.22) | 1590 | +0.8% (t 1.95) | +1.7% | 0.601 | 0.025588 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10841 | +0.5% (t 2.09) | 6576 | +0.7% (t 1.88) | +1.0% | 0.519 | 0.030054 | **near** |
| Narrowest range in 7 days | 82137 | +0.0% (t 0.93) | 40838 | +0.1% (t 1.84) | +0.6% | 0.476 | 0.032884 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3781 | +0.0% (t 0.02) | 1805 | +1.4% (t 1.6) | +2.4% | 0.552 | 0.054799 | **drop** |
| New 52-week closing high | 15507 | -0.0% (t -0.13) | 7940 | +0.5% (t 1.45) | +0.8% | 0.519 | 0.073529 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3078 | +1.5% (t 4.37) | 1533 | +0.7% (t 1.24) | +1.2% | 0.489 | 0.107488 | **drop** |
| Within 3% of the 52-week high, first day | 14424 | +0.2% (t 0.58) | 7621 | +0.4% (t 1.22) | +0.8% | 0.526 | 0.111232 | **drop** |
| Down 10%+ in 5 days | 7337 | +0.4% (t 1.04) | 3314 | +0.5% (t 1.11) | +1.6% | 0.537 | 0.1335 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14381 | -0.2% (t -1.38) | 6840 | +0.2% (t 1.11) | +0.6% | 0.486 | 0.1335 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3674 | +0.4% (t 0.57) | 1766 | +0.7% (t 1.01) | +1.2% | 0.539 | 0.156248 | **drop** |
| New 52-week closing high on 1.5x average volume | 14782 | +0.3% (t 1.02) | 6605 | +0.5% (t 1.0) | +0.8% | 0.529 | 0.158655 | **drop** |
| Up day on 2x the 50-day average volume | 41285 | +0.2% (t 1.1) | 18341 | +0.1% (t 0.96) | +0.6% | 0.474 | 0.168528 | **drop** |
| MACD crosses below its signal line | 24342 | +0.0% (t 0.29) | 13245 | +0.1% (t 0.93) | +0.7% | 0.475 | 0.176186 | **drop** |
| Down day on 3x the 50-day average volume | 8009 | +0.0% (t 0.05) | 3712 | +0.2% (t 0.87) | +0.8% | 0.475 | 0.19215 | **drop** |
| Factor: highest 10% 60-day volatility | 3079 | +1.0% (t 2.18) | 1533 | +0.6% (t 0.83) | +1.1% | 0.462 | 0.203269 | **drop** |
| Close above the prior 100-day high | 12324 | +0.1% (t 0.3) | 6148 | +0.3% (t 0.81) | +0.5% | 0.506 | 0.20897 | **drop** |
| Up 10%+ in 10 days | 17116 | +0.1% (t 0.43) | 8094 | +0.2% (t 0.72) | +0.5% | 0.495 | 0.235762 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8534 | +0.3% (t 1.23) | 3589 | +0.2% (t 0.67) | +0.4% | 0.478 | 0.251429 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5056 | -0.1% (t -0.42) | 2302 | +0.2% (t 0.64) | +0.4% | 0.487 | 0.261086 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61285 | +0.3% (t 2.33) | 31655 | +0.1% (t 0.61) | +0.5% | 0.476 | 0.270931 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6795 | +0.0% (t 0.11) | 3188 | +0.2% (t 0.57) | +0.2% | 0.47 | 0.284339 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 8995 | +0.3% (t 1.74) | 3871 | +0.1% (t 0.56) | +0.4% | 0.463 | 0.28774 | **drop** |
| Close above the prior 55-day high | 15660 | -0.1% (t -0.28) | 7698 | +0.2% (t 0.5) | +0.4% | 0.501 | 0.308538 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3079 | +0.3% (t 0.84) | 1533 | +0.2% (t 0.48) | +0.7% | 0.479 | 0.315614 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24574 | +0.1% (t 1.17) | 13288 | +0.0% (t 0.45) | +0.7% | 0.479 | 0.326355 | **drop** |
| New 52-week closing low | 6006 | -0.2% (t -0.28) | 2999 | +0.3% (t 0.45) | +1.2% | 0.516 | 0.326355 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13593 | +0.2% (t 1.0) | 6401 | +0.1% (t 0.37) | +0.3% | 0.492 | 0.355691 | **drop** |
| CCI(20) crosses above +100 | 32255 | +0.1% (t 0.81) | 15552 | +0.0% (t 0.2) | +0.4% | 0.483 | 0.42074 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15884 | -0.0% (t -0.25) | 7441 | +0.0% (t 0.06) | +0.2% | 0.487 | 0.476078 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22517 | +0.0% (t 0.04) | 10183 | +0.0% (t 0.02) | +0.3% | 0.485 | 0.492022 | **drop** |
| Close above the prior 20-day high | 24845 | -0.2% (t -1.16) | 12240 | +0.0% (t 0.02) | +0.2% | 0.488 | 0.492022 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19165 | -0.1% (t -0.65) | 10073 | -0.0% (t -0.08) | +0.0% | 0.486 | 0.531881 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3222 | +0.1% (t 0.38) | 1619 | -0.1% (t -0.11) | +0.4% | 0.487 | 0.543795 | **drop** |
| 20-day rate of change turns positive | 30705 | +0.1% (t 1.25) | 16001 | -0.0% (t -0.12) | +0.6% | 0.476 | 0.547758 | **drop** |
| Three down closes in a row above the 200-day average | 21544 | +0.5% (t 3.13) | 10966 | -0.0% (t -0.23) | +0.4% | 0.475 | 0.590954 | **drop** |
| RSI(14) crosses back above 30 | 7170 | -0.3% (t -1.0) | 4263 | -0.1% (t -0.25) | +0.9% | 0.467 | 0.598706 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15679 | +0.0% (t 0.2) | 7749 | -0.0% (t -0.32) | +0.3% | 0.466 | 0.625516 | **drop** |
| Narrowest range in 4 days and an inside bar | 67582 | +0.1% (t 1.58) | 28999 | -0.0% (t -0.33) | +0.4% | 0.467 | 0.6293 | **drop** |
| Money Flow Index(14) under 20 | 6199 | -0.1% (t -0.54) | 3267 | -0.1% (t -0.38) | +0.6% | 0.479 | 0.648027 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19625 | -0.1% (t -0.55) | 11056 | -0.1% (t -0.39) | +0.9% | 0.466 | 0.651732 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1766 | -0.5% (t -1.06) | 848 | -0.3% (t -0.41) | +0.2% | 0.498 | 0.659097 | **drop** |
| MACD crosses above zero | 10482 | +0.0% (t 0.02) | 5363 | -0.1% (t -0.49) | +0.3% | 0.467 | 0.687933 | **drop** |
| RSI(14) falls back below 70 | 13380 | +0.2% (t 0.8) | 5628 | -0.2% (t -0.5) | +0.1% | 0.497 | 0.691462 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4644 | -0.1% (t -0.64) | 2276 | -0.2% (t -0.55) | +0.5% | 0.459 | 0.70884 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18772 | +0.0% (t 0.27) | 11103 | -0.1% (t -0.59) | +0.4% | 0.484 | 0.722405 | **drop** |
| TRIX(15) turns positive | 7490 | +0.0% (t 0.0) | 3605 | -0.2% (t -0.77) | -0.0% | 0.467 | 0.77935 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13489 | +0.1% (t 0.38) | 5542 | -0.3% (t -0.77) | -0.1% | 0.496 | 0.77935 | **drop** |
| Williams %R(14) crosses back above -80 | 38814 | +0.0% (t 0.01) | 22140 | -0.1% (t -0.86) | +0.8% | 0.474 | 0.805105 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5867 | -0.6% (t -2.5) | 2868 | -0.2% (t -0.87) | -0.1% | 0.475 | 0.80785 | **drop** |
| Factor: lowest 10% 60-day volatility | 3079 | -0.7% (t -1.9) | 1533 | -0.5% (t -0.87) | +0.0% | 0.468 | 0.80785 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1700 | -0.5% (t -1.42) | 1047 | -0.4% (t -0.88) | +0.3% | 0.443 | 0.81057 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13546 | -0.0% (t -0.34) | 7065 | -0.1% (t -0.94) | +0.3% | 0.469 | 0.826391 | **drop** |
| RSI(2) under 5 | 23058 | +0.2% (t 1.55) | 12520 | -0.2% (t -1.01) | +0.6% | 0.468 | 0.843752 | **drop** |
| Money Flow Index(14) crosses above 80 | 15396 | -0.1% (t -0.54) | 7103 | -0.2% (t -1.02) | -0.0% | 0.472 | 0.846136 | **drop** |
| Close crosses above the 20-day average | 36250 | +0.0% (t 0.11) | 19099 | -0.1% (t -1.08) | +0.6% | 0.477 | 0.859929 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15751 | -0.1% (t -0.7) | 9339 | -0.3% (t -1.13) | +0.7% | 0.482 | 0.870762 | **drop** |
| MACD crosses above its signal line below zero | 13653 | +0.0% (t 0.1) | 7938 | -0.3% (t -1.17) | +0.5% | 0.46 | 0.879 | **drop** |
| Close crosses below the 200-day average | 9533 | -0.3% (t -1.68) | 5393 | -0.4% (t -1.21) | +0.3% | 0.442 | 0.886861 | **drop** |
| Close above the Ichimoku cloud, first day | 16085 | -0.2% (t -1.51) | 8152 | -0.2% (t -1.24) | +0.3% | 0.468 | 0.892512 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19852 | +0.4% (t 2.61) | 10532 | -0.3% (t -1.29) | +0.3% | 0.472 | 0.901475 | **drop** |
| OBV at a 50-day high while price is not | 21942 | +0.1% (t 0.46) | 10897 | -0.2% (t -1.37) | +0.2% | 0.46 | 0.914657 | **drop** |
| Gap down 3%+ | 8147 | -0.5% (t -1.25) | 2901 | -0.7% (t -1.42) | -0.1% | 0.511 | 0.922196 | **drop** |
| Close back inside the lower Bollinger band | 15791 | -0.1% (t -0.36) | 9341 | -0.4% (t -1.55) | +0.6% | 0.471 | 0.939429 | **drop** |
| Bullish engulfing candle after a down day | 22295 | -0.0% (t -0.27) | 12433 | -0.2% (t -1.61) | +0.3% | 0.466 | 0.946301 | **drop** |
| Close crosses above the 50-day average | 21331 | -0.2% (t -1.75) | 11400 | -0.3% (t -1.82) | +0.4% | 0.465 | 0.96562 | **drop** |
| CCI(20) crosses back above -100 | 27067 | -0.1% (t -0.94) | 16126 | -0.3% (t -1.9) | +0.5% | 0.471 | 0.971283 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17041 | -0.0% (t -0.15) | 8322 | -0.3% (t -1.91) | +0.2% | 0.465 | 0.971933 | **drop** |
| OBV crosses above its 20-day EMA | 35835 | -0.2% (t -3.05) | 18534 | -0.2% (t -1.94) | +0.4% | 0.471 | 0.97381 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3079 | -0.7% (t -1.61) | 1533 | -0.8% (t -2.01) | -0.3% | 0.434 | 0.977784 | **drop** |
| Parabolic SAR flips below price | 26807 | -0.1% (t -1.1) | 14546 | -0.2% (t -2.15) | +0.4% | 0.473 | 0.984222 | **drop** |
| Close crosses above the 200-day average | 9697 | -0.5% (t -3.0) | 5178 | -0.6% (t -2.18) | +0.0% | 0.458 | 0.985371 | **drop** |
| Close above a rising 200-day average, first day | 6424 | -0.0% (t -0.21) | 3519 | -0.6% (t -2.3) | +0.0% | 0.459 | 0.989276 | **drop** |
| Hammer after a 5-day decline | 9427 | -0.0% (t -0.35) | 6061 | -0.3% (t -2.41) | +0.6% | 0.481 | 0.992024 | **drop** |
| Relative strength line crosses above its 50-day average | 23791 | -0.3% (t -2.67) | 11682 | -0.3% (t -2.71) | +0.2% | 0.465 | 0.996636 | **drop** |
| RSI(14) crosses above 50 | 34185 | -0.1% (t -0.8) | 17972 | -0.2% (t -2.72) | +0.4% | 0.469 | 0.996736 | **drop** |
| Supertrend(10, 3) turns up | 7627 | -0.5% (t -2.27) | 4251 | -0.5% (t -2.87) | -0.1% | 0.455 | 0.997948 | **drop** |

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
- near: Narrowest range in 7 days: ABBOTINDIA, ACC, ADANIPOWER, AEGISLOG, AFCONS, AIAENG, AJANTPHARM, AMBUJACEM, ANANDRATHI, APLAPOLLO, APOLLOHOSP, ASTRAL, ATHERENERG, AWL, AZAD, BALKRISIND, BDL, BHEL, BRITANNIA, CENTRALBK, CHAMBLFERT, CIEINDIA, COCHINSHIP, COLPAL, CRISIL, CUB, CUMMINSIND, DABUR, FIVESTAR, GABRIEL and 56 more
- near: Relative strength line vs Nifty at a 1-year high: ANTHEM, BEML, BOSCHLTD, COHANCE, FLUOROCHEM, LAURUSLABS, NAVINFLUOR

## Every recommendation and what happened

The desk printed **1102 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 163 (target 59, stop 104, time exit 0); open: 939.
- All plans, including open ones marked to the last close: average +0.4%, -0.7% vs the Nifty, 0.418 beat the Nifty, Rs -26,112 if every plan had been taken.
- Closed plans only: average -0.5%, Rs -41,479.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 466 | 89 | 39 / 50 / 0 | +0.6% | -0.9% | 6,850 |
| don55 | 183 | 24 | 5 / 19 / 0 | -0.2% | -0.7% | -8,552 |
| nr7 | 173 | 25 | 9 / 16 / 0 | +1.1% | +0.5% | 22,933 |
| hi52v | 95 | 7 | 0 / 7 / 0 | +0.2% | -0.1% | -15,975 |
| qdrop10 | 66 | 4 | 2 / 2 / 0 | -0.8% | -1.7% | -18,414 |
| volbreak | 47 | 9 | 1 / 8 / 0 | -1.5% | -2.1% | -12,693 |
| downtrend | 24 | 4 | 3 / 1 / 0 | +1.3% | -1.0% | 1,488 |
| qdrop | 24 | 1 | 0 / 1 / 0 | +0.3% | -0.5% | -941 |
| macd0 | 23 | 0 | 0 / 0 / 0 | +0.1% | +0.6% | -808 |
| rsnew | 1 | 0 | 0 / 0 / 0 | n/a | n/a | 0 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 89 | -0.5% | 0.315 |
| rising | 511 | -0.2% | 0.403 |
| score0 | 240 | -1.1% | 0.304 |
| score2 | 382 | -1.3% | 0.393 |
| score4 | 234 | +0.2% | 0.483 |
| score6 | 129 | +1.2% | 0.504 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 | ZENSARTECH | macd0 | 570 | 521 | 644 | 87 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | WOCKPHARMA | hi52v | 2500 | 2230 | 2905 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | WIPRO | macd0 | 201.0 | 188.5 | 219.75 | 248 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | WELSPUNLIV | flag | 285.0 | 259.0 | 324.0 | 175 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | VBL | macd0 | 435.5 | 410.0 | 474.0 | 114 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | UPL | nr7 | 556 | 524 | 604 | 89 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | TORNTPHARM | flag | 5000 | 4770 | 5350 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | TECHM | hi52v | 963 | 873 | 1098 | 51 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | TCS | don55 | 2665 | 2445 | 2995 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | TATAELXSI | don55 | 4070 | 3470 | 4970 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | TATACOMM | macd0 | 1760 | 1656 | 1916 | 28 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | SYNGENE | don55 | 467.0 | 432.5 | 519.0 | 107 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | SWANCORP | volbreak | 256.0 | 224.5 | 303.5 | 158 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | STLTECH | qdrop10 | 605 | 522 | 730 | 60 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | STARHEALTH | don55 | 605 | 570 | 658 | 82 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | SRF | nr7 | 2625 | 2495 | 2820 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | SONACOMS | don55 | 979 | 918 | 1071 | 51 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | SIGNATURE | flag | 860 | 809 | 937 | 58 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | SBIN | nr7 | 1130 | 1078 | 1208 | 44 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | SAILIFE | hi52v | 1982 | 1716 | 2382 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | SAGILITY | macd0 | 47.1 | 42.7 | 53.7 | 1061 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | RUBICON | flag | 1970 | 1698 | 2378 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | RBLBANK | volbreak | 417.0 | 383.5 | 467.5 | 119 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | PWL | nr7 | 138.25 | 119.5 | 166.5 | 266 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | PRIVISCL | hi52v | 3895 | 3550 | 4415 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | PRESTIGE | flag | 1752 | 1594 | 1990 | 28 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | PPLPHARMA | macd0 | 255.0 | 235.0 | 285.0 | 196 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | PERSISTENT | macd0 | 6400 | 5930 | 7110 | 7 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | OBEROIRLTY | flag | 1910 | 1788 | 2094 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | NH | nr7 | 2030 | 1910 | 2210 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | NAVINFLUOR | don55 | 11050 | 10225 | 12300 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | NATCOPHARM | macd0 | 813 | 772 | 875 | 61 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | MCX | flag | 4070 | 3730 | 4580 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | MAHABANK | nr7 | 98.9 | 90.8 | 111.1 | 505 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | LUPIN | nr7 | 2100 | 1990 | 2265 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | LTTS | don55 | 4505 | 4195 | 4970 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | LINDEINDIA | nr7 | 6570 | 6040 | 7370 | 7 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | LAURUSLABS | hi52v | 2750 | 2525 | 3090 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | JYOTICNC | hi52v | 1184 | 1070 | 1356 | 42 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | J&KBANK | nr7 | 145.75 | 132.25 | 166.0 | 343 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | ITCHOTELS | flag | 197.0 | 184.0 | 216.5 | 253 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | IREDA | nr7 | 122.25 | 111.25 | 138.75 | 408 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | IRCON | nr7 | 107.0 | 97.25 | 121.75 | 467 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | INOXINDIA | flag | 2320 | 2105 | 2645 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | INFY | don55 | 1222 | 1130 | 1360 | 40 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | INDIANB | nr7 | 927 | 857 | 1032 | 53 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | IDFCFIRSTB | flag | 84.0 | 78.6 | 92.1 | 595 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | HINDUNILVR | don55 | 2230 | 2105 | 2420 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | HCLTECH | don55 | 1512 | 1378 | 1714 | 33 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | GRSE | nr7 | 2205 | 1990 | 2530 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | GLAND | nr7 | 3450 | 3215 | 3805 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | GILLETTE | don55 | 7650 | 7250 | 8250 | 6 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | GESHIP | don55 | 1722 | 1598 | 1908 | 29 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | GAIL | hi52v | 196.5 | 184.5 | 214.5 | 254 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | GABRIEL | nr7 | 1444 | 1314 | 1640 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | FSL | macd0 | 297.0 | 269.5 | 338.5 | 168 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | FLUOROCHEM | hi52v | 5400 | 4960 | 6060 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | EIHOTEL | flag | 353.5 | 327.5 | 392.5 | 141 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | DRREDDY | hi52v | 1436 | 1366 | 1542 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | DOMS | don55 | 2350 | 2170 | 2620 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | DIXON | macd0 | 13475 | 12275 | 15275 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | DEEPAKFERT | flag | 1512 | 1390 | 1696 | 33 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | DABUR | nr7 | 408.0 | 381.5 | 448.0 | 122 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | CYIENT | don55 | 1384 | 1238 | 1604 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | CUPID | don55 | 454.0 | 409.5 | 521.0 | 110 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | CUB | qdrop10 | 219.0 | 198.0 | 250.5 | 228 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | COHANCE | rsnew | 549 | 491 | 636 | 86 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | COFORGE | don55 | 2250 | 2085 | 2500 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | CIPLA | don55 | 1488 | 1420 | 1590 | 33 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | CEMPRO | qdrop10 | 1240 | 1110 | 1436 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | BRIGADE | flag | 605 | 561 | 671 | 82 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | BOSCHLTD | hi52v | 56300 | 51900 | 62900 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | BLUESTARCO | flag | 1760 | 1622 | 1968 | 28 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | BHEL | nr7 | 434.0 | 399.5 | 486.0 | 115 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | BEML | hi52v | 2435 | 2185 | 2810 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | BBOX | don55 | 1046 | 814 | 1394 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | BANKINDIA | don55 | 175.25 | 159.25 | 199.25 | 285 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | BANKBARODA | don55 | 292.5 | 274.0 | 320.5 | 170 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | BALKRISIND | nr7 | 2320 | 2165 | 2555 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-07 | AUROPHARMA | don55 | 1916 | 1804 | 2084 | 26 | no | open | 0 | n/a | n/a | 0 |

Full ledger: `journal/recommendations.json` (1102 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-10 (out-of-sample from 2024-12-07, 497 stocks). 9 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 235 | +1.55% | +1.43% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1005 | +1.42% | +1.30% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 249 | +1.30% | +1.18% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 802 | +1.23% | +1.11% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | yes | no | 158 | +1.08% | +0.96% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 1999 | +1.06% | +0.94% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 725 | +0.91% | +0.79% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2486 | +0.73% | +0.61% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1469 | +0.71% | +0.59% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3102 | +0.62% | +0.50% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | yes | no | 2425 | +0.46% | +0.34% | 0.434 | no |
| MACD crosses above its signal line while above zero | yes | no | 1690 | +0.44% | +0.31% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 117 | +0.43% | +0.30% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1061 | +0.39% | +0.27% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6322 | +0.34% | +0.21% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1311 | +0.28% | +0.15% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 836 | +0.27% | +0.14% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1924 | +0.21% | +0.09% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 41 | +0.20% | +0.08% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2802 | +0.20% | +0.07% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3210 | +0.17% | +0.05% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9096 | +0.08% | -0.04% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 505 | +0.08% | -0.04% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 3010 | +0.07% | -0.05% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1486 | +0.05% | -0.07% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 871 | +0.02% | -0.10% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1401 | +0.02% | -0.10% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1335 | -0.02% | -0.14% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1066 | -0.06% | -0.18% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-03 to 2026-12-04), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1747 | -0.22% | 42% | -6.28 | no | -58124 |
| 12:30 | 1747 | -0.06% | 44% | -2.52 | no | 39049 |
| 15:00 | 1747 | -0.10% | 44% | -8.74 | no | -38181 |

## Rule changes

- 2026-12-07: no longer favoured: Up day on 2x the 50-day average volume; now a warning: Close above a rising 200-day average, first day; no longer a warning: 20-day EMA crosses above the 50-day EMA
- 2026-12-04: no longer favoured: Factor: top 10% by 12-month return skipping the last month (momentum); no longer favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-03: Relative strength line crosses above its 50-day average removed from avoid; now favoured: Factor: top 10% by 12-month return skipping the last month (momentum); now favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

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

Back-test 2015-11-10 to 2026-12-07 on 487 stocks; out of sample from 2023-12-08. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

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

