# Evidence Desk journal

Last updated by the daily run: **09 Dec 2026 16:57 IST**, market data as of the close of **2026-12-09**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,963.3 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 2 for weak markets. Trade plans printed: 61, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1237 (210 closed, 1027 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.76 | +2.2% | 4173 | +0.9% (t 1.66) | ANURAS, BANKINDIA, BBOX, COHANCE, CUPID, ENGINERSIN, ETERNAL, FLUOROCHEM, LALPATHLAB, MAHABANK, MOTILALOFS, NAVINFLUOR +3 |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.2% | 2.36 | +1.8% | 2836 | +1.0% (t 1.95) | BANKINDIA, CUPID, ETERNAL, GLENMARK, MAHABANK, MOTILALOFS, SANSERA |
| Up 10%+ in 10 days | leaning | +0.9% | 2.95 | +1.4% | 3873 | +0.5% (t 2.25) | 360ONE, AEGISVOPAK, BALRAMCHIN, COFORGE, ENGINERSIN, GESHIP, KALYANKJIL, KPITTECH, PPLPHARMA, TRIDENT, WELCORP |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.19 | +1.7% | 3013 | +0.6% (t 1.66) | ETERNAL, FLUOROCHEM, MAHABANK, MOTILALOFS |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.6% | -2.14 | -0.6% | 571 | -0.6% (t -1.14) | ABREL, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BDL, BLS, ECLERX, EIDPARRY, ESCORTS +37 |
| Close back inside the lower Bollinger band | avoid | -1.3% | -2.03 | +0.1% | 2475 | -0.4% (t -0.73) | AAVAS, BAJAJHFL, TIMKEN |
| Close crosses below the 200-day average | avoid | -1.1% | -2.4 | +0.0% | 1681 | -0.3% (t -0.98) | BHARATFORG, EMAMILTD, HDFCLIFE |
| Close above a rising 200-day average, first day | avoid | -1.0% | -2.07 | -0.0% | 1207 | -0.0% (t -0.15) | AFFLE, CAMS, CARBORUNIV, ELGIEQUIP, ENDURANCE, EXIDEIND, FORCEMOT, GVT&D, HFCL, LTFOODS, OFSS, SCHNEIDER |
| Close crosses above the 200-day average | avoid | -0.9% | -1.79 | +0.1% | 1769 | -0.4% (t -1.56) | APOLLOTYRE, BIOCON, CAMS, CARBORUNIV, ELGIEQUIP, ENDURANCE, EXIDEIND, GVT&D, HEXT, HFCL, LTFOODS, OFSS +1 |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | avoid | -0.4% | -1.51 | +0.5% | 3822 | -0.1% (t -0.33) | BSOFT, CANBK, ELECON, ELGIEQUIP, RKFORGE, TECHM |
| OBV crosses above its 20-day EMA | avoid | -0.3% | -1.61 | +0.7% | 6570 | -0.2% (t -1.66) | ASTRAL, AZAD, BAJFINANCE, BEL, CAMS, CEMPRO, CGPOWER, CHOLAFIN, COCHINSHIP, CREDITACC, ENDURANCE, FINCABLES +12 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-09: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 474 Nifty 500 stocks, Dhan daily data 2015-11-13 to 2026-12-09. In-sample: before 2023-12-10. Out-of-sample: 2023-12-10 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.51% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 4.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Gap up 3%+ that holds into the close | 3133 | +0.1% (t 0.21) | 1597 | +0.9% (t 2.07) | +1.7% | 0.601 | 0.019226 | **near** |
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3079 | +1.9% (t 4.71) | 1533 | +0.9% (t 1.89) | +1.3% | 0.509 | 0.029379 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10840 | +0.6% (t 2.12) | 6572 | +0.7% (t 1.88) | +1.0% | 0.518 | 0.030054 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3757 | +0.0% (t 0.03) | 1815 | +1.5% (t 1.69) | +2.5% | 0.553 | 0.045514 | **near** |
| Factor: top 10% by closeness to the 52-week high | 3197 | +0.5% (t 1.4) | 1659 | +0.6% (t 1.64) | +1.1% | 0.499 | 0.050503 | **drop** |
| Narrowest range in 7 days | 82071 | +0.0% (t 1.1) | 41131 | +0.1% (t 1.57) | +0.6% | 0.475 | 0.058208 | **drop** |
| Down 10%+ in 5 days | 7320 | +0.4% (t 1.03) | 3319 | +0.6% (t 1.51) | +1.7% | 0.537 | 0.065522 | **drop** |
| MACD crosses below its signal line | 24352 | +0.0% (t 0.41) | 13231 | +0.1% (t 1.49) | +0.8% | 0.475 | 0.068112 | **drop** |
| New 52-week closing high | 15527 | -0.0% (t -0.12) | 7933 | +0.5% (t 1.41) | +0.8% | 0.519 | 0.07927 | **drop** |
| Within 3% of the 52-week high, first day | 14435 | +0.1% (t 0.55) | 7622 | +0.4% (t 1.2) | +0.8% | 0.525 | 0.11507 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14379 | -0.2% (t -1.39) | 6842 | +0.3% (t 1.16) | +0.6% | 0.486 | 0.123024 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3079 | +1.5% (t 4.29) | 1533 | +0.6% (t 1.11) | +1.0% | 0.479 | 0.1335 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3676 | +0.4% (t 0.59) | 1765 | +0.8% (t 1.08) | +1.3% | 0.539 | 0.140071 | **drop** |
| Down day on 3x the 50-day average volume | 8006 | -0.0% (t -0.06) | 3718 | +0.2% (t 1.04) | +0.9% | 0.476 | 0.14917 | **drop** |
| New 52-week closing high on 1.5x average volume | 14808 | +0.3% (t 1.01) | 6589 | +0.5% (t 1.02) | +0.9% | 0.529 | 0.153864 | **drop** |
| Up day on 2x the 50-day average volume | 41297 | +0.2% (t 1.12) | 18354 | +0.1% (t 0.92) | +0.6% | 0.473 | 0.178786 | **drop** |
| Factor: highest 10% 60-day volatility | 3079 | +1.0% (t 1.94) | 1533 | +0.5% (t 0.82) | +0.9% | 0.457 | 0.206108 | **drop** |
| Close above the prior 100-day high | 12339 | +0.1% (t 0.32) | 6144 | +0.3% (t 0.8) | +0.6% | 0.506 | 0.211855 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8542 | +0.3% (t 1.22) | 3586 | +0.2% (t 0.72) | +0.5% | 0.478 | 0.235762 | **drop** |
| Up 10%+ in 10 days | 17128 | +0.1% (t 0.42) | 8163 | +0.2% (t 0.66) | +0.5% | 0.493 | 0.254627 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61274 | +0.3% (t 2.24) | 31664 | +0.1% (t 0.66) | +0.5% | 0.476 | 0.254627 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5061 | -0.1% (t -0.5) | 2300 | +0.2% (t 0.57) | +0.4% | 0.487 | 0.284339 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 8997 | +0.4% (t 1.86) | 3871 | +0.1% (t 0.55) | +0.4% | 0.463 | 0.29116 | **drop** |
| Close above the prior 55-day high | 15677 | -0.1% (t -0.25) | 7698 | +0.2% (t 0.5) | +0.4% | 0.501 | 0.308538 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6799 | +0.1% (t 0.25) | 3200 | +0.1% (t 0.5) | +0.2% | 0.469 | 0.308538 | **drop** |
| New 52-week closing low | 5984 | -0.2% (t -0.38) | 3001 | +0.3% (t 0.42) | +1.2% | 0.515 | 0.337243 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24569 | +0.1% (t 1.22) | 13312 | +0.0% (t 0.4) | +0.7% | 0.479 | 0.344578 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13602 | +0.2% (t 1.01) | 6397 | +0.1% (t 0.36) | +0.3% | 0.491 | 0.359424 | **drop** |
| CCI(20) crosses above +100 | 32266 | +0.1% (t 0.87) | 15572 | +0.0% (t 0.15) | +0.4% | 0.483 | 0.440382 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15895 | -0.0% (t -0.23) | 7455 | +0.0% (t 0.09) | +0.2% | 0.488 | 0.464144 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3079 | +0.4% (t 1.2) | 1533 | +0.0% (t 0.09) | +0.4% | 0.474 | 0.464144 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22528 | +0.0% (t 0.08) | 10187 | +0.0% (t 0.03) | +0.3% | 0.486 | 0.488034 | **drop** |
| Close above the prior 20-day high | 24867 | -0.2% (t -1.13) | 12246 | -0.0% (t -0.03) | +0.2% | 0.488 | 0.511966 | **drop** |
| Three down closes in a row above the 200-day average | 21549 | +0.5% (t 3.13) | 10950 | -0.0% (t -0.17) | +0.4% | 0.474 | 0.567495 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1767 | -0.4% (t -0.71) | 848 | -0.1% (t -0.19) | +0.4% | 0.498 | 0.575345 | **drop** |
| RSI(14) crosses back above 30 | 7133 | -0.3% (t -0.96) | 4273 | -0.1% (t -0.24) | +0.9% | 0.467 | 0.594835 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19593 | -0.1% (t -0.59) | 11057 | -0.1% (t -0.32) | +0.9% | 0.466 | 0.625516 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19213 | -0.1% (t -0.56) | 10091 | -0.1% (t -0.34) | +0.0% | 0.485 | 0.633072 | **drop** |
| Money Flow Index(14) under 20 | 6178 | -0.2% (t -0.85) | 3268 | -0.1% (t -0.36) | +0.6% | 0.479 | 0.640576 | **drop** |
| 20-day rate of change turns positive | 30707 | +0.1% (t 1.52) | 16056 | -0.0% (t -0.44) | +0.6% | 0.475 | 0.670031 | **drop** |
| RSI(14) falls back below 70 | 13410 | +0.1% (t 0.6) | 5610 | -0.1% (t -0.45) | +0.1% | 0.496 | 0.673645 | **drop** |
| Narrowest range in 4 days and an inside bar | 67533 | +0.1% (t 1.59) | 29099 | -0.0% (t -0.48) | +0.4% | 0.466 | 0.684386 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15684 | +0.0% (t 0.14) | 7829 | -0.1% (t -0.5) | +0.3% | 0.465 | 0.691462 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4644 | -0.1% (t -0.64) | 2288 | -0.2% (t -0.56) | +0.5% | 0.458 | 0.71226 | **drop** |
| TRIX(15) turns positive | 7498 | +0.0% (t 0.1) | 3628 | -0.2% (t -0.64) | +0.0% | 0.467 | 0.738914 | **drop** |
| MACD crosses above zero | 10483 | +0.0% (t 0.01) | 5415 | -0.1% (t -0.67) | +0.3% | 0.465 | 0.748571 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18779 | +0.0% (t 0.34) | 11135 | -0.1% (t -0.67) | +0.4% | 0.484 | 0.748571 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13497 | +0.1% (t 0.38) | 5554 | -0.2% (t -0.7) | -0.0% | 0.497 | 0.758036 | **drop** |
| Factor: lowest 10% 60-day volatility | 3079 | -0.9% (t -2.38) | 1533 | -0.4% (t -0.76) | +0.0% | 0.464 | 0.776373 | **drop** |
| RSI(2) under 5 | 23006 | +0.2% (t 1.42) | 12516 | -0.2% (t -0.86) | +0.6% | 0.468 | 0.805105 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1699 | -0.5% (t -1.56) | 1051 | -0.4% (t -0.87) | +0.3% | 0.445 | 0.80785 | **drop** |
| Williams %R(14) crosses back above -80 | 38777 | +0.0% (t 0.06) | 22161 | -0.1% (t -0.9) | +0.8% | 0.474 | 0.81594 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5868 | -0.6% (t -2.48) | 2892 | -0.3% (t -0.99) | -0.0% | 0.474 | 0.838913 | **drop** |
| Close crosses above the 20-day average | 36238 | +0.0% (t 0.07) | 19137 | -0.1% (t -1.04) | +0.6% | 0.477 | 0.85083 | **drop** |
| Money Flow Index(14) crosses above 80 | 15410 | -0.1% (t -0.52) | 7110 | -0.2% (t -1.06) | -0.0% | 0.471 | 0.855428 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13546 | -0.0% (t -0.33) | 7114 | -0.2% (t -1.07) | +0.3% | 0.468 | 0.85769 | **drop** |
| Gap down 3%+ | 8146 | -0.5% (t -1.22) | 2923 | -0.5% (t -1.11) | +0.2% | 0.511 | 0.8665 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15697 | -0.1% (t -0.63) | 9343 | -0.3% (t -1.14) | +0.7% | 0.482 | 0.872857 | **drop** |
| MACD crosses above its signal line below zero | 13646 | +0.0% (t 0.09) | 7962 | -0.3% (t -1.15) | +0.5% | 0.46 | 0.874928 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19834 | +0.4% (t 2.73) | 10522 | -0.2% (t -1.16) | +0.4% | 0.472 | 0.876976 | **drop** |
| Close crosses below the 200-day average | 9511 | -0.3% (t -1.82) | 5406 | -0.4% (t -1.28) | +0.3% | 0.443 | 0.899727 | **drop** |
| Close back inside the lower Bollinger band | 15720 | -0.0% (t -0.21) | 9349 | -0.3% (t -1.45) | +0.7% | 0.471 | 0.926471 | **drop** |
| OBV at a 50-day high while price is not | 21947 | +0.1% (t 0.46) | 10905 | -0.2% (t -1.5) | +0.2% | 0.459 | 0.933193 | **drop** |
| Bullish engulfing candle after a down day | 22290 | -0.0% (t -0.28) | 12466 | -0.2% (t -1.57) | +0.4% | 0.466 | 0.941792 | **drop** |
| Close above the Ichimoku cloud, first day | 16081 | -0.2% (t -1.48) | 8177 | -0.2% (t -1.6) | +0.3% | 0.467 | 0.945201 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17044 | -0.0% (t -0.05) | 8338 | -0.3% (t -1.67) | +0.2% | 0.465 | 0.95254 | **drop** |
| Close crosses above the 50-day average | 21321 | -0.2% (t -1.66) | 11437 | -0.3% (t -1.81) | +0.4% | 0.465 | 0.964852 | **drop** |
| CCI(20) crosses back above -100 | 27017 | -0.1% (t -0.88) | 16139 | -0.3% (t -1.88) | +0.5% | 0.471 | 0.969946 | **drop** |
| OBV crosses above its 20-day EMA | 35821 | -0.2% (t -3.1) | 18556 | -0.2% (t -1.92) | +0.4% | 0.47 | 0.972571 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3079 | -0.6% (t -1.35) | 1533 | -0.9% (t -2.08) | -0.5% | 0.437 | 0.981237 | **drop** |
| Close crosses above the 200-day average | 9684 | -0.5% (t -3.03) | 5204 | -0.6% (t -2.15) | +0.0% | 0.458 | 0.984222 | **drop** |
| Parabolic SAR flips below price | 26803 | -0.1% (t -0.99) | 14549 | -0.2% (t -2.2) | +0.4% | 0.473 | 0.986097 | **drop** |
| Close above a rising 200-day average, first day | 6407 | -0.0% (t -0.17) | 3532 | -0.6% (t -2.22) | +0.0% | 0.46 | 0.986791 | **drop** |
| Hammer after a 5-day decline | 9406 | -0.0% (t -0.23) | 6070 | -0.3% (t -2.37) | +0.6% | 0.481 | 0.991106 | **drop** |
| RSI(14) crosses above 50 | 34167 | -0.1% (t -0.75) | 18018 | -0.2% (t -2.75) | +0.4% | 0.469 | 0.99702 | **drop** |
| Supertrend(10, 3) turns up | 7630 | -0.5% (t -2.2) | 4264 | -0.6% (t -2.92) | -0.2% | 0.453 | 0.99825 | **drop** |
| Relative strength line crosses above its 50-day average | 23778 | -0.3% (t -2.62) | 11684 | -0.3% (t -2.97) | +0.2% | 0.465 | 0.998511 | **drop** |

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
- near: Relative strength line vs Nifty at a 1-year high: BANKINDIA, CUPID, ETERNAL, GLENMARK, MAHABANK, MOTILALOFS, SANSERA
- near: Close 15%+ below the 50-day average (stretched down): PIIND, THANGAMAYL

## Every recommendation and what happened

The desk printed **1237 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 210 (target 91, stop 119, time exit 0); open: 1027.
- All plans, including open ones marked to the last close: average +0.8%, -0.2% vs the Nifty, 0.463 beat the Nifty, Rs 130,946 if every plan had been taken.
- Closed plans only: average +0.8%, Rs 16,287.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 496 | 111 | 55 / 56 / 0 | +1.1% | -0.5% | 48,710 |
| don55 | 220 | 32 | 9 / 23 / 0 | +0.5% | -0.0% | 50,611 |
| nr7 | 208 | 35 | 18 / 17 / 0 | +1.3% | +0.7% | 43,634 |
| hi52v | 119 | 11 | 1 / 10 / 0 | +0.5% | +0.2% | -5,345 |
| qdrop10 | 75 | 5 | 2 / 3 / 0 | -0.5% | -1.4% | -19,383 |
| volbreak | 47 | 10 | 2 / 8 / 0 | -0.7% | -1.4% | -1,039 |
| downtrend | 24 | 4 | 3 / 1 / 0 | +1.7% | -0.7% | 2,476 |
| qdrop | 24 | 1 | 0 / 1 / 0 | +1.6% | +0.6% | -1,090 |
| macd0 | 23 | 1 | 1 / 0 / 0 | +1.1% | +1.3% | 10,499 |
| rsnew | 1 | 0 | 0 / 0 / 0 | +4.2% | +4.1% | 1,873 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 98 | -0.1% | 0.388 |
| rising | 612 | +0.3% | 0.464 |
| score0 | 254 | -0.8% | 0.386 |
| score2 | 387 | -0.8% | 0.411 |
| score4 | 241 | +0.7% | 0.494 |
| score6 | 131 | +1.6% | 0.534 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-09 | ZENTEC | hi52v | 2015 | 1765 | 2390 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | ZENSARTECH | don55 | 609 | 551 | 696 | 82 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | WOCKPHARMA | nr7 | 2420 | 2155 | 2820 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | WIPRO | don55 | 204.25 | 191.5 | 223.5 | 244 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | TRIDENT | don55 | 25.25 | 23.65 | 27.65 | 1980 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | TATAELXSI | don55 | 4180 | 3560 | 5110 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | TATACHEM | nr7 | 701 | 643 | 788 | 71 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | SYRMA | flag | 1660 | 1508 | 1888 | 30 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | SONACOMS | nr7 | 984 | 925 | 1073 | 50 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | SCHNEIDER | flag | 1172 | 1066 | 1332 | 42 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | SCHAEFFLER | nr7 | 3690 | 3435 | 4075 | 13 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | SBICARD | nr7 | 570 | 539 | 617 | 87 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | SANSERA | hi52v | 5390 | 4990 | 5990 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | RUBICON | flag | 1978 | 1720 | 2366 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | RKFORGE | nr7 | 818 | 757 | 910 | 61 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | RAINBOW | nr7 | 1342 | 1254 | 1474 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | PWL | don55 | 147.25 | 127.25 | 177.25 | 250 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | PTCIL | qdrop10 | 23725 | 19075 | 30700 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | PPLPHARMA | don55 | 258.0 | 238.5 | 287.5 | 193 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | POLICYBZR | flag | 1230 | 1134 | 1374 | 40 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | PNBHOUSING | nr7 | 1140 | 1058 | 1264 | 43 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | PETRONET | don55 | 346.5 | 323.0 | 382.0 | 144 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | NYKAA | hi52v | 381.5 | 354.5 | 422.0 | 131 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | NAVINFLUOR | hi52v | 11500 | 10725 | 12675 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | MTARTECH | flag | 7100 | 6030 | 8710 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | MSUMI | nr7 | 40.75 | 38.6 | 44.0 | 1226 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | MOTILALOFS | hi52v | 1280 | 1172 | 1442 | 39 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | MCX | don55 | 4145 | 3820 | 4635 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | MAHABANK | hi52v | 105.75 | 94.25 | 123.0 | 434 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | LTTS | nr7 | 4555 | 4250 | 5015 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | LENSKART | nr7 | 716 | 643 | 826 | 68 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | LALPATHLAB | hi52v | 2045 | 1930 | 2220 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | KPITTECH | don55 | 588 | 516 | 696 | 69 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | KARURVYSYA | qdrop10 | 340.5 | 309.5 | 387.0 | 146 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | JSWCEMENT | nr7 | 126.75 | 119.25 | 138.0 | 394 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | JINDALSTEL | nr7 | 1148 | 1076 | 1256 | 43 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | J&KBANK | nr7 | 142.5 | 130.0 | 161.25 | 350 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | ITCHOTELS | flag | 199.75 | 187.75 | 217.75 | 250 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | INDIGO | nr7 | 5660 | 5320 | 6170 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | HCLTECH | don55 | 1604 | 1458 | 1824 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | HAL | flag | 5440 | 5100 | 5950 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | GRAVITA | nr7 | 1488 | 1382 | 1648 | 33 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | GLENMARK | flag | 3060 | 2865 | 3355 | 16 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | ETERNAL | hi52v | 402.5 | 375.0 | 444.0 | 124 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | ESCORTS | flag | 2565 | 2395 | 2820 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | ENGINERSIN | hi52v | 318.0 | 284.0 | 369.0 | 147 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | EIHOTEL | flag | 349.5 | 324.0 | 388.0 | 143 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | DRREDDY | nr7 | 1444 | 1378 | 1544 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | DIVISLAB | flag | 12625 | 11875 | 13750 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | DELHIVERY | nr7 | 467.0 | 437.5 | 511.5 | 107 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | CYIENT | don55 | 1462 | 1324 | 1670 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | CUPID | hi52v | 469.5 | 409.0 | 560.5 | 82 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | COHANCE | hi52v | 572 | 513 | 661 | 84 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | CHOLAFIN | nr7 | 1768 | 1650 | 1946 | 28 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | BBOX | hi52v | 1118 | 948 | 1374 | 29 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | BANKINDIA | hi52v | 181.5 | 165.25 | 206.0 | 275 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | APOLLOHOSP | nr7 | 9360 | 8940 | 9990 | 5 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | ANURAS | hi52v | 1418 | 1332 | 1548 | 35 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | AEGISLOG | flag | 1386 | 1262 | 1572 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | ADANIPOWER | qdrop10 | 185.75 | 164.75 | 217.25 | 238 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | 360ONE | don55 | 1284 | 1196 | 1416 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-08 | ZENTEC | flag | 1896 | 1710 | 2176 | 26 | no | open | 1 | +6.4% | +6.3% | 3,012 |
| 2026-12-08 | ZENSARTECH | don55 | 586 | 535 | 663 | 85 | no | open | 1 | +4.0% | +3.9% | 1,869 |
| 2026-12-08 | WIPRO | don55 | 202.25 | 189.75 | 221.0 | 247 | no | open | 1 | +1.0% | +0.9% | 379 |
| 2026-12-08 | WELSPUNLIV | flag | 287.5 | 262.0 | 326.0 | 173 | no | open | 1 | +1.5% | +1.4% | 637 |
| 2026-12-08 | VTL | nr7 | 529 | 494 | 582 | 94 | no | open | 1 | -0.2% | -0.3% | -214 |
| 2026-12-08 | VIJAYA | nr7 | 1640 | 1526 | 1812 | 30 | no | open | 1 | -2.5% | -2.6% | -1,365 |
| 2026-12-08 | VBL | don55 | 447.0 | 417.5 | 491.5 | 111 | no | open | 1 | -3.1% | -3.2% | -1,678 |
| 2026-12-08 | TCS | don55 | 2665 | 2485 | 2935 | 18 | no | open | 1 | +1.1% | +0.9% | 384 |
| 2026-12-08 | TATAINVEST | flag | 634 | 569 | 732 | 76 | no | open | 1 | -0.6% | -0.7% | -428 |
| 2026-12-08 | TATACOMM | nr7 | 1756 | 1654 | 1910 | 28 | no | open | 1 | +0.6% | +0.5% | 177 |
| 2026-12-08 | SYRMA | flag | 1668 | 1512 | 1902 | 29 | no | open | 1 | -0.4% | -0.6% | -336 |
| 2026-12-08 | STLTECH | qdrop10 | 589 | 510 | 708 | 63 | no | open | 1 | +5.0% | +4.9% | 1,753 |
| 2026-12-08 | STARHEALTH | hi52v | 630 | 594 | 684 | 79 | no | open | 1 | -1.0% | -1.1% | -622 |
| 2026-12-08 | SRF | don55 | 2720 | 2550 | 2975 | 18 | no | open | 1 | -0.8% | -0.9% | -531 |
| 2026-12-08 | SIGNATURE | don55 | 902 | 824 | 1019 | 55 | no | open | 1 | -1.1% | -1.2% | -680 |
| 2026-12-08 | SCHNEIDER | flag | 1136 | 1038 | 1284 | 44 | no | open | 1 | +3.1% | +3.0% | 1,433 |
| 2026-12-08 | SBILIFE | nr7 | 1820 | 1738 | 1944 | 27 | no | open | 1 | -0.1% | -0.3% | -193 |
| 2026-12-08 | SANSERA | don55 | 5190 | 4810 | 5760 | 9 | no | open | 1 | +3.9% | +3.8% | 1,699 |
| 2026-12-08 | SAILIFE | don55 | 2010 | 1825 | 2290 | 24 | no | open | 1 | -0.3% | -0.4% | -260 |

Full ledger: `journal/recommendations.json` (1237 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-13 (out-of-sample from 2024-12-09, 497 stocks). 7 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 237 | +1.48% | +1.24% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1010 | +1.41% | +1.17% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 249 | +1.30% | +1.06% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 806 | +1.21% | +0.97% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2004 | +1.05% | +0.82% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | yes | no | 160 | +1.01% | +0.78% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 734 | +0.91% | +0.67% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2503 | +0.73% | +0.49% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1481 | +0.68% | +0.45% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3142 | +0.61% | +0.37% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 44 | +0.57% | +0.33% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2437 | +0.47% | +0.24% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 117 | +0.43% | +0.19% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1695 | +0.43% | +0.19% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1078 | +0.37% | +0.14% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6373 | +0.32% | +0.09% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1323 | +0.29% | +0.05% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 845 | +0.26% | +0.03% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1925 | +0.21% | -0.02% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2827 | +0.20% | -0.04% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3216 | +0.16% | -0.08% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9162 | +0.08% | -0.16% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 515 | +0.08% | -0.16% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 3014 | +0.06% | -0.17% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1489 | +0.05% | -0.18% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 882 | +0.03% | -0.21% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1408 | +0.01% | -0.23% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1353 | -0.04% | -0.28% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | yes | 1069 | -0.06% | -0.29% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-05 to 2026-12-08), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1638 | -0.22% | 41% | -6.14 | no | -20966 |
| 12:30 | 1638 | -0.07% | 43% | -2.92 | no | 60140 |
| 15:00 | 1638 | -0.10% | 42% | -8.15 | no | -13163 |

## Rule changes

- 2026-12-08: now a warning: Up-day volume 1.5x down-day volume over 50 days, above the 50-day average
- 2026-12-07: no longer favoured: Up day on 2x the 50-day average volume; now a warning: Close above a rising 200-day average, first day; no longer a warning: 20-day EMA crosses above the 50-day EMA
- 2026-12-04: no longer favoured: Factor: top 10% by 12-month return skipping the last month (momentum); no longer favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-03: Relative strength line crosses above its 50-day average removed from avoid; now favoured: Factor: top 10% by 12-month return skipping the last month (momentum); now favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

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

Back-test 2015-11-13 to 2026-12-09 on 487 stocks; out of sample from 2023-12-10. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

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

