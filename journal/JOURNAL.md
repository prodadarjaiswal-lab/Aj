# Evidence Desk journal

Last updated by the daily run: **22 Dec 2026 16:57 IST**, market data as of the close of **2026-12-22**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,465.2 (above its 200-day average, so the desk used its rising-market rules). 497 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 1 for weak markets. Trade plans printed: 38, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1696 (814 closed, 882 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.5% | 2.73 | +2.1% | 3962 | +0.9% (t 1.65) | ENGINERSIN, FORCEMOT, GLENMARK, LAURUSLABS, POLYMED, STARHEALTH |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.4% | 2.72 | +2.0% | 2747 | +1.0% (t 1.93) | ACUTAAS, AUROPHARMA, BEML, COFORGE, COHANCE, DIVISLAB, HONASA, LAURUSLABS, PPLPHARMA |
| Up 10%+ in 10 days | leaning | +0.8% | 2.52 | +1.3% | 3901 | +0.5% (t 2.22) | SJVN |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.7% | 1.84 | +1.5% | 2923 | +0.7% (t 1.79) | CRAFTSMAN, HONASA, KALYANKJIL, MINDACORP, PNB, PTCIL |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.7% | -2.58 | -1.9% | 532 | -0.9% (t -1.37) | AAVAS, ABREL, ACC, AFCONS, AMBUJACEM, APTUS, AWL, BATAINDIA, BDL, BLS, BSOFT, CHOLAHLDNG +37 |
| Close back inside the lower Bollinger band | avoid | -1.5% | -2.13 | -0.2% | 2455 | -0.3% (t -0.67) | AADHARHFC, ANANTRAJ, BLUESTARCO, CANBK, GICRE, INDIANB, M&MFIN, PGEL, PNB, RADICO, RPOWER, SCI +1 |
| Factor: bottom 10% by last month's return (short-term reversal) | avoid | -1.3% | -1.72 | -1.6% | 532 | -0.0% (t -0.08) | ACC, ADANIENSOL, ADANIENT, ADANIGREEN, AFCONS, AMBUJACEM, APLAPOLLO, APTUS, ASHOKLEY, BANDHANBNK, CGCL, CHENNPETRO +37 |
| Close above a rising 200-day average, first day | avoid | -1.0% | -1.92 | -0.1% | 1228 | -0.1% (t -0.33) | CHOICEIN, SYNGENE |
| Close crosses below the 200-day average | avoid | -0.8% | -2.22 | +0.1% | 1729 | -0.4% (t -1.12) | ABBOTINDIA, ASIANPAINT, BAJAJFINSV, BRIGADE, CAMS, CARBORUNIV, CEATLTD, CGCL, DEEPAKNTR, DEVYANI, FORTIS, GODREJPROP +6 |
| Close crosses above the 200-day average | avoid | -0.7% | -1.65 | +0.2% | 1830 | -0.5% (t -1.81) | PGEL |
| 20-day EMA crosses above the 50-day EMA | avoid | -0.7% | -1.63 | -0.2% | 1222 | -0.3% (t -0.97) | TECHNOE |
| Stochastic(14,3) %K crosses above %D below 20 | avoid | -0.7% | -1.52 | +0.6% | 2950 | -0.3% (t -1.27) | AMBUJACEM, ATGL, CANBK, ESCORTS, FEDERALBNK, FIVESTAR, GRAVITA, IDEA, INOXWIND, IOB, J&KBANK, LINDEINDIA +12 |
| OBV crosses above its 20-day EMA | avoid | -0.4% | -1.91 | +0.6% | 6576 | -0.2% (t -1.77) | ANANTRAJ, GILLETTE, INFY, IRB, LAURUSLABS, POWERGRID, SBIN, SCI, TITAN |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-22: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 475 Nifty 500 stocks, Dhan daily data 2015-11-26 to 2026-12-22. In-sample: before 2023-12-23. Out-of-sample: 2023-12-23 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.72% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 5.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3084 | +2.0% (t 4.91) | 1537 | +1.2% (t 2.16) | +1.7% | 0.505 | 0.015386 | **near** |
| Gap up 3%+ that holds into the close | 3128 | +0.1% (t 0.3) | 1596 | +0.9% (t 2.05) | +1.8% | 0.6 | 0.020182 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10904 | +0.6% (t 2.13) | 6485 | +0.7% (t 1.92) | +1.1% | 0.516 | 0.027429 | **near** |
| MACD crosses below its signal line | 24580 | +0.1% (t 0.79) | 13098 | +0.2% (t 1.81) | +0.9% | 0.471 | 0.035148 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3746 | -0.0% (t -0.01) | 1836 | +1.5% (t 1.71) | +2.5% | 0.552 | 0.043633 | **drop** |
| Narrowest range in 7 days | 82149 | +0.0% (t 1.13) | 41083 | +0.1% (t 1.65) | +0.6% | 0.473 | 0.049471 | **near** |
| New 52-week closing high | 15795 | -0.0% (t -0.07) | 7726 | +0.4% (t 1.27) | +0.8% | 0.516 | 0.102042 | **drop** |
| Factor: highest 10% 60-day volatility | 3085 | +0.9% (t 1.89) | 1537 | +0.7% (t 1.27) | +1.2% | 0.478 | 0.102042 | **drop** |
| Within 3% of the 52-week high, first day | 14689 | +0.2% (t 0.69) | 7426 | +0.4% (t 1.06) | +0.8% | 0.522 | 0.144572 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61737 | +0.3% (t 2.34) | 31259 | +0.2% (t 1.05) | +0.6% | 0.472 | 0.146859 | **drop** |
| Down 10%+ in 5 days | 7331 | +0.4% (t 1.12) | 3325 | +0.4% (t 1.01) | +1.6% | 0.533 | 0.156248 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3733 | +0.4% (t 0.55) | 1708 | +0.7% (t 0.99) | +1.3% | 0.532 | 0.161087 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8586 | +0.3% (t 1.1) | 3564 | +0.2% (t 0.92) | +0.6% | 0.478 | 0.178786 | **drop** |
| Three down closes in a row above the 200-day average | 21723 | +0.5% (t 2.92) | 10839 | +0.2% (t 0.91) | +0.7% | 0.472 | 0.181411 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3083 | +1.7% (t 4.58) | 1537 | +0.5% (t 0.91) | +1.0% | 0.487 | 0.181411 | **drop** |
| New 52-week closing high on 1.5x average volume | 15058 | +0.3% (t 1.16) | 6389 | +0.4% (t 0.81) | +0.8% | 0.525 | 0.20897 | **drop** |
| Down day on 3x the 50-day average volume | 8025 | -0.0% (t -0.07) | 3721 | +0.1% (t 0.67) | +0.8% | 0.472 | 0.251429 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 304 | -1.3% (t -0.76) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Close above the prior 100-day high | 12515 | +0.1% (t 0.38) | 6040 | +0.2% (t 0.64) | +0.6% | 0.502 | 0.261086 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5105 | -0.0% (t -0.18) | 2310 | +0.2% (t 0.6) | +0.5% | 0.487 | 0.274253 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14419 | -0.2% (t -1.17) | 6757 | +0.1% (t 0.59) | +0.6% | 0.483 | 0.277595 | **drop** |
| Up day on 2x the 50-day average volume | 41561 | +0.2% (t 1.15) | 18275 | +0.1% (t 0.57) | +0.6% | 0.469 | 0.284339 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13747 | +0.3% (t 1.48) | 6525 | +0.2% (t 0.56) | +0.5% | 0.485 | 0.28774 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3084 | +0.5% (t 1.32) | 1537 | +0.2% (t 0.55) | +0.7% | 0.489 | 0.29116 | **drop** |
| Up 10%+ in 10 days | 17196 | +0.1% (t 0.55) | 8211 | +0.1% (t 0.45) | +0.5% | 0.489 | 0.326355 | **drop** |
| New 52-week closing low | 5975 | -0.2% (t -0.39) | 3019 | +0.2% (t 0.28) | +1.1% | 0.513 | 0.389739 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3313 | +0.2% (t 0.76) | 1587 | +0.1% (t 0.24) | +0.6% | 0.497 | 0.405165 | **drop** |
| Close above the prior 55-day high | 15881 | -0.0% (t -0.16) | 7611 | +0.1% (t 0.23) | +0.4% | 0.498 | 0.409046 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24448 | +0.1% (t 1.52) | 13258 | +0.0% (t 0.11) | +0.7% | 0.477 | 0.456205 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 9065 | +0.3% (t 1.8) | 3815 | +0.0% (t 0.01) | +0.4% | 0.458 | 0.496011 | **drop** |
| CCI(20) crosses above +100 | 32489 | +0.1% (t 0.85) | 15527 | -0.0% (t -0.02) | +0.4% | 0.479 | 0.507978 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6848 | -0.1% (t -0.4) | 3187 | -0.0% (t -0.08) | +0.2% | 0.464 | 0.531881 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 16096 | -0.0% (t -0.05) | 7395 | -0.0% (t -0.1) | +0.2% | 0.482 | 0.539828 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1770 | -0.4% (t -0.9) | 849 | -0.1% (t -0.12) | +0.4% | 0.496 | 0.547758 | **drop** |
| RSI(14) crosses back above 30 | 7068 | -0.3% (t -1.06) | 4273 | -0.1% (t -0.12) | +0.8% | 0.466 | 0.547758 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22711 | +0.0% (t 0.12) | 10106 | -0.0% (t -0.15) | +0.3% | 0.482 | 0.559618 | **drop** |
| Narrowest range in 4 days and an inside bar | 67604 | +0.1% (t 1.44) | 29052 | -0.0% (t -0.19) | +0.5% | 0.465 | 0.575345 | **drop** |
| Close above the prior 20-day high | 25108 | -0.2% (t -1.11) | 12252 | -0.1% (t -0.25) | +0.3% | 0.484 | 0.598706 | **drop** |
| RSI(14) falls back below 70 | 13643 | +0.2% (t 0.69) | 5458 | -0.1% (t -0.29) | +0.2% | 0.485 | 0.614092 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18879 | +0.0% (t 0.21) | 11141 | -0.0% (t -0.39) | +0.5% | 0.481 | 0.651732 | **drop** |
| Money Flow Index(14) under 20 | 6164 | -0.2% (t -1.03) | 3268 | -0.2% (t -0.52) | +0.6% | 0.477 | 0.698468 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4642 | -0.2% (t -0.79) | 2306 | -0.2% (t -0.64) | +0.5% | 0.454 | 0.738914 | **drop** |
| RSI(2) under 10 while above the 200-day average | 20029 | +0.4% (t 2.52) | 10375 | -0.1% (t -0.67) | +0.5% | 0.469 | 0.748571 | **drop** |
| MACD crosses above zero | 10454 | -0.0% (t -0.02) | 5515 | -0.1% (t -0.69) | +0.3% | 0.463 | 0.754903 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19365 | -0.1% (t -0.59) | 10195 | -0.1% (t -0.71) | -0.0% | 0.481 | 0.761148 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19569 | -0.1% (t -1.04) | 11041 | -0.2% (t -0.72) | +0.9% | 0.465 | 0.764238 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13684 | +0.1% (t 0.64) | 5457 | -0.3% (t -0.76) | +0.0% | 0.49 | 0.776373 | **drop** |
| OBV at a 50-day high while price is not | 22068 | +0.1% (t 0.52) | 10923 | -0.1% (t -0.77) | +0.4% | 0.456 | 0.77935 | **drop** |
| Factor: lowest 10% 60-day volatility | 3085 | -0.7% (t -2.1) | 1537 | -0.4% (t -0.77) | +0.1% | 0.465 | 0.77935 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1688 | -0.5% (t -1.58) | 1062 | -0.4% (t -0.88) | +0.4% | 0.444 | 0.81057 | **drop** |
| RSI(2) under 5 | 23081 | +0.2% (t 1.54) | 12548 | -0.2% (t -0.9) | +0.7% | 0.466 | 0.81594 | **drop** |
| TRIX(15) turns positive | 7512 | +0.0% (t 0.19) | 3760 | -0.3% (t -0.92) | -0.0% | 0.465 | 0.821214 | **drop** |
| Gap down 3%+ | 8156 | -0.4% (t -1.06) | 2927 | -0.5% (t -1.04) | +0.3% | 0.507 | 0.85083 | **drop** |
| Williams %R(14) crosses back above -80 | 38836 | -0.0% (t -0.49) | 22041 | -0.2% (t -1.05) | +0.8% | 0.472 | 0.853141 | **drop** |
| Bullish engulfing candle after a down day | 22322 | -0.0% (t -0.59) | 12604 | -0.1% (t -1.12) | +0.5% | 0.462 | 0.868643 | **drop** |
| 20-day rate of change turns positive | 30722 | +0.1% (t 1.45) | 16175 | -0.1% (t -1.13) | +0.5% | 0.471 | 0.870762 | **drop** |
| MACD crosses above its signal line below zero | 13448 | +0.0% (t 0.16) | 7993 | -0.3% (t -1.24) | +0.5% | 0.459 | 0.892512 | **drop** |
| Close crosses below the 200-day average | 9492 | -0.3% (t -2.15) | 5465 | -0.3% (t -1.25) | +0.4% | 0.442 | 0.89435 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15739 | -0.1% (t -0.42) | 9326 | -0.4% (t -1.28) | +0.7% | 0.481 | 0.899727 | **drop** |
| Money Flow Index(14) crosses above 80 | 15557 | -0.1% (t -0.43) | 7142 | -0.3% (t -1.29) | +0.0% | 0.467 | 0.901475 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15613 | +0.0% (t 0.29) | 7954 | -0.2% (t -1.36) | +0.2% | 0.46 | 0.913085 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5883 | -0.5% (t -2.28) | 2956 | -0.4% (t -1.42) | -0.1% | 0.472 | 0.922196 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13501 | -0.0% (t -0.25) | 7207 | -0.3% (t -1.46) | +0.2% | 0.464 | 0.927855 | **drop** |
| Close back inside the lower Bollinger band | 15740 | -0.0% (t -0.27) | 9331 | -0.5% (t -1.51) | +0.6% | 0.47 | 0.934478 | **drop** |
| Close crosses above the 20-day average | 36232 | +0.0% (t 0.31) | 19110 | -0.1% (t -1.53) | +0.6% | 0.474 | 0.936992 | **drop** |
| Close crosses above the 50-day average | 21296 | -0.2% (t -1.77) | 11553 | -0.3% (t -1.8) | +0.4% | 0.463 | 0.96407 | **drop** |
| Close above the Ichimoku cloud, first day | 16092 | -0.2% (t -1.5) | 8247 | -0.3% (t -1.82) | +0.3% | 0.464 | 0.96562 | **drop** |
| Hammer after a 5-day decline | 9442 | +0.0% (t 0.01) | 6078 | -0.4% (t -1.82) | +0.6% | 0.48 | 0.96562 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17104 | -0.0% (t -0.21) | 8341 | -0.5% (t -1.87) | +0.1% | 0.462 | 0.969258 | **drop** |
| CCI(20) crosses back above -100 | 26899 | -0.1% (t -1.13) | 16110 | -0.3% (t -1.89) | +0.6% | 0.47 | 0.970621 | **drop** |
| OBV crosses above its 20-day EMA | 35781 | -0.2% (t -3.12) | 18585 | -0.2% (t -1.92) | +0.5% | 0.468 | 0.972571 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3084 | -0.5% (t -0.97) | 1537 | -0.8% (t -1.93) | -0.3% | 0.429 | 0.973197 | **drop** |
| Close above a rising 200-day average, first day | 6379 | -0.1% (t -0.42) | 3556 | -0.7% (t -2.08) | +0.1% | 0.46 | 0.981237 | **drop** |
| Close crosses above the 200-day average | 9639 | -0.5% (t -3.42) | 5273 | -0.5% (t -2.09) | +0.2% | 0.458 | 0.981691 | **drop** |
| Parabolic SAR flips below price | 26814 | -0.1% (t -1.05) | 14455 | -0.2% (t -2.15) | +0.5% | 0.471 | 0.984222 | **drop** |
| RSI(14) crosses above 50 | 34165 | -0.1% (t -0.79) | 18046 | -0.3% (t -2.68) | +0.4% | 0.467 | 0.996319 | **drop** |
| Supertrend(10, 3) turns up | 7636 | -0.4% (t -2.11) | 4316 | -0.6% (t -2.93) | -0.1% | 0.451 | 0.998305 | **drop** |
| Relative strength line crosses above its 50-day average | 23834 | -0.3% (t -2.62) | 11622 | -0.3% (t -3.14) | +0.2% | 0.463 | 0.999155 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AUROPHARMA, BBOX, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DATAPATTNS, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GABRIEL, GLAND, GROWW, HFCL, HONASA, INOXINDIA, KARURVYSYA, LAURUSLABS, LENSKART, MAHABANK and 19 more
- near: Narrowest range in 7 days: AAVAS, ADANIENT, APOLLOHOSP, APOLLOTYRE, AVANTIFEED, BALRAMCHIN, BLUESTARCO, BPCL, CIPLA, CONCORDBIO, CROMPTON, EICHERMOT, EMAMILTD, EXIDEIND, FEDERALBNK, FORTIS, GABRIEL, GAIL, GODFRYPHLP, GODREJIND, HOMEFIRST, IGL, INDIACEM, IRFC, JAINREC, JINDALSAW, JSWENERGY, KAJARIACER, KSB, MAXHEALTH and 10 more
- near: Relative strength line vs Nifty at a 1-year high: ACUTAAS, AUROPHARMA, BEML, COFORGE, COHANCE, DIVISLAB, HONASA, LAURUSLABS, PPLPHARMA
- near: MACD crosses below its signal line: ABB, APOLLOHOSP, APOLLOTYRE, ASTRAL, BHARATFORG, BOSCHLTD, CAMS, CASTROLIND, CGCL, CHOICEIN, CHOLAHLDNG, CRAFTSMAN, CREDITACC, ENRIN, ETERNAL, FLUOROCHEM, FORTIS, GRAPHITE, HDBFS, JAINREC, JSWENERGY, KFINTECH, NAM-INDIA, NAVINFLUOR, NIACL, NLCINDIA, NMDC, OIL, PAGEIND, POLICYBZR and 5 more

## Every recommendation and what happened

The desk printed **1696 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 814 (target 188, stop 402, time exit 224); open: 882.
- All plans, including open ones marked to the last close: average -0.7%, -0.2% vs the Nifty, 0.466 beat the Nifty, Rs -641,923 if every plan had been taken.
- Closed plans only: average -1.0%, Rs -482,097.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 632 | 398 | 100 / 143 / 155 | +0.2% | -0.0% | -48,669 |
| nr7 | 325 | 117 | 34 / 74 / 9 | -0.8% | +0.1% | -196,935 |
| don55 | 296 | 133 | 27 / 81 / 25 | -0.9% | +0.0% | -117,495 |
| hi52v | 178 | 54 | 7 / 38 / 9 | -1.3% | -0.2% | -101,967 |
| qdrop10 | 119 | 40 | 6 / 28 / 6 | -2.9% | -2.1% | -117,265 |
| volbreak | 49 | 31 | 6 / 16 / 9 | -1.2% | -0.8% | -8,869 |
| macd0 | 41 | 13 | 4 / 9 / 0 | -1.1% | +0.3% | -26,927 |
| downtrend | 24 | 17 | 4 / 2 / 11 | +1.0% | -0.3% | 1,144 |
| qdrop | 24 | 10 | 0 / 10 / 0 | -3.1% | -2.4% | -23,030 |
| rsnew | 8 | 1 | 0 / 1 / 0 | -0.4% | +0.4% | -1,910 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 142 | -2.6% | 0.303 |
| rising | 956 | +0.3% | 0.506 |
| score0 | 289 | -2.2% | 0.304 |
| score2 | 486 | -1.3% | 0.34 |
| score4 | 300 | +0.3% | 0.443 |
| score6 | 153 | +1.4% | 0.516 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-22 | WELSPUNLIV | qdrop10 | 261.0 | 222.0 | 319.5 | 128 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | TRENT | nr7 | 3225 | 3005 | 3555 | 15 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | TITAN | macd0 | 4800 | 4555 | 5170 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | TDPOWERSYS | qdrop10 | 611 | 552 | 700 | 81 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | STARHEALTH | hi52v | 637 | 604 | 687 | 78 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | SJVN | don55 | 63.8 | 52.1 | 81.4 | 427 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | SCHNEIDER | qdrop10 | 1032 | 936 | 1176 | 48 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | SAILIFE | flag | 2120 | 1945 | 2385 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | RKFORGE | flag | 882 | 801 | 1004 | 56 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | RAINBOW | nr7 | 1316 | 1232 | 1442 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | RADICO | qdrop10 | 4240 | 3915 | 4730 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | POLYMED | hi52v | 1928 | 1756 | 2186 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | NAVINFLUOR | flag | 11625 | 10750 | 12950 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | MINDACORP | flag | 816 | 752 | 912 | 61 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | MAXHEALTH | nr7 | 1130 | 1052 | 1248 | 44 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | MANAPPURAM | qdrop10 | 239.0 | 215.25 | 274.75 | 209 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | LTTS | don55 | 4710 | 4400 | 5175 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | LAURUSLABS | hi52v | 2860 | 2605 | 3245 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | IIFL | qdrop10 | 444.0 | 353.5 | 580.0 | 55 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | HAL | rsnew | 5750 | 5350 | 6350 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | GLENMARK | hi52v | 3330 | 3120 | 3645 | 15 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | FORCEMOT | hi52v | 26300 | 23950 | 29850 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | ENGINERSIN | hi52v | 327.5 | 293.0 | 379.5 | 144 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | ENDURANCE | flag | 2920 | 2715 | 3230 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | EMAMILTD | nr7 | 410.0 | 387.0 | 444.5 | 121 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | CYIENT | don55 | 1494 | 1378 | 1668 | 33 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | CUPID | qdrop10 | 403.0 | 333.0 | 508.0 | 71 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | CUB | qdrop10 | 193.75 | 174.0 | 223.5 | 253 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | CROMPTON | nr7 | 224.5 | 206.25 | 252.0 | 222 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | BLUESTARCO | nr7 | 1698 | 1566 | 1896 | 29 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | BIOCON | flag | 432.0 | 408.0 | 468.0 | 115 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | BEML | rsnew | 2445 | 2200 | 2815 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | BELRISE | rsnew | 279.0 | 237.0 | 342.0 | 119 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | BANKINDIA | qdrop10 | 162.75 | 145.75 | 188.25 | 294 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | AVANTIFEED | nr7 | 815 | 711 | 971 | 48 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | ASTERDM | flag | 875 | 806 | 979 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | APOLLOHOSP | nr7 | 9610 | 9190 | 10240 | 5 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-22 | ACUTAAS | don55 | 4445 | 4055 | 5030 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-21 | ZENSARTECH | flag | 564 | 521 | 629 | 88 | no | open | 1 | -1.7% | -1.3% | -964 |
| 2026-12-21 | TRIDENT | flag | 25.25 | 22.75 | 29.0 | 1980 | no | open | 1 | -3.2% | -2.8% | -1,709 |
| 2026-12-21 | TDPOWERSYS | qdrop10 | 614 | 551 | 709 | 79 | no | open | 1 | -0.5% | -0.1% | -358 |
| 2026-12-21 | SWIGGY | flag | 213.0 | 187.5 | 251.25 | 196 | no | open | 1 | -3.0% | -2.6% | -1,363 |
| 2026-12-21 | SWANCORP | flag | 268.0 | 241.0 | 308.5 | 185 | no | open | 1 | -0.5% | -0.1% | -374 |
| 2026-12-21 | SUMICHEM | nr7 | 370.5 | 342.5 | 412.5 | 134 | no | open | 1 | -3.7% | -3.3% | -1,946 |
| 2026-12-21 | SOBHA | nr7 | 1318 | 1232 | 1448 | 37 | no | open | 1 | -3.5% | -3.1% | -1,820 |
| 2026-12-21 | SHRIPISTON | nr7 | 4520 | 4095 | 5160 | 11 | no | open | 1 | -1.0% | -0.6% | -632 |
| 2026-12-21 | SANSERA | nr7 | 5270 | 4910 | 5810 | 9 | no | open | 1 | -1.0% | -0.6% | -572 |
| 2026-12-21 | SAILIFE | flag | 2150 | 1975 | 2415 | 23 | no | open | 1 | -1.5% | -1.1% | -857 |
| 2026-12-21 | RRKABEL | qdrop10 | 1612 | 1488 | 1798 | 31 | no | open | 1 | -2.3% | -2.0% | -1,294 |
| 2026-12-21 | PRIVISCL | hi52v | 4180 | 3775 | 4790 | 11 | no | open | 1 | -0.5% | -0.1% | -348 |
| 2026-12-21 | PPLPHARMA | flag | 269.5 | 249.5 | 299.5 | 185 | no | open | 1 | +1.5% | +1.9% | 617 |
| 2026-12-21 | POLYMED | hi52v | 1886 | 1714 | 2144 | 26 | no | open | 1 | +2.2% | +2.6% | 969 |
| 2026-12-21 | PETRONET | nr7 | 332.5 | 308.0 | 369.5 | 150 | no | open | 1 | +1.5% | +1.9% | 625 |
| 2026-12-21 | NESTLEIND | nr7 | 1310 | 1256 | 1392 | 38 | no | open | 1 | +0.0% | +0.4% | -124 |
| 2026-12-21 | NAVINFLUOR | flag | 11725 | 10675 | 13300 | 4 | no | open | 1 | -0.8% | -0.4% | -473 |
| 2026-12-21 | MSUMI | nr7 | 42.0 | 39.55 | 45.7 | 1190 | no | open | 1 | -1.7% | -1.3% | -982 |
| 2026-12-21 | MOTILALOFS | nr7 | 1308 | 1198 | 1474 | 38 | no | open | 1 | -0.6% | -0.3% | -440 |
| 2026-12-21 | MANAPPURAM | qdrop10 | 247.0 | 224.25 | 281.25 | 202 | no | open | 1 | -3.2% | -2.9% | -1,741 |
| 2026-12-21 | M&M | nr7 | 3485 | 3310 | 3750 | 14 | no | open | 1 | -0.2% | +0.2% | -217 |
| 2026-12-21 | KOTAKBANK | nr7 | 522 | 499 | 557 | 95 | no | open | 1 | -1.5% | -1.1% | -860 |
| 2026-12-21 | JSWCEMENT | nr7 | 123.5 | 116.5 | 134.0 | 404 | no | open | 1 | -1.2% | -0.8% | -735 |
| 2026-12-21 | ITC | nr7 | 301.0 | 287.5 | 321.5 | 166 | no | open | 1 | +0.3% | +0.7% | 24 |
| 2026-12-21 | IOC | nr7 | 144.0 | 136.25 | 155.75 | 347 | no | open | 1 | +0.8% | +1.1% | 253 |
| 2026-12-21 | INOXINDIA | rsnew | 2685 | 2310 | 3250 | 13 | no | open | 1 | +0.9% | +1.2% | 213 |
| 2026-12-21 | INDIGO | nr7 | 5540 | 5190 | 6070 | 9 | no | open | 1 | -1.2% | -0.8% | -728 |
| 2026-12-21 | IIFL | qdrop10 | 458.5 | 305.5 | 688.0 | 32 | no | open | 1 | -3.1% | -2.8% | -498 |
| 2026-12-21 | HINDPETRO | nr7 | 390.0 | 364.5 | 428.5 | 128 | no | open | 1 | +0.7% | +1.1% | 240 |
| 2026-12-21 | HDFCBANK | nr7 | 868 | 836 | 916 | 57 | no | open | 1 | -0.4% | +0.0% | -312 |
| 2026-12-21 | HAL | rsnew | 5760 | 5330 | 6410 | 8 | no | open | 1 | -0.2% | +0.2% | -195 |
| 2026-12-21 | FORCEMOT | flag | 25950 | 23600 | 29500 | 1 | no | open | 1 | +1.4% | +1.8% | 305 |
| 2026-12-21 | ENGINERSIN | hi52v | 325.5 | 290.5 | 378.0 | 142 | no | open | 1 | +0.7% | +1.1% | 197 |
| 2026-12-21 | DATAPATTNS | hi52v | 5190 | 4680 | 5960 | 9 | no | open | 1 | +1.5% | +1.9% | 603 |
| 2026-12-21 | CUB | qdrop10 | 193.0 | 163.75 | 237.0 | 170 | no | open | 1 | +0.4% | +0.8% | 54 |
| 2026-12-21 | CROMPTON | don55 | 226.5 | 207.75 | 254.75 | 220 | no | open | 1 | -0.9% | -0.5% | -554 |
| 2026-12-21 | CONCORDBIO | flag | 578 | 529 | 652 | 86 | no | open | 1 | +0.4% | +0.8% | 95 |
| 2026-12-21 | COHANCE | flag | 555 | 501 | 636 | 90 | no | open | 1 | +3.7% | +4.1% | 1,716 |
| 2026-12-21 | BRITANNIA | nr7 | 4835 | 4630 | 5145 | 10 | no | open | 1 | -1.4% | -1.1% | -821 |
| 2026-12-21 | BIOCON | flag | 435.0 | 410.5 | 472.0 | 114 | no | open | 1 | -0.6% | -0.3% | -443 |
| 2026-12-21 | BELRISE | hi52v | 279.5 | 217.5 | 372.5 | 80 | no | open | 1 | -0.2% | +0.1% | -109 |
| 2026-12-21 | BBOX | nr7 | 1122 | 988 | 1324 | 37 | no | open | 1 | -0.2% | +0.2% | -174 |

Full ledger: `journal/recommendations.json` (1696 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-26 (out-of-sample from 2024-12-22, 497 stocks). 7 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 240 | +1.47% | +1.41% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1004 | +1.26% | +1.19% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 224 | +1.26% | +1.19% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 803 | +1.26% | +1.19% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2092 | +0.91% | +0.84% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 739 | +0.86% | +0.79% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | no | no | 162 | +0.79% | +0.73% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2556 | +0.63% | +0.57% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1473 | +0.62% | +0.56% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3114 | +0.62% | +0.55% | 0.434 | no |
| MACD crosses above its signal line while above zero | yes | no | 1696 | +0.40% | +0.33% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2506 | +0.35% | +0.28% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1070 | +0.31% | +0.24% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1342 | +0.27% | +0.20% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1866 | +0.26% | +0.19% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6515 | +0.22% | +0.16% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 858 | +0.19% | +0.12% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3132 | +0.18% | +0.12% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2842 | +0.17% | +0.10% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 2929 | +0.10% | +0.04% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9089 | +0.09% | +0.02% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 857 | +0.03% | -0.04% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 529 | +0.01% | -0.06% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1415 | -0.03% | -0.09% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1469 | -0.04% | -0.11% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 112 | -0.06% | -0.13% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 47 | -0.11% | -0.17% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1056 | -0.15% | -0.22% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1394 | -0.18% | -0.24% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-19 to 2026-12-21), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1424 | -0.18% | 41% | -4.57 | no | -83169 |
| 12:30 | 1424 | -0.03% | 45% | -1.31 | no | 17636 |
| 15:00 | 1424 | -0.09% | 40% | -6.92 | no | -19247 |

## Rule changes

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

Back-test 2015-11-26 to 2026-12-22 on 487 stocks; out of sample from 2023-12-23. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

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

