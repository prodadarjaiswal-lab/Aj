# Evidence Desk journal

Last updated by the daily run: **30 Nov 2026 16:43 IST**, market data as of the close of **2026-11-30**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 26,150.5 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 9 for rising markets, 1 for weak markets. Trade plans printed: 107, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 794 (51 closed, 743 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.83 | +2.2% | 4373 | +0.9% (t 1.59) | ABCAPITAL, ABDL, ACE, ANGELONE, ANTHEM, AUROPHARMA, BAJAJHLDNG, BEML, BOSCHLTD, CUPID, FEDERALBNK, GLAND +12 |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.2% | 2.36 | +1.8% | 2902 | +1.0% (t 1.87) | ABDL, DIVISLAB, ICICIBANK, IGIL, PRESTIGE |
| Up 10%+ in 10 days | leaning | +0.9% | 3.06 | +1.4% | 3979 | +0.5% (t 2.12) | BAJAJHLDNG, BLUESTARCO, CUPID, EIHOTEL, IDFCFIRSTB, INOXINDIA, ITCHOTELS, MCX, OBEROIRLTY, PRESTIGE, SIGNATURE, TATACHEM +3 |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.14 | +1.6% | 3065 | +0.6% (t 1.67) | FORCEMOT, GLAND, ITCHOTELS, PHOENIXLTD, TECHM |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.58 | +1.2% | 8395 | +0.6% (t 2.6) | ABCAPITAL, AFFLE, ANGELONE, ANTHEM, APLAPOLLO, ASHOKLEY, ASIANPAINT, BAJAJ-AUTO, BAJAJHLDNG, BDL, BEML, BHARATFORG +62 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.4% | -1.74 | -0.7% | 619 | -0.6% (t -1.07) | AAVAS, ABREL, ACC, AFCONS, AMBUJACEM, AWL, BATAINDIA, BDL, COCHINSHIP, EIDPARRY, FIRSTCRY, FIVESTAR +37 |
| Close back inside the lower Bollinger band | avoid | -1.3% | -2.04 | +0.1% | 2485 | -0.3% (t -0.59) | APLAPOLLO, IDBI, OFSS, SHRIPISTON, TBOTEK, WHIRLPOOL, ZYDUSLIFE |
| Factor: bottom 10% by last month's return (short-term reversal) | avoid | -1.1% | -1.94 | -0.4% | 619 | -0.1% (t -0.4) | AIAENG, APARINDS, APLAPOLLO, APTUS, ASTRAL, BHARTIHEXA, BSOFT, CAPLIPOINT, CHENNPETRO, CLEAN, CONCORDBIO, CRISIL +37 |
| Close crosses below the 200-day average | avoid | -1.0% | -2.41 | +0.0% | 1693 | -0.3% (t -0.93) | HBLENGINE, IOC |
| Close above a rising 200-day average, first day | avoid | -0.9% | -2.06 | +0.1% | 1222 | -0.1% (t -0.2) | CAMS, CARBORUNIV, DEVYANI, ENRIN, GODREJIND, GVT&D, JINDALSTEL, JSWCEMENT, POLYMED, SIEMENS |
| Close crosses above the 200-day average | avoid | -0.7% | -1.68 | +0.2% | 1796 | -0.5% (t -1.69) | ABREL, AUBANK, CANBK, CARBORUNIV, COROMANDEL, ENRIN, GODREJIND, GVT&D, INFY, JINDALSTEL, JSL, JSWCEMENT +6 |
| 20-day EMA crosses above the 50-day EMA | avoid | -0.6% | -1.54 | -0.0% | 1207 | -0.3% (t -0.93) | ABB, CHOICEIN, DIXON, GICRE, GVT&D, ICICILIFE, MFSL, SRF, TIMKEN, VBL |
| OBV crosses above its 20-day EMA | avoid | -0.3% | -1.54 | +0.7% | 6667 | -0.2% (t -1.71) | ABBOTINDIA, ASTRAL, BAJAJ-AUTO, BAJAJHFL, CHOLAFIN, CIEINDIA, CUMMINSIND, ENDURANCE, GRASIM, GVT&D, HONAUT, IKS +31 |

### Market type history (from this journal)

- 2026-11-26 to 2026-11-30: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 473 Nifty 500 stocks, Dhan daily data 2015-11-03 to 2026-11-30. In-sample: before 2023-12-01. Out-of-sample: 2023-12-01 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.71% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 1.** Relative strength line crosses above its 50-day average

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 4.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3074 | +1.6% (t 4.02) | 1533 | +1.3% (t 2.35) | +1.9% | 0.524 | 0.009387 | **near** |
| Gap up 3%+ that holds into the close | 3125 | +0.1% (t 0.15) | 1582 | +0.9% (t 2.02) | +1.8% | 0.607 | 0.021692 | **near** |
| MACD crosses below its signal line | 24343 | +0.1% (t 0.87) | 13258 | +0.2% (t 1.74) | +0.9% | 0.476 | 0.04093 | **near** |
| Down 10%+ in 5 days | 7469 | +0.4% (t 1.11) | 3300 | +0.7% (t 1.68) | +1.9% | 0.538 | 0.046479 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10823 | +0.5% (t 1.99) | 6619 | +0.6% (t 1.62) | +1.0% | 0.521 | 0.052616 | **drop** |
| Close 15%+ below the 50-day average (stretched down) | 3837 | +0.0% (t 0.04) | 1773 | +1.4% (t 1.55) | +2.5% | 0.554 | 0.060571 | **drop** |
| Narrowest range in 7 days | 82151 | +0.0% (t 1.03) | 40788 | +0.1% (t 1.44) | +0.6% | 0.477 | 0.074934 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3176 | +0.4% (t 1.15) | 1559 | +0.6% (t 1.19) | +1.2% | 0.525 | 0.117023 | **drop** |
| New 52-week closing high | 15359 | -0.0% (t -0.03) | 8064 | +0.4% (t 1.15) | +0.8% | 0.521 | 0.125072 | **drop** |
| Up day on 2x the 50-day average volume | 41114 | +0.1% (t 0.9) | 18331 | +0.2% (t 1.09) | +0.7% | 0.478 | 0.137857 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3073 | +1.2% (t 3.06) | 1533 | +0.6% (t 1.01) | +1.2% | 0.506 | 0.156248 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3649 | +0.3% (t 0.46) | 1786 | +0.7% (t 0.97) | +1.3% | 0.542 | 0.166023 | **drop** |
| Down day on 3x the 50-day average volume | 8026 | -0.0% (t -0.21) | 3698 | +0.2% (t 0.91) | +0.9% | 0.478 | 0.181411 | **drop** |
| Within 3% of the 52-week high, first day | 14301 | +0.2% (t 0.6) | 7720 | +0.3% (t 0.9) | +0.8% | 0.526 | 0.18406 | **drop** |
| Factor: highest 10% 60-day volatility | 3075 | +0.9% (t 2.1) | 1533 | +0.5% (t 0.8) | +1.1% | 0.476 | 0.211855 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14378 | -0.2% (t -1.39) | 6859 | +0.2% (t 0.74) | +0.6% | 0.487 | 0.22965 | **drop** |
| New 52-week closing high on 1.5x average volume | 14615 | +0.3% (t 1.05) | 6747 | +0.4% (t 0.71) | +0.7% | 0.532 | 0.238852 | **drop** |
| Up 10%+ in 10 days | 17034 | +0.0% (t 0.21) | 8076 | +0.2% (t 0.69) | +0.6% | 0.498 | 0.245097 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 301 | -1.3% (t -0.76) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5002 | -0.1% (t -0.37) | 2344 | +0.2% (t 0.64) | +0.5% | 0.488 | 0.261086 | **drop** |
| Close above the prior 100-day high | 12205 | +0.1% (t 0.19) | 6232 | +0.2% (t 0.57) | +0.5% | 0.509 | 0.284339 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 8933 | +0.3% (t 1.61) | 3894 | +0.1% (t 0.54) | +0.5% | 0.468 | 0.294599 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24527 | +0.1% (t 1.47) | 13145 | +0.1% (t 0.49) | +0.8% | 0.482 | 0.312067 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13546 | +0.3% (t 1.02) | 6437 | +0.1% (t 0.4) | +0.4% | 0.493 | 0.344578 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61143 | +0.3% (t 2.26) | 31829 | +0.1% (t 0.36) | +0.5% | 0.477 | 0.359424 | **drop** |
| New 52-week closing low | 6034 | -0.2% (t -0.29) | 2937 | +0.2% (t 0.33) | +1.2% | 0.519 | 0.3707 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8466 | +0.3% (t 1.36) | 3639 | +0.1% (t 0.32) | +0.4% | 0.481 | 0.374484 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1766 | -0.5% (t -1.05) | 847 | +0.2% (t 0.3) | +0.7% | 0.499 | 0.382089 | **drop** |
| Three down closes in a row above the 200-day average | 21555 | +0.5% (t 3.01) | 10999 | +0.1% (t 0.3) | +0.6% | 0.476 | 0.382089 | **drop** |
| Close above the prior 55-day high | 15515 | -0.1% (t -0.35) | 7794 | +0.1% (t 0.22) | +0.4% | 0.503 | 0.412936 | **drop** |
| CCI(20) crosses above +100 | 32085 | +0.1% (t 0.81) | 15533 | +0.0% (t 0.15) | +0.5% | 0.487 | 0.440382 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6719 | +0.0% (t 0.17) | 3243 | +0.0% (t 0.01) | +0.2% | 0.469 | 0.496011 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3074 | -0.1% (t -0.34) | 1533 | -0.0% (t -0.01) | +0.6% | 0.482 | 0.503989 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19635 | -0.2% (t -1.17) | 10999 | -0.0% (t -0.03) | +1.1% | 0.468 | 0.511966 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22342 | -0.0% (t -0.13) | 10218 | -0.0% (t -0.03) | +0.4% | 0.491 | 0.511966 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15725 | +0.0% (t 0.07) | 7508 | -0.0% (t -0.07) | +0.2% | 0.49 | 0.527903 | **drop** |
| Close above the prior 20-day high | 24630 | -0.2% (t -1.29) | 12285 | -0.0% (t -0.09) | +0.3% | 0.492 | 0.535856 | **drop** |
| Money Flow Index(14) under 20 | 6244 | -0.2% (t -0.98) | 3242 | -0.0% (t -0.1) | +0.8% | 0.481 | 0.539828 | **drop** |
| RSI(14) crosses back above 30 | 7225 | -0.3% (t -1.04) | 4194 | -0.1% (t -0.15) | +1.0% | 0.472 | 0.559618 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4641 | -0.2% (t -1.02) | 2168 | -0.1% (t -0.29) | +0.7% | 0.473 | 0.614092 | **drop** |
| 20-day rate of change turns positive | 30692 | +0.1% (t 1.12) | 15833 | -0.0% (t -0.37) | +0.6% | 0.478 | 0.644309 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19018 | -0.1% (t -0.57) | 10180 | -0.1% (t -0.51) | +0.0% | 0.488 | 0.694974 | **drop** |
| Narrowest range in 4 days and an inside bar | 67620 | +0.1% (t 1.39) | 29036 | -0.0% (t -0.51) | +0.5% | 0.468 | 0.694974 | **drop** |
| RSI(14) falls back below 70 | 13286 | +0.2% (t 0.97) | 5713 | -0.2% (t -0.53) | +0.1% | 0.498 | 0.701944 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18716 | +0.0% (t 0.2) | 11053 | -0.1% (t -0.56) | +0.5% | 0.487 | 0.71226 | **drop** |
| MACD crosses above zero | 10440 | -0.0% (t -0.04) | 5331 | -0.1% (t -0.6) | +0.4% | 0.471 | 0.725747 | **drop** |
| RSI(2) under 5 | 23151 | +0.2% (t 1.84) | 12509 | -0.1% (t -0.6) | +0.8% | 0.468 | 0.725747 | **drop** |
| Williams %R(14) crosses back above -80 | 38857 | -0.0% (t -0.62) | 21997 | -0.1% (t -0.63) | +0.9% | 0.476 | 0.735653 | **drop** |
| TRIX(15) turns positive | 7444 | -0.0% (t -0.01) | 3629 | -0.2% (t -0.67) | +0.1% | 0.469 | 0.748571 | **drop** |
| Factor: lowest 10% 60-day volatility | 3075 | -0.7% (t -2.13) | 1533 | -0.4% (t -0.76) | +0.2% | 0.483 | 0.776373 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13360 | +0.1% (t 0.42) | 5634 | -0.3% (t -0.79) | -0.0% | 0.5 | 0.785236 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15646 | +0.0% (t 0.33) | 7698 | -0.1% (t -0.84) | +0.4% | 0.467 | 0.799546 | **drop** |
| Close crosses above the 20-day average | 36186 | -0.0% (t -0.03) | 18913 | -0.1% (t -0.89) | +0.7% | 0.48 | 0.813267 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1706 | -0.5% (t -1.51) | 1037 | -0.4% (t -0.93) | +0.4% | 0.445 | 0.823814 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19929 | +0.4% (t 2.57) | 10544 | -0.2% (t -0.98) | +0.5% | 0.473 | 0.836457 | **drop** |
| MACD crosses above its signal line below zero | 13650 | +0.0% (t 0.3) | 7755 | -0.2% (t -1.04) | +0.6% | 0.465 | 0.85083 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13497 | -0.1% (t -0.43) | 6994 | -0.2% (t -1.05) | +0.4% | 0.473 | 0.853141 | **drop** |
| Money Flow Index(14) crosses above 80 | 15291 | -0.1% (t -0.66) | 7177 | -0.3% (t -1.12) | +0.0% | 0.474 | 0.868643 | **drop** |
| Gap down 3%+ | 8166 | -0.5% (t -1.18) | 2886 | -0.5% (t -1.14) | +0.3% | 0.512 | 0.872857 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15920 | -0.0% (t -0.2) | 9311 | -0.4% (t -1.23) | +0.8% | 0.482 | 0.890651 | **drop** |
| Bullish engulfing candle after a down day | 22275 | -0.0% (t -0.49) | 12350 | -0.1% (t -1.23) | +0.5% | 0.469 | 0.890651 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5836 | -0.6% (t -2.44) | 2880 | -0.4% (t -1.34) | -0.1% | 0.476 | 0.909877 | **drop** |
| Close back inside the lower Bollinger band | 15958 | -0.0% (t -0.11) | 9308 | -0.3% (t -1.41) | +0.8% | 0.471 | 0.92073 | **drop** |
| Close crosses below the 200-day average | 9596 | -0.3% (t -1.85) | 5357 | -0.4% (t -1.43) | +0.4% | 0.443 | 0.923641 | **drop** |
| OBV at a 50-day high while price is not | 21876 | +0.1% (t 0.43) | 10876 | -0.2% (t -1.47) | +0.3% | 0.463 | 0.929219 | **drop** |
| OBV crosses above its 20-day EMA | 35815 | -0.2% (t -3.13) | 18372 | -0.2% (t -1.6) | +0.6% | 0.474 | 0.945201 | **drop** |
| Close above the Ichimoku cloud, first day | 16011 | -0.2% (t -1.58) | 8155 | -0.2% (t -1.67) | +0.4% | 0.47 | 0.95254 | **drop** |
| Close crosses above the 50-day average | 21280 | -0.2% (t -1.77) | 11305 | -0.2% (t -1.68) | +0.5% | 0.469 | 0.953521 | **drop** |
| CCI(20) crosses back above -100 | 27118 | -0.1% (t -0.98) | 15979 | -0.3% (t -1.75) | +0.7% | 0.473 | 0.959941 | **drop** |
| Parabolic SAR flips below price | 26733 | -0.1% (t -1.15) | 14403 | -0.2% (t -1.82) | +0.6% | 0.477 | 0.96562 | **drop** |
| Close crosses above the 200-day average | 9695 | -0.5% (t -3.31) | 5107 | -0.5% (t -2.0) | +0.2% | 0.463 | 0.97725 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3074 | -0.5% (t -1.11) | 1533 | -0.8% (t -2.01) | -0.2% | 0.434 | 0.977784 | **drop** |
| Close above a rising 200-day average, first day | 6432 | -0.1% (t -0.28) | 3489 | -0.6% (t -2.17) | +0.2% | 0.463 | 0.984997 | **drop** |
| Hammer after a 5-day decline | 9465 | -0.0% (t -0.23) | 6047 | -0.3% (t -2.26) | +0.7% | 0.482 | 0.988089 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 16966 | -0.0% (t -0.31) | 8364 | -0.3% (t -2.35) | +0.3% | 0.467 | 0.990613 | **drop** |
| RSI(14) crosses above 50 | 34125 | -0.1% (t -0.92) | 17791 | -0.2% (t -2.41) | +0.5% | 0.473 | 0.992024 | **drop** |
| Supertrend(10, 3) turns up | 7584 | -0.4% (t -2.14) | 4143 | -0.5% (t -2.87) | -0.1% | 0.462 | 0.997948 | **drop** |
| Relative strength line crosses above its 50-day average | 23771 | -0.3% (t -2.6) | 11686 | -0.4% (t -3.57) | +0.2% | 0.466 | 0.000178 | **avoid** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AZAD, BBOX, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DIVISLAB, FINCABLES, GESHIP, GLAND, GRANULES, HFCL, HONASA, INOXINDIA, JINDALSAW, KARURVYSYA, KIRLOSENG, LAURUSLABS, LENSKART, LLOYDSME, MCX and 19 more
- near: Down 10%+ in 5 days: ADANIENSOL, ADANIGREEN, HYUNDAI, TTML
- near: MACD crosses below its signal line: AMBUJACEM, CANBK, CEATLTD, CEMPRO, CREDITACC, CROMPTON, FIVESTAR, HAVELLS, INDIGO, IOB, LALPATHLAB, MARICO, MOTILALOFS, NAVA, PNB, POLYMED, TATACONSUM
- near: Gap up 3%+ that holds into the close: APLAPOLLO, ITCHOTELS

## Every recommendation and what happened

The desk printed **794 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 51 (target 22, stop 29, time exit 0); open: 743.
- All plans, including open ones marked to the last close: average +0.8%, -1.6% vs the Nifty, 0.342 beat the Nifty, Rs 38,478 if every plan had been taken.
- Closed plans only: average +0.8%, Rs 957.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 408 | 38 | 17 / 21 / 0 | +0.8% | -1.8% | 16,425 |
| don55 | 112 | 3 | 0 / 3 / 0 | -0.0% | -1.8% | -2,726 |
| nr7 | 85 | 2 | 1 / 1 / 0 | +1.4% | -0.4% | 18,159 |
| hi52v | 55 | 1 | 0 / 1 / 0 | +0.6% | -1.5% | 1,419 |
| qdrop10 | 44 | 1 | 1 / 0 / 0 | +0.4% | -1.6% | 2,743 |
| volbreak | 38 | 2 | 1 / 1 / 0 | -0.6% | -2.5% | -2,557 |
| downtrend | 24 | 3 | 2 / 1 / 0 | +2.1% | -1.0% | 3,283 |
| qdrop | 18 | 1 | 0 / 1 / 0 | +2.3% | +0.5% | 1,732 |
| macd0 | 10 | 0 | 0 / 0 / 0 | n/a | n/a | 0 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 61 | -0.6% | 0.377 |
| rising | 310 | -1.1% | 0.29 |
| score0 | 140 | -1.2% | 0.307 |
| score2 | 339 | -2.1% | 0.316 |
| score4 | 217 | -1.4% | 0.346 |
| score6 | 104 | -0.3% | 0.356 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-30 | WELSPUNLIV | don55 | 287.0 | 261.5 | 325.5 | 174 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | VBL | macd0 | 440.0 | 407.0 | 489.5 | 113 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | URBANCO | hi52v | 187.75 | 159.0 | 231.0 | 173 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | UNIONBANK | flag | 213.75 | 197.75 | 237.75 | 233 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | ULTRACEMCO | nr7 | 12825 | 12175 | 13800 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | TVSMOTOR | hi52v | 4615 | 4370 | 4985 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | TORNTPHARM | hi52v | 5180 | 4890 | 5620 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | TECHM | hi52v | 950 | 870 | 1070 | 52 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | SUNPHARMA | don55 | 1970 | 1878 | 2108 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | SRF | don55 | 2620 | 2475 | 2840 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | SOBHA | don55 | 1356 | 1234 | 1540 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | SHREECEM | don55 | 26200 | 24950 | 28100 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | SBILIFE | don55 | 1888 | 1800 | 2020 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | SANSERA | don55 | 4870 | 4445 | 5510 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | RELIANCE | nr7 | 1384 | 1324 | 1474 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | RBLBANK | nr7 | 394.0 | 365.0 | 437.5 | 126 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | RADICO | don55 | 4810 | 4510 | 5260 | 10 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | PRESTIGE | hi52v | 1892 | 1724 | 2144 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | POWERGRID | don55 | 280.0 | 257.0 | 314.5 | 178 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | PNB | flag | 149.5 | 139.5 | 164.5 | 334 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | PHOENIXLTD | hi52v | 2330 | 2165 | 2580 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | PFOCUS | qdrop | 226.25 | 193.75 | 275.0 | 153 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | PETRONET | hi52v | 335.0 | 310.5 | 372.0 | 149 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | PERSISTENT | don55 | 6440 | 5990 | 7120 | 7 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | OBEROIRLTY | hi52v | 1986 | 1818 | 2238 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | NTPC | macd0 | 335.5 | 316.0 | 365.0 | 149 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | MSUMI | nr7 | 42.2 | 40.0 | 45.5 | 1184 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | MRF | don55 | 132900.0 | 122900.0 | 147900.0 | 0 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | MOTHERSON | hi52v | 173.0 | 158.5 | 194.75 | 289 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | MFSL | flag | 1430 | 1336 | 1572 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | MCX | don55 | 4100 | 3670 | 4745 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | MAXHEALTH | flag | 1060 | 984 | 1174 | 47 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | MANKIND | hi52v | 2730 | 2560 | 2985 | 18 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | MAHABANK | flag | 98.9 | 89.8 | 112.6 | 505 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | M&M | nr7 | 3500 | 3270 | 3845 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | LUPIN | volbreak | 2110 | 1970 | 2320 | 23 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | LTTS | don55 | 4420 | 4100 | 4900 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | LTF | nr7 | 277.5 | 258.0 | 307.0 | 180 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | LAURUSLABS | don55 | 2575 | 2390 | 2855 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | KIMS | flag | 780 | 732 | 852 | 64 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | KARURVYSYA | qdrop10 | 351.5 | 313.5 | 408.5 | 131 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | JYOTICNC | macd0 | 1092 | 988 | 1248 | 45 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | JSWCEMENT | don55 | 131.25 | 117.0 | 152.75 | 350 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | JIOFIN | nr7 | 224.5 | 211.0 | 244.75 | 222 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | ITCHOTELS | don55 | 196.25 | 180.75 | 219.5 | 254 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | IRCTC | nr7 | 458.0 | 433.5 | 495.0 | 109 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | INFY | macd0 | 1184 | 1102 | 1308 | 42 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | INDUSINDBK | flag | 950 | 894 | 1034 | 52 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | INDHOTEL | nr7 | 894 | 842 | 972 | 55 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | IIFL | qdrop10 | 578 | 509 | 682 | 72 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | IGIL | hi52v | 471.0 | 430.5 | 532.0 | 106 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | IDFCFIRSTB | hi52v | 89.0 | 83.8 | 96.8 | 561 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | ICICIBANK | hi52v | 1686 | 1548 | 1894 | 29 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | HDFCBANK | don55 | 874 | 817 | 960 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | HAL | hi52v | 5270 | 4830 | 5930 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | GVT&D | macd0 | 4430 | 4005 | 5070 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | GODFRYPHLP | volbreak | 1930 | 1672 | 2318 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | GLAXO | volbreak | 2830 | 2640 | 3115 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | GLAND | hi52v | 3470 | 3195 | 3885 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | GICRE | macd0 | 344.5 | 326.0 | 372.5 | 145 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | GABRIEL | flag | 1518 | 1366 | 1746 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | FORCEMOT | don55 | 21125 | 19225 | 23975 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | FEDERALBNK | hi52v | 377.5 | 354.0 | 413.0 | 132 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | EXIDEIND | flag | 393.5 | 363.5 | 438.5 | 127 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | ETERNAL | don55 | 382.0 | 356.0 | 421.0 | 130 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | ENRIN | volbreak | 3330 | 2985 | 3850 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | ENDURANCE | nr7 | 2620 | 2435 | 2900 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | ELECON | macd0 | 453.5 | 410.5 | 518.0 | 110 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | EIHOTEL | don55 | 349.0 | 321.0 | 391.0 | 143 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | DOMS | don55 | 2325 | 2165 | 2565 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | DMART | volbreak | 3615 | 3370 | 3985 | 13 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | DIVISLAB | don55 | 12150 | 11250 | 13500 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | DATAPATTNS | flag | 4295 | 3885 | 4910 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | CUPID | hi52v | 420.0 | 354.5 | 518.5 | 76 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | CRAFTSMAN | flag | 12150 | 11225 | 13550 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | CIEINDIA | volbreak | 392.5 | 361.5 | 439.0 | 127 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | CHOLAFIN | nr7 | 1804 | 1680 | 1990 | 27 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | CENTRALBK | flag | 33.7 | 31.15 | 37.55 | 1483 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | CAPLIPOINT | qdrop10 | 2050 | 1860 | 2335 | 24 | no | open | 0 | n/a | n/a | 0 |
| 2026-11-30 | CANBK | flag | 134.0 | 125.25 | 147.25 | 373 | no | open | 0 | n/a | n/a | 0 |

Full ledger: `journal/recommendations.json` (794 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-03 (out-of-sample from 2024-11-30, 498 stocks). 9 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 229 | +1.66% | +1.51% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1026 | +1.51% | +1.36% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 257 | +1.44% | +1.30% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 826 | +1.25% | +1.11% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | yes | no | 157 | +1.16% | +1.01% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2056 | +1.09% | +0.94% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 729 | +0.95% | +0.80% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2514 | +0.81% | +0.66% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1477 | +0.73% | +0.58% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 39 | +0.68% | +0.53% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3180 | +0.66% | +0.51% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | yes | no | 2454 | +0.54% | +0.39% | 0.434 | no |
| MACD crosses above its signal line while above zero | yes | no | 1715 | +0.47% | +0.32% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1088 | +0.44% | +0.29% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 118 | +0.41% | +0.26% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6481 | +0.38% | +0.24% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1354 | +0.33% | +0.18% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 851 | +0.28% | +0.14% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1937 | +0.28% | +0.13% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2851 | +0.27% | +0.12% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3243 | +0.18% | +0.04% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 510 | +0.16% | +0.02% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9193 | +0.13% | -0.02% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1378 | +0.11% | -0.03% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1504 | +0.10% | -0.05% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 3025 | +0.10% | -0.05% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1430 | +0.09% | -0.06% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 884 | +0.06% | -0.08% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1066 | -0.05% | -0.19% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-10-27 to 2026-11-27), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1366 | -0.23% | 43% | -5.87 | no | -20954 |
| 12:30 | 1366 | -0.06% | 42% | -2.42 | no | 20877 |
| 15:00 | 1366 | -0.09% | 43% | -6.86 | no | -32836 |

## Rule changes

- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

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

Back-test 2015-11-03 to 2026-11-30 on 483 stocks; out of sample from 2023-12-01. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

| Rule | Verdict | In-sample vs avg stock /month (t) | Out-of-sample vs avg stock (t) | OOS net vs Nifty /month | OOS a year | Nifty a year | OOS worst fall | Turnover |
|---|---|---|---|---|---|---|---|---|
| Momentum 12-1: top 30 by 12-month return, skipping the last month | LEANING | +2.00% (5.01) | +1.27% (1.92) | +2.07% | +31.2% | +5.1% | -30% | 30% |
| Risk-adjusted momentum (NSE Momentum 30 style): 6- and 12-month return divided by volatility | LEANING | +1.67% (4.23) | +0.74% (1.1) | +1.52% | +23.9% | +5.1% | -26% | 35% |
| Residual momentum: 12-1 month return left after the Nifty's move, divided by its own noise | LEANING | +1.32% (3.68) | +0.88% (1.62) | +1.66% | +26.0% | +5.1% | -27% | 34% |
| Closest to the 52-week high | DROP | +0.40% (1.04) | -0.02% (-0.03) | +0.62% | +12.1% | +5.1% | -21% | 76% |
| Low volatility: lowest 1-year volatility | DROP | -0.61% (-1.52) | -0.85% (-1.44) | +0.03% | +5.4% | +5.1% | -15% | 9% |
| Low beta: least sensitive to the Nifty over 1 year | DROP | +0.19% (0.47) | -0.39% (-0.92) | +0.45% | +10.9% | +5.1% | -16% | 18% |
| Momentum + low volatility blend (average of the two scores) | DROP | +0.37% (1.0) | -0.48% (-0.95) | +0.30% | +8.6% | +5.1% | -19% | 32% |
| Momentum when the Nifty is above its 200-day average, low volatility when it is below | LEANING | +1.38% (3.22) | +0.09% (0.15) | +0.88% | +16.2% | +5.1% | -14% | 33% |
| 3-year losers (price-only value proxy, long-term reversal) | DROP | +1.13% (1.61) | -0.11% (-0.36) | +0.71% | +13.3% | +5.1% | -20% | 23% |

- Not tested: Value (cheap on book value or earnings): needs point-in-time fundamentals, which this repo does not store.
- Not tested: Quality (high ROE, low debt, steady earnings): needs point-in-time fundamentals, which this repo does not store.

