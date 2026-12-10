# Evidence Desk journal

Last updated by the daily run: **10 Dec 2026 16:54 IST**, market data as of the close of **2026-12-10**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,719.5 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 2 for weak markets. Trade plans printed: 55, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1292 (234 closed, 1058 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.76 | +2.2% | 4173 | +0.9% (t 1.66) | BBOX, GAIL, KPRMILL, ZENTEC |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.2% | 2.36 | +1.8% | 2836 | +1.0% (t 1.95) | ATHERENERG, GAIL, LAURUSLABS, PETRONET, SAILIFE |
| Up 10%+ in 10 days | leaning | +0.9% | 2.95 | +1.4% | 3873 | +0.5% (t 2.25) | ETERNAL, HFCL, MAHABANK |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.19 | +1.7% | 3013 | +0.6% (t 1.66) | BLUESTARCO, EIHOTEL, PETRONET, PHOENIXLTD |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.6% | -2.14 | -0.6% | 571 | -0.6% (t -1.14) | ABREL, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BLS, CESC, ECLERX, EIDPARRY, ESCORTS +37 |
| Close back inside the lower Bollinger band | avoid | -1.3% | -2.03 | +0.1% | 2475 | -0.4% (t -0.73) | ADANIPOWER, JSL, LINDEINDIA, NUVAMA |
| Close crosses below the 200-day average | avoid | -1.1% | -2.4 | +0.0% | 1681 | -0.3% (t -0.98) | CHENNPETRO, CUB, DEEPAKNTR, HEXT, HSCL, JINDALSTEL, JSWCEMENT, KAJARIACER, LICI, OFSS, POLYMED, RELIANCE +2 |
| Close above a rising 200-day average, first day | avoid | -1.0% | -2.07 | -0.0% | 1207 | -0.0% (t -0.15) | BANKINDIA, BIOCON, HBLENGINE |
| Close crosses above the 200-day average | avoid | -0.9% | -1.79 | +0.1% | 1769 | -0.4% (t -1.56) | BAJAJFINSV, BEL, HBLENGINE, HDFCLIFE |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | avoid | -0.4% | -1.51 | +0.5% | 3822 | -0.1% (t -0.33) | BAJAJFINSV, BHEL, CEATLTD, HAL, HINDPETRO, IOB, KFINTECH, LTFOODS, MARICO, PRESTIGE |
| OBV crosses above its 20-day EMA | avoid | -0.3% | -1.61 | +0.7% | 6570 | -0.2% (t -1.66) | AADHARHFC, AAVAS, ANANTRAJ, AWL, CARTRADE, CCL, CGCL, CONCORDBIO, HDFCLIFE, HFCL, IDFCFIRSTB, KFINTECH +6 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-10: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 474 Nifty 500 stocks, Dhan daily data 2015-11-13 to 2026-12-10. In-sample: before 2023-12-11. Out-of-sample: 2023-12-11 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.53% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 5.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Gap up 3%+ that holds into the close | 3133 | +0.1% (t 0.21) | 1597 | +0.9% (t 2.07) | +1.7% | 0.601 | 0.019226 | **near** |
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3079 | +1.9% (t 4.71) | 1533 | +0.9% (t 1.89) | +1.3% | 0.509 | 0.029379 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10840 | +0.6% (t 2.12) | 6574 | +0.7% (t 1.88) | +1.0% | 0.519 | 0.030054 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3757 | +0.0% (t 0.03) | 1819 | +1.5% (t 1.68) | +2.5% | 0.553 | 0.046479 | **near** |
| Narrowest range in 7 days | 82071 | +0.0% (t 1.1) | 41150 | +0.1% (t 1.65) | +0.6% | 0.475 | 0.049471 | **near** |
| Factor: top 10% by closeness to the 52-week high | 3197 | +0.5% (t 1.4) | 1659 | +0.6% (t 1.64) | +1.1% | 0.499 | 0.050503 | **drop** |
| Down 10%+ in 5 days | 7320 | +0.4% (t 1.03) | 3323 | +0.6% (t 1.48) | +1.7% | 0.536 | 0.069437 | **drop** |
| New 52-week closing high | 15527 | -0.0% (t -0.12) | 7947 | +0.5% (t 1.39) | +0.8% | 0.519 | 0.082264 | **drop** |
| MACD crosses below its signal line | 24352 | +0.0% (t 0.41) | 13239 | +0.1% (t 1.37) | +0.8% | 0.475 | 0.085343 | **drop** |
| Within 3% of the 52-week high, first day | 14435 | +0.1% (t 0.55) | 7631 | +0.5% (t 1.23) | +0.9% | 0.526 | 0.109349 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14379 | -0.2% (t -1.39) | 6847 | +0.2% (t 1.12) | +0.6% | 0.486 | 0.131357 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3079 | +1.5% (t 4.29) | 1533 | +0.6% (t 1.11) | +1.0% | 0.479 | 0.1335 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3676 | +0.4% (t 0.59) | 1767 | +0.8% (t 1.07) | +1.3% | 0.539 | 0.14231 | **drop** |
| Down day on 3x the 50-day average volume | 8006 | -0.0% (t -0.06) | 3722 | +0.2% (t 1.02) | +0.9% | 0.476 | 0.153864 | **drop** |
| New 52-week closing high on 1.5x average volume | 14808 | +0.3% (t 1.01) | 6600 | +0.5% (t 1.0) | +0.9% | 0.529 | 0.158655 | **drop** |
| Up day on 2x the 50-day average volume | 41297 | +0.2% (t 1.12) | 18389 | +0.1% (t 1.0) | +0.6% | 0.473 | 0.158655 | **drop** |
| Factor: highest 10% 60-day volatility | 3079 | +1.0% (t 1.94) | 1533 | +0.5% (t 0.82) | +0.9% | 0.457 | 0.206108 | **drop** |
| Close above the prior 100-day high | 12339 | +0.1% (t 0.32) | 6159 | +0.3% (t 0.8) | +0.6% | 0.506 | 0.211855 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61274 | +0.3% (t 2.24) | 31682 | +0.1% (t 0.71) | +0.5% | 0.476 | 0.238852 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5061 | -0.1% (t -0.5) | 2305 | +0.2% (t 0.65) | +0.5% | 0.487 | 0.257846 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8542 | +0.3% (t 1.22) | 3587 | +0.2% (t 0.64) | +0.4% | 0.478 | 0.261086 | **drop** |
| Up 10%+ in 10 days | 17128 | +0.1% (t 0.42) | 8183 | +0.2% (t 0.63) | +0.5% | 0.493 | 0.264347 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 8997 | +0.4% (t 1.86) | 3872 | +0.1% (t 0.56) | +0.5% | 0.463 | 0.28774 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6799 | +0.1% (t 0.25) | 3209 | +0.1% (t 0.52) | +0.3% | 0.47 | 0.301532 | **drop** |
| Close above the prior 55-day high | 15677 | -0.1% (t -0.25) | 7716 | +0.2% (t 0.49) | +0.4% | 0.501 | 0.312067 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13602 | +0.2% (t 1.01) | 6406 | +0.1% (t 0.43) | +0.4% | 0.492 | 0.333598 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24569 | +0.1% (t 1.22) | 13321 | +0.0% (t 0.4) | +0.7% | 0.478 | 0.344578 | **drop** |
| New 52-week closing low | 5984 | -0.2% (t -0.38) | 3002 | +0.2% (t 0.39) | +1.2% | 0.515 | 0.348268 | **drop** |
| Three down closes in a row above the 200-day average | 21549 | +0.5% (t 3.13) | 10962 | +0.0% (t 0.21) | +0.5% | 0.474 | 0.416834 | **drop** |
| CCI(20) crosses above +100 | 32266 | +0.1% (t 0.87) | 15588 | +0.0% (t 0.11) | +0.4% | 0.483 | 0.456205 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3079 | +0.4% (t 1.2) | 1533 | +0.0% (t 0.09) | +0.4% | 0.474 | 0.464144 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15895 | -0.0% (t -0.23) | 7474 | +0.0% (t 0.08) | +0.2% | 0.487 | 0.468119 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22528 | +0.0% (t 0.08) | 10203 | +0.0% (t 0.06) | +0.3% | 0.486 | 0.476078 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1767 | -0.4% (t -0.71) | 849 | +0.0% (t 0.01) | +0.5% | 0.498 | 0.496011 | **drop** |
| Close above the prior 20-day high | 24867 | -0.2% (t -1.13) | 12290 | -0.0% (t -0.04) | +0.2% | 0.488 | 0.515953 | **drop** |
| RSI(14) crosses back above 30 | 7133 | -0.3% (t -0.96) | 4273 | -0.1% (t -0.24) | +0.9% | 0.467 | 0.594835 | **drop** |
| Narrowest range in 4 days and an inside bar | 67533 | +0.1% (t 1.59) | 29110 | -0.0% (t -0.28) | +0.5% | 0.466 | 0.610261 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19593 | -0.1% (t -0.59) | 11059 | -0.1% (t -0.34) | +0.9% | 0.466 | 0.633072 | **drop** |
| Money Flow Index(14) under 20 | 6178 | -0.2% (t -0.85) | 3268 | -0.1% (t -0.36) | +0.6% | 0.479 | 0.640576 | **drop** |
| RSI(14) falls back below 70 | 13410 | +0.1% (t 0.6) | 5617 | -0.1% (t -0.41) | +0.1% | 0.496 | 0.659097 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19213 | -0.1% (t -0.56) | 10129 | -0.1% (t -0.42) | +0.0% | 0.485 | 0.662757 | **drop** |
| 20-day rate of change turns positive | 30707 | +0.1% (t 1.52) | 16075 | -0.1% (t -0.5) | +0.6% | 0.474 | 0.691462 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4644 | -0.1% (t -0.64) | 2295 | -0.2% (t -0.58) | +0.5% | 0.457 | 0.719043 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15684 | +0.0% (t 0.14) | 7862 | -0.1% (t -0.63) | +0.3% | 0.465 | 0.735653 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13497 | +0.1% (t 0.38) | 5563 | -0.2% (t -0.66) | -0.0% | 0.497 | 0.745373 | **drop** |
| TRIX(15) turns positive | 7498 | +0.0% (t 0.1) | 3646 | -0.2% (t -0.67) | +0.0% | 0.467 | 0.748571 | **drop** |
| MACD crosses above zero | 10483 | +0.0% (t 0.01) | 5438 | -0.1% (t -0.69) | +0.3% | 0.465 | 0.754903 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18779 | +0.0% (t 0.34) | 11159 | -0.1% (t -0.74) | +0.4% | 0.483 | 0.77035 | **drop** |
| Factor: lowest 10% 60-day volatility | 3079 | -0.9% (t -2.38) | 1533 | -0.4% (t -0.76) | +0.0% | 0.464 | 0.776373 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1699 | -0.5% (t -1.56) | 1052 | -0.4% (t -0.89) | +0.3% | 0.445 | 0.813267 | **drop** |
| Williams %R(14) crosses back above -80 | 38777 | +0.0% (t 0.06) | 22163 | -0.1% (t -0.9) | +0.8% | 0.474 | 0.81594 | **drop** |
| RSI(2) under 5 | 23006 | +0.2% (t 1.42) | 12517 | -0.2% (t -0.92) | +0.6% | 0.468 | 0.821214 | **drop** |
| Close crosses above the 20-day average | 36238 | +0.0% (t 0.07) | 19152 | -0.1% (t -1.03) | +0.6% | 0.477 | 0.848495 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5868 | -0.6% (t -2.48) | 2899 | -0.3% (t -1.04) | -0.1% | 0.474 | 0.85083 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15697 | -0.1% (t -0.63) | 9346 | -0.3% (t -1.1) | +0.8% | 0.482 | 0.864334 | **drop** |
| Gap down 3%+ | 8146 | -0.5% (t -1.22) | 2923 | -0.5% (t -1.11) | +0.2% | 0.511 | 0.8665 | **drop** |
| MACD crosses above its signal line below zero | 13646 | +0.0% (t 0.09) | 7971 | -0.3% (t -1.15) | +0.5% | 0.46 | 0.874928 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19834 | +0.4% (t 2.73) | 10522 | -0.2% (t -1.16) | +0.4% | 0.472 | 0.876976 | **drop** |
| Money Flow Index(14) crosses above 80 | 15410 | -0.1% (t -0.52) | 7125 | -0.3% (t -1.16) | -0.0% | 0.471 | 0.876976 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13546 | -0.0% (t -0.33) | 7142 | -0.2% (t -1.19) | +0.3% | 0.467 | 0.882977 | **drop** |
| Close crosses below the 200-day average | 9511 | -0.3% (t -1.82) | 5417 | -0.4% (t -1.42) | +0.3% | 0.443 | 0.922196 | **drop** |
| Close back inside the lower Bollinger band | 15720 | -0.0% (t -0.21) | 9350 | -0.3% (t -1.46) | +0.7% | 0.471 | 0.927855 | **drop** |
| OBV at a 50-day high while price is not | 21947 | +0.1% (t 0.46) | 10932 | -0.2% (t -1.49) | +0.2% | 0.459 | 0.931888 | **drop** |
| Bullish engulfing candle after a down day | 22290 | -0.0% (t -0.28) | 12498 | -0.2% (t -1.5) | +0.4% | 0.465 | 0.933193 | **drop** |
| Close above the Ichimoku cloud, first day | 16081 | -0.2% (t -1.48) | 8201 | -0.2% (t -1.52) | +0.3% | 0.467 | 0.935745 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17044 | -0.0% (t -0.05) | 8348 | -0.3% (t -1.72) | +0.2% | 0.465 | 0.957284 | **drop** |
| CCI(20) crosses back above -100 | 27017 | -0.1% (t -0.88) | 16143 | -0.3% (t -1.83) | +0.5% | 0.471 | 0.966375 | **drop** |
| Close crosses above the 50-day average | 21321 | -0.2% (t -1.66) | 11463 | -0.3% (t -1.91) | +0.4% | 0.464 | 0.971933 | **drop** |
| OBV crosses above its 20-day EMA | 35821 | -0.2% (t -3.1) | 18578 | -0.2% (t -1.92) | +0.4% | 0.47 | 0.972571 | **drop** |
| Hammer after a 5-day decline | 9406 | -0.0% (t -0.23) | 6078 | -0.2% (t -2.02) | +0.7% | 0.481 | 0.978308 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3079 | -0.6% (t -1.35) | 1533 | -0.9% (t -2.08) | -0.5% | 0.437 | 0.981237 | **drop** |
| Close crosses above the 200-day average | 9684 | -0.5% (t -3.03) | 5212 | -0.6% (t -2.15) | +0.0% | 0.458 | 0.984222 | **drop** |
| Close above a rising 200-day average, first day | 6407 | -0.0% (t -0.17) | 3535 | -0.6% (t -2.2) | +0.1% | 0.459 | 0.986097 | **drop** |
| Parabolic SAR flips below price | 26803 | -0.1% (t -0.99) | 14558 | -0.2% (t -2.2) | +0.4% | 0.472 | 0.986097 | **drop** |
| Relative strength line crosses above its 50-day average | 23778 | -0.3% (t -2.62) | 11700 | -0.3% (t -2.56) | +0.2% | 0.465 | 0.994766 | **drop** |
| RSI(14) crosses above 50 | 34167 | -0.1% (t -0.75) | 18036 | -0.2% (t -2.75) | +0.4% | 0.469 | 0.99702 | **drop** |
| Supertrend(10, 3) turns up | 7630 | -0.5% (t -2.2) | 4284 | -0.6% (t -2.97) | -0.2% | 0.452 | 0.998511 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, ADANIENSOL, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, BALRAMCHIN, BBOX, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GLAND, HEGAM, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, KIRLOSENG, LAURUSLABS and 19 more
- near: Narrowest range in 7 days: ABREL, AEGISLOG, AFCONS, ANGELONE, ASIANPAINT, ATUL, BAJAJ-AUTO, BAJAJFINSV, BALKRISIND, BALRAMCHIN, BHARATFORG, BLS, CEMPRO, CIPLA, COHANCE, DEVYANI, EICHERMOT, FEDERALBNK, FORTIS, GAIL, GICRE, GODREJCP, GRANULES, HEROMOTOCO, HYUNDAI, IDEA, IFCI, INDIAMART, INDUSTOWER, INFY and 26 more
- near: Relative strength line vs Nifty at a 1-year high: ATHERENERG, GAIL, LAURUSLABS, PETRONET, SAILIFE
- near: Close 15%+ below the 50-day average (stretched down): CHENNPETRO

## Every recommendation and what happened

The desk printed **1292 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 234 (target 100, stop 134, time exit 0); open: 1058.
- All plans, including open ones marked to the last close: average +0.3%, +0.1% vs the Nifty, 0.49 beat the Nifty, Rs -80,331 if every plan had been taken.
- Closed plans only: average +0.8%, Rs 7,660.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 514 | 123 | 59 / 64 / 0 | +0.7% | -0.1% | 10,627 |
| nr7 | 231 | 38 | 18 / 20 / 0 | +0.6% | +0.9% | -6,296 |
| don55 | 228 | 35 | 10 / 25 / 0 | -0.1% | +0.2% | -5,694 |
| hi52v | 123 | 12 | 1 / 11 / 0 | -0.3% | +0.2% | -45,576 |
| qdrop10 | 76 | 9 | 6 / 3 / 0 | -0.8% | -0.8% | -23,431 |
| volbreak | 47 | 10 | 2 / 8 / 0 | -0.9% | -0.9% | -3,327 |
| downtrend | 24 | 4 | 3 / 1 / 0 | +1.3% | -0.3% | 1,686 |
| qdrop | 24 | 1 | 0 / 1 / 0 | +1.2% | +1.1% | -3,365 |
| macd0 | 23 | 2 | 1 / 1 / 0 | -0.4% | +0.6% | -6,681 |
| rsnew | 2 | 0 | 0 / 0 / 0 | +3.9% | +4.7% | 1,727 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 99 | +0.5% | 0.394 |
| rising | 652 | +0.6% | 0.511 |
| score0 | 259 | -0.3% | 0.417 |
| score2 | 392 | -0.4% | 0.423 |
| score4 | 246 | +1.0% | 0.512 |
| score6 | 133 | +1.8% | 0.534 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-10 | ZENTEC | hi52v | 2040 | 1835 | 2350 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | WELSPUNLIV | flag | 291.0 | 265.5 | 329.5 | 171 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | ULTRACEMCO | nr7 | 12225 | 11550 | 13250 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | TRIDENT | don55 | 27.9 | 24.9 | 32.4 | 1666 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | TATACAP | nr7 | 339.0 | 311.5 | 380.5 | 147 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | SOLARINDS | flag | 20100 | 18725 | 22175 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | SHREECEM | nr7 | 23850 | 22750 | 25500 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | SCHNEIDER | flag | 1142 | 1028 | 1314 | 43 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | SAILIFE | don55 | 2030 | 1875 | 2265 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | PVRINOX | nr7 | 1676 | 1564 | 1844 | 29 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | PTCIL | qdrop10 | 24425 | 20700 | 30025 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | PRIVISCL | nr7 | 3875 | 3605 | 4280 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | PPLPHARMA | nr7 | 256.5 | 237.0 | 286.0 | 194 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | POLICYBZR | flag | 1226 | 1134 | 1364 | 40 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | NH | don55 | 2090 | 1970 | 2270 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | NAVINFLUOR | rsnew | 11450 | 10725 | 12550 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | NAUKRI | nr7 | 1284 | 1200 | 1410 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | MTARTECH | flag | 7190 | 6190 | 8690 | 5 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | MRF | nr7 | 128400.0 | 123400.0 | 135900.0 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | MEDANTA | nr7 | 1492 | 1400 | 1630 | 33 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | MCX | flag | 4100 | 3780 | 4580 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | MAXHEALTH | nr7 | 1064 | 984 | 1184 | 46 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | MARICO | nr7 | 938 | 893 | 1006 | 53 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | KPRMILL | hi52v | 1246 | 1158 | 1378 | 40 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | KIRLOSENG | flag | 1698 | 1548 | 1924 | 29 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | ITI | nr7 | 258.5 | 225.5 | 308.0 | 151 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | HEROMOTOCO | nr7 | 5410 | 5080 | 5910 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | HAL | flag | 5480 | 5150 | 5980 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | GRANULES | nr7 | 839 | 785 | 920 | 59 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | GODREJCP | nr7 | 892 | 838 | 973 | 56 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | GLENMARK | flag | 2990 | 2770 | 3320 | 16 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | GLAXO | flag | 2850 | 2655 | 3145 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | GICRE | nr7 | 335.0 | 317.0 | 362.0 | 149 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | GAIL | hi52v | 201.5 | 189.0 | 220.25 | 248 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | FORTIS | nr7 | 877 | 813 | 973 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | ETERNAL | don55 | 406.5 | 379.0 | 448.0 | 123 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | ENRIN | flag | 3415 | 3110 | 3875 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | DIVISLAB | flag | 12725 | 11975 | 13850 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | DEVYANI | nr7 | 125.0 | 116.75 | 137.5 | 400 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | CUPID | don55 | 470.0 | 418.5 | 547.5 | 97 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | CRAFTSMAN | don55 | 12750 | 11775 | 14225 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | COHANCE | nr7 | 570 | 513 | 656 | 87 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | CENTRALBK | don55 | 35.9 | 32.3 | 41.3 | 1388 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | BIOCON | don55 | 401.5 | 376.5 | 439.0 | 124 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | BHARATFORG | nr7 | 1894 | 1738 | 2128 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | BDL | flag | 1134 | 1048 | 1264 | 44 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | BBOX | hi52v | 1126 | 982 | 1342 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | BALRAMCHIN | nr7 | 697 | 643 | 778 | 71 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | BAJAJFINSV | nr7 | 1836 | 1740 | 1980 | 27 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | AZAD | flag | 2720 | 2495 | 3060 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | ASIANPAINT | nr7 | 2575 | 2465 | 2740 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | APARINDS | flag | 15275 | 13625 | 17750 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | ANGELONE | flag | 386.5 | 351.5 | 439.0 | 129 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | AEGISLOG | flag | 1382 | 1264 | 1560 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-10 | ABBOTINDIA | flag | 27500 | 26150 | 29550 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-09 | ZENTEC | hi52v | 2015 | 1765 | 2390 | 20 | no | open | 1 | +1.3% | +2.2% | 403 |
| 2026-12-09 | ZENSARTECH | don55 | 609 | 551 | 696 | 82 | no | open | 1 | -2.6% | -1.7% | -1,437 |
| 2026-12-09 | WOCKPHARMA | nr7 | 2420 | 2155 | 2820 | 18 | no | open | 1 | -1.8% | -0.9% | -894 |
| 2026-12-09 | WIPRO | don55 | 204.25 | 191.5 | 223.5 | 244 | no | open | 1 | -2.1% | -1.1% | -1,154 |
| 2026-12-09 | TRIDENT | don55 | 25.25 | 23.65 | 27.65 | 1980 | no | target | 1 | +9.5% | +10.4% | 4,627 |
| 2026-12-09 | TATAELXSI | don55 | 4180 | 3560 | 5110 | 8 | no | open | 1 | -3.5% | -2.5% | -1,250 |
| 2026-12-09 | TATACHEM | nr7 | 701 | 643 | 788 | 71 | no | open | 1 | +0.9% | +1.8% | 312 |
| 2026-12-09 | SYRMA | flag | 1660 | 1508 | 1888 | 30 | no | open | 1 | -1.4% | -0.5% | -832 |
| 2026-12-09 | SONACOMS | nr7 | 984 | 925 | 1073 | 50 | no | open | 1 | -1.0% | -0.1% | -618 |
| 2026-12-09 | SCHNEIDER | flag | 1172 | 1066 | 1332 | 42 | no | open | 1 | -2.6% | -1.6% | -1,383 |
| 2026-12-09 | SCHAEFFLER | nr7 | 3690 | 3435 | 4075 | 13 | no | open | 1 | +0.0% | +0.9% | -120 |
| 2026-12-09 | SBICARD | nr7 | 570 | 539 | 617 | 87 | no | open | 1 | -2.3% | -1.4% | -1,268 |
| 2026-12-09 | SANSERA | hi52v | 5390 | 4990 | 5990 | 9 | no | open | 1 | -0.5% | +0.4% | -360 |
| 2026-12-09 | RUBICON | flag | 1978 | 1720 | 2366 | 19 | no | open | 1 | +0.5% | +1.4% | 81 |
| 2026-12-09 | RKFORGE | nr7 | 818 | 757 | 910 | 61 | no | open | 1 | +0.9% | +1.8% | 327 |
| 2026-12-09 | RAINBOW | nr7 | 1342 | 1254 | 1474 | 37 | no | open | 1 | -0.7% | +0.2% | -479 |
| 2026-12-09 | PWL | don55 | 147.25 | 127.25 | 177.25 | 250 | no | open | 1 | -0.8% | +0.2% | -372 |
| 2026-12-09 | PTCIL | qdrop10 | 23725 | 19075 | 30700 | 1 | no | open | 1 | +2.9% | +3.8% | 631 |
| 2026-12-09 | PPLPHARMA | don55 | 258.0 | 238.5 | 287.5 | 193 | no | open | 1 | -0.5% | +0.4% | -381 |
| 2026-12-09 | POLICYBZR | flag | 1230 | 1134 | 1374 | 40 | no | open | 1 | -0.3% | +0.7% | -263 |
| 2026-12-09 | PNBHOUSING | nr7 | 1140 | 1058 | 1264 | 43 | no | open | 1 | -1.9% | -1.0% | -1,051 |
| 2026-12-09 | PETRONET | don55 | 346.5 | 323.0 | 382.0 | 144 | no | open | 1 | -0.3% | +0.7% | -269 |
| 2026-12-09 | NYKAA | hi52v | 381.5 | 354.5 | 422.0 | 131 | no | open | 1 | -3.0% | -2.0% | -1,618 |
| 2026-12-09 | NAVINFLUOR | hi52v | 11500 | 10725 | 12675 | 4 | no | open | 1 | -0.4% | +0.5% | -315 |
| 2026-12-09 | MTARTECH | flag | 7100 | 6030 | 8710 | 4 | no | open | 1 | +1.2% | +2.2% | 273 |

Full ledger: `journal/recommendations.json` (1292 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-13 (out-of-sample from 2024-12-10, 497 stocks). 7 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 236 | +1.52% | +1.29% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1012 | +1.38% | +1.15% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 246 | +1.34% | +1.11% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 806 | +1.24% | +1.01% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 1992 | +1.06% | +0.83% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 162 | +0.89% | +0.66% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 739 | +0.88% | +0.65% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2509 | +0.72% | +0.49% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1480 | +0.68% | +0.45% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3126 | +0.63% | +0.40% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2451 | +0.47% | +0.24% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1695 | +0.43% | +0.20% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1080 | +0.34% | +0.11% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 116 | +0.31% | +0.08% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6395 | +0.31% | +0.08% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 45 | +0.30% | +0.07% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1324 | +0.26% | +0.03% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | yes | no | 849 | +0.22% | -0.01% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1921 | +0.21% | -0.02% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2826 | +0.20% | -0.03% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3217 | +0.14% | -0.09% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 513 | +0.11% | -0.12% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9143 | +0.08% | -0.15% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 3004 | +0.06% | -0.17% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1479 | +0.03% | -0.20% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1410 | +0.02% | -0.21% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 883 | -0.00% | -0.23% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | yes | 1069 | -0.06% | -0.29% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1361 | -0.10% | -0.33% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-06 to 2026-12-09), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1703 | -0.21% | 41% | -5.75 | no | -43142 |
| 12:30 | 1703 | -0.06% | 43% | -2.65 | no | 53208 |
| 15:00 | 1703 | -0.09% | 42% | -8.13 | no | 1721 |

## Rule changes

- 2026-12-08: now a warning: Up-day volume 1.5x down-day volume over 50 days, above the 50-day average
- 2026-12-07: no longer favoured: Up day on 2x the 50-day average volume; now a warning: Close above a rising 200-day average, first day; no longer a warning: 20-day EMA crosses above the 50-day EMA
- 2026-12-04: no longer favoured: Factor: top 10% by 12-month return skipping the last month (momentum); no longer favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-03: Relative strength line crosses above its 50-day average removed from avoid; now favoured: Factor: top 10% by 12-month return skipping the last month (momentum); now favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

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

Back-test 2015-11-13 to 2026-12-10 on 486 stocks; out of sample from 2023-12-11. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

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

