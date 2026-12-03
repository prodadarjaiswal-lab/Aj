# Evidence Desk journal

Last updated by the daily run: **03 Dec 2026 16:56 IST**, market data as of the close of **2026-12-03**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,648.5 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 8 for rising markets, 1 for weak markets. Trade plans printed: 53, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 969 (116 closed, 853 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.82 | +2.2% | 4344 | +0.9% (t 1.66) | AUROPHARMA, CYIENT, PTCIL, UNOMINDA, URBANCO |
| Factor: top 10% by 6-month return skipping the last month | leaning | +1.5% | 1.56 | +2.4% | 660 | +1.9% (t 3.75) | ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, ATHERENERG, BALRAMCHIN, BOSCHLTD, CARTRADE, CEMPRO, CHENNPETRO, COFORGE +37 |
| Factor: top 10% by 12-month return skipping the last month (momentum) | leaning | +1.3% | 1.57 | +2.2% | 660 | +2.4% (t 4.28) | ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AZAD, BALRAMCHIN, BBOX, CEMPRO, CHENNPETRO +37 |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.2% | 2.38 | +1.8% | 2886 | +1.0% (t 1.85) | ANGELONE, HONASA, MCX, UNOMINDA, URBANCO |
| Up 10%+ in 10 days | leaning | +0.9% | 2.99 | +1.4% | 3967 | +0.6% (t 2.36) | ABBOTINDIA, ANGELONE, ANTHEM, APARINDS, AZAD, BDL, COHANCE, ENRIN, GLAXO, IGIL, KIRLOSENG, MCX +3 |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.16 | +1.7% | 3055 | +0.6% (t 1.53) | DLF, MCX, MOTILALOFS, PPLPHARMA, SONACOMS |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.56 | +1.2% | 8357 | +0.6% (t 2.78) | ABBOTINDIA, BIOCON, CHOICEIN, CIEINDIA, CIPLA, COHANCE, CYIENT, ENRIN, FORCEMOT, FORTIS, ICICIGI, ITCHOTELS +8 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Factor: bottom 10% by 12-1 month return (losers) | avoid | -1.7% | -3.59 | -0.8% | 660 | -0.8% (t -1.61) | ABREL, ACC, AFCONS, AMBUJACEM, AWL, BATAINDIA, EIDPARRY, ESCORTS, FIRSTCRY, FIVESTAR, GODFRYPHLP, HDBFS +37 |
| Close back inside the lower Bollinger band | avoid | -1.3% | -2.03 | +0.1% | 2482 | -0.4% (t -0.83) | ADANIGREEN, ADANIPOWER, CHENNPETRO, HOMEFIRST, HYUNDAI, IFCI, IIFL, LTFOODS |
| Close crosses below the 200-day average | avoid | -1.0% | -2.41 | +0.1% | 1692 | -0.5% (t -1.33) | CENTRALBK, HDFCLIFE, MRF, OFSS |
| Close crosses above the 200-day average | avoid | -0.7% | -1.73 | +0.2% | 1790 | -0.4% (t -1.48) | ADANIPOWER, GMRAIRPORT, NETWEB, RAINBOW |
| 20-day EMA crosses above the 50-day EMA | avoid | -0.6% | -1.56 | -0.0% | 1195 | -0.3% (t -0.95) | BALRAMCHIN, SOLARINDS |
| OBV crosses above its 20-day EMA | avoid | -0.3% | -1.6 | +0.7% | 6644 | -0.1% (t -1.07) | APTUS, AUROPHARMA, BHARTIARTL, CLEAN, HBLENGINE, HEROMOTOCO, HINDCOPPER, IDEA, JUBLINGREA, KAYNES, KIMS, KIRLOSENG +10 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-03: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 474 Nifty 500 stocks, Dhan daily data 2015-11-06 to 2026-12-03. In-sample: before 2023-12-04. Out-of-sample: 2023-12-04 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.66% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 3.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3076 | +1.7% (t 4.47) | 1533 | +1.2% (t 2.32) | +1.7% | 0.506 | 0.01017 | **near** |
| Gap up 3%+ that holds into the close | 3123 | +0.1% (t 0.16) | 1590 | +0.8% (t 2.03) | +1.7% | 0.605 | 0.021178 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10817 | +0.5% (t 1.97) | 6611 | +0.6% (t 1.76) | +1.0% | 0.52 | 0.039204 | **near** |
| Narrowest range in 7 days | 82161 | +0.0% (t 1.37) | 40909 | +0.1% (t 1.54) | +0.5% | 0.477 | 0.06178 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3075 | +1.5% (t 4.11) | 1533 | +0.8% (t 1.54) | +1.4% | 0.492 | 0.06178 | **drop** |
| New 52-week closing high | 15390 | -0.0% (t -0.01) | 8045 | +0.6% (t 1.47) | +0.9% | 0.52 | 0.070781 | **drop** |
| Close 15%+ below the 50-day average (stretched down) | 3788 | +0.0% (t 0.05) | 1800 | +1.2% (t 1.33) | +2.2% | 0.553 | 0.091759 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3655 | +0.3% (t 0.47) | 1783 | +0.9% (t 1.25) | +1.4% | 0.542 | 0.10565 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14367 | -0.2% (t -1.53) | 6867 | +0.3% (t 1.23) | +0.7% | 0.487 | 0.109349 | **drop** |
| New 52-week closing high on 1.5x average volume | 14641 | +0.3% (t 1.05) | 6729 | +0.7% (t 1.19) | +1.0% | 0.532 | 0.117023 | **drop** |
| Up day on 2x the 50-day average volume | 41110 | +0.2% (t 1.13) | 18417 | +0.2% (t 1.19) | +0.6% | 0.477 | 0.117023 | **drop** |
| Within 3% of the 52-week high, first day | 14311 | +0.2% (t 0.72) | 7721 | +0.4% (t 1.18) | +0.8% | 0.526 | 0.119 | **drop** |
| Factor: highest 10% 60-day volatility | 3078 | +0.9% (t 2.02) | 1533 | +0.6% (t 1.04) | +1.2% | 0.474 | 0.14917 | **drop** |
| Down day on 3x the 50-day average volume | 7992 | -0.1% (t -0.6) | 3717 | +0.2% (t 0.89) | +0.8% | 0.478 | 0.186733 | **drop** |
| Up 10%+ in 10 days | 17044 | +0.1% (t 0.7) | 8081 | +0.2% (t 0.83) | +0.5% | 0.498 | 0.203269 | **drop** |
| Close above the prior 100-day high | 12228 | +0.1% (t 0.32) | 6225 | +0.3% (t 0.72) | +0.5% | 0.508 | 0.235762 | **drop** |
| Down 10%+ in 5 days | 7373 | +0.4% (t 1.18) | 3311 | +0.4% (t 0.66) | +1.4% | 0.537 | 0.254627 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61106 | +0.3% (t 2.24) | 31822 | +0.1% (t 0.66) | +0.5% | 0.477 | 0.254627 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13550 | +0.2% (t 0.67) | 6437 | +0.2% (t 0.64) | +0.4% | 0.493 | 0.261086 | **drop** |
| New 52-week closing low | 6017 | -0.2% (t -0.28) | 2994 | +0.4% (t 0.59) | +1.3% | 0.516 | 0.277595 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5018 | +0.0% (t 0.01) | 2335 | +0.2% (t 0.56) | +0.4% | 0.487 | 0.28774 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 8943 | +0.3% (t 1.68) | 3903 | +0.1% (t 0.56) | +0.4% | 0.467 | 0.28774 | **drop** |
| MACD crosses below its signal line | 24308 | +0.0% (t 0.22) | 13274 | +0.1% (t 0.55) | +0.7% | 0.476 | 0.29116 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6730 | -0.0% (t -0.07) | 3236 | +0.1% (t 0.51) | +0.2% | 0.47 | 0.305026 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8475 | +0.3% (t 1.17) | 3636 | +0.1% (t 0.42) | +0.4% | 0.48 | 0.337243 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3225 | +0.5% (t 1.54) | 1634 | +0.2% (t 0.42) | +0.7% | 0.497 | 0.337243 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24531 | +0.1% (t 1.43) | 13248 | +0.0% (t 0.39) | +0.7% | 0.481 | 0.348268 | **drop** |
| CCI(20) crosses above +100 | 32129 | +0.1% (t 0.79) | 15568 | +0.1% (t 0.37) | +0.4% | 0.486 | 0.355691 | **drop** |
| Close above the prior 55-day high | 15542 | -0.1% (t -0.23) | 7789 | +0.1% (t 0.35) | +0.3% | 0.502 | 0.363169 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1766 | -0.5% (t -1.05) | 848 | +0.2% (t 0.3) | +0.7% | 0.499 | 0.382089 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22370 | +0.0% (t 0.12) | 10239 | +0.1% (t 0.24) | +0.4% | 0.489 | 0.405165 | **drop** |
| Close above the prior 20-day high | 24667 | -0.2% (t -1.22) | 12312 | +0.0% (t 0.14) | +0.3% | 0.492 | 0.44433 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15753 | -0.1% (t -0.36) | 7503 | +0.0% (t 0.03) | +0.2% | 0.49 | 0.488034 | **drop** |
| 20-day rate of change turns positive | 30684 | +0.1% (t 1.44) | 15934 | -0.0% (t -0.05) | +0.6% | 0.477 | 0.519939 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3076 | +0.0% (t 0.02) | 1533 | -0.0% (t -0.07) | +0.5% | 0.455 | 0.527903 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13504 | -0.1% (t -0.6) | 7031 | -0.0% (t -0.17) | +0.4% | 0.473 | 0.567495 | **drop** |
| RSI(14) crosses back above 30 | 7195 | -0.3% (t -1.07) | 4246 | -0.1% (t -0.19) | +0.9% | 0.468 | 0.575345 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19038 | -0.1% (t -0.3) | 10175 | -0.0% (t -0.19) | +0.0% | 0.488 | 0.575345 | **drop** |
| MACD crosses above zero | 10445 | +0.0% (t 0.02) | 5353 | -0.0% (t -0.21) | +0.4% | 0.47 | 0.583166 | **drop** |
| Money Flow Index(14) under 20 | 6210 | -0.4% (t -1.38) | 3261 | -0.1% (t -0.24) | +0.6% | 0.48 | 0.594835 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19633 | -0.1% (t -0.8) | 11049 | -0.1% (t -0.26) | +0.9% | 0.467 | 0.602568 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18708 | +0.1% (t 0.55) | 11118 | -0.0% (t -0.38) | +0.4% | 0.486 | 0.648027 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4639 | -0.3% (t -1.27) | 2207 | -0.1% (t -0.4) | +0.6% | 0.469 | 0.655422 | **drop** |
| TRIX(15) turns positive | 7452 | -0.0% (t -0.11) | 3628 | -0.1% (t -0.45) | +0.0% | 0.469 | 0.673645 | **drop** |
| Three down closes in a row above the 200-day average | 21493 | +0.7% (t 3.06) | 11018 | -0.1% (t -0.49) | +0.3% | 0.476 | 0.687933 | **drop** |
| RSI(14) falls back below 70 | 13300 | +0.2% (t 0.99) | 5704 | -0.2% (t -0.66) | +0.0% | 0.498 | 0.745373 | **drop** |
| Narrowest range in 4 days and an inside bar | 67587 | +0.1% (t 1.67) | 29111 | -0.0% (t -0.66) | +0.4% | 0.468 | 0.745373 | **drop** |
| Williams %R(14) crosses back above -80 | 38818 | -0.1% (t -0.64) | 22124 | -0.1% (t -0.68) | +0.8% | 0.475 | 0.751748 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5842 | -0.6% (t -2.46) | 2877 | -0.2% (t -0.8) | -0.0% | 0.476 | 0.788145 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1704 | -0.5% (t -1.41) | 1042 | -0.4% (t -0.82) | +0.4% | 0.443 | 0.793892 | **drop** |
| Close above the Ichimoku cloud, first day | 16025 | -0.2% (t -1.45) | 8170 | -0.1% (t -0.83) | +0.4% | 0.469 | 0.796731 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13378 | +0.1% (t 0.34) | 5628 | -0.3% (t -0.84) | -0.1% | 0.499 | 0.799546 | **drop** |
| Factor: lowest 10% 60-day volatility | 3078 | -0.7% (t -1.98) | 1533 | -0.4% (t -0.88) | +0.1% | 0.468 | 0.81057 | **drop** |
| Close crosses above the 20-day average | 36200 | +0.0% (t 0.21) | 19025 | -0.1% (t -0.92) | +0.6% | 0.479 | 0.821214 | **drop** |
| Bullish engulfing candle after a down day | 22271 | -0.0% (t -0.16) | 12405 | -0.1% (t -0.95) | +0.4% | 0.468 | 0.828944 | **drop** |
| RSI(2) under 5 | 23074 | +0.3% (t 2.18) | 12529 | -0.3% (t -1.13) | +0.5% | 0.468 | 0.870762 | **drop** |
| MACD crosses above its signal line below zero | 13648 | +0.1% (t 0.43) | 7857 | -0.3% (t -1.23) | +0.4% | 0.462 | 0.890651 | **drop** |
| Money Flow Index(14) crosses above 80 | 15319 | -0.1% (t -0.57) | 7167 | -0.3% (t -1.23) | -0.1% | 0.473 | 0.890651 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15769 | -0.1% (t -0.67) | 9339 | -0.3% (t -1.23) | +0.7% | 0.482 | 0.890651 | **drop** |
| OBV at a 50-day high while price is not | 21882 | +0.0% (t 0.37) | 10916 | -0.2% (t -1.26) | +0.3% | 0.462 | 0.896165 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15649 | +0.0% (t 0.34) | 7704 | -0.2% (t -1.27) | +0.2% | 0.467 | 0.897958 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19845 | +0.5% (t 2.82) | 10560 | -0.3% (t -1.42) | +0.2% | 0.473 | 0.922196 | **drop** |
| Close crosses below the 200-day average | 9540 | -0.4% (t -2.01) | 5390 | -0.4% (t -1.45) | +0.3% | 0.443 | 0.926471 | **drop** |
| Gap down 3%+ | 8150 | -0.6% (t -1.38) | 2898 | -0.8% (t -1.49) | -0.1% | 0.511 | 0.931888 | **drop** |
| Close crosses above the 50-day average | 21288 | -0.2% (t -1.69) | 11358 | -0.2% (t -1.5) | +0.4% | 0.468 | 0.933193 | **drop** |
| Close back inside the lower Bollinger band | 15883 | -0.1% (t -0.56) | 9340 | -0.4% (t -1.52) | +0.7% | 0.471 | 0.935745 | **drop** |
| CCI(20) crosses back above -100 | 27108 | -0.1% (t -1.24) | 16110 | -0.3% (t -1.82) | +0.5% | 0.472 | 0.96562 | **drop** |
| OBV crosses above its 20-day EMA | 35810 | -0.2% (t -2.21) | 18496 | -0.2% (t -1.83) | +0.4% | 0.472 | 0.966375 | **drop** |
| Parabolic SAR flips below price | 26744 | -0.1% (t -1.24) | 14516 | -0.2% (t -1.97) | +0.4% | 0.476 | 0.975581 | **drop** |
| Close crosses above the 200-day average | 9685 | -0.5% (t -2.95) | 5149 | -0.5% (t -2.11) | +0.1% | 0.461 | 0.982571 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3076 | -0.7% (t -2.01) | 1533 | -0.8% (t -2.12) | -0.2% | 0.43 | 0.982997 | **drop** |
| Close above a rising 200-day average, first day | 6421 | +0.0% (t 0.18) | 3508 | -0.6% (t -2.31) | +0.0% | 0.461 | 0.989556 | **drop** |
| RSI(14) crosses above 50 | 34143 | -0.1% (t -0.65) | 17884 | -0.2% (t -2.36) | +0.4% | 0.472 | 0.990863 | **drop** |
| Supertrend(10, 3) turns up | 7589 | -0.5% (t -2.34) | 4196 | -0.5% (t -2.39) | -0.1% | 0.461 | 0.991576 | **drop** |
| Hammer after a 5-day decline | 9437 | -0.1% (t -0.69) | 6066 | -0.3% (t -2.48) | +0.6% | 0.481 | 0.993431 | **drop** |
| Relative strength line crosses above its 50-day average | 23754 | -0.3% (t -2.81) | 11705 | -0.3% (t -2.58) | +0.2% | 0.466 | 0.99506 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 16975 | +0.0% (t 0.05) | 8369 | -0.4% (t -2.65) | +0.1% | 0.466 | 0.995975 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AZAD, BALRAMCHIN, BBOX, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DIVISLAB, ENGINERSIN, FINCABLES, GLAND, GRANULES, HFCL, HONASA, INOXINDIA, JINDALSAW, KIRLOSENG, LAURUSLABS, LENSKART, LLOYDSME, MCX, MOTHERSON and 19 more
- near: Relative strength line vs Nifty at a 1-year high: ANGELONE, HONASA, MCX, UNOMINDA, URBANCO
- near: Gap up 3%+ that holds into the close: CYIENT

## Every recommendation and what happened

The desk printed **969 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 116 (target 44, stop 72, time exit 0); open: 853.
- All plans, including open ones marked to the last close: average +0.2%, +0.0% vs the Nifty, 0.484 beat the Nifty, Rs -74,340 if every plan had been taken.
- Closed plans only: average -0.2%, Rs -13,404.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 440 | 66 | 28 / 38 / 0 | +0.4% | -0.3% | -10,233 |
| don55 | 151 | 16 | 2 / 14 / 0 | -0.6% | -0.1% | -14,618 |
| nr7 | 146 | 15 | 8 / 7 / 0 | +0.6% | +1.0% | -14,077 |
| hi52v | 78 | 5 | 0 / 5 / 0 | -0.3% | +0.4% | -19,054 |
| qdrop10 | 57 | 2 | 2 / 0 / 0 | -0.4% | -0.3% | -13,278 |
| volbreak | 42 | 7 | 1 / 6 / 0 | -1.3% | -1.0% | -5,252 |
| downtrend | 24 | 4 | 3 / 1 / 0 | +1.3% | -0.1% | 1,381 |
| qdrop | 21 | 1 | 0 / 1 / 0 | +3.1% | +3.3% | 6,233 |
| macd0 | 10 | 0 | 0 / 0 / 0 | -0.8% | +1.1% | -5,443 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 77 | +1.6% | 0.506 |
| rising | 423 | +0.4% | 0.459 |
| score0 | 200 | -0.0% | 0.44 |
| score2 | 374 | -0.5% | 0.436 |
| score4 | 228 | +0.6% | 0.518 |
| score6 | 117 | +1.7% | 0.53 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-03 | VIJAYA | flag | 1598 | 1468 | 1794 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | URBANCO | hi52v | 196.0 | 165.25 | 242.25 | 162 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | UNOMINDA | hi52v | 1430 | 1324 | 1590 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | TIINDIA | nr7 | 2270 | 2100 | 2525 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | SYRMA | nr7 | 1600 | 1442 | 1838 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | SUNPHARMA | nr7 | 1900 | 1804 | 2044 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | SRF | don55 | 2630 | 2500 | 2825 | 19 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | SONACOMS | don55 | 969 | 909 | 1059 | 51 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | SANSERA | don55 | 5080 | 4670 | 5700 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | RAINBOW | volbreak | 1342 | 1204 | 1550 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | PTCIL | hi52v | 27400 | 24400 | 31900 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | POWERINDIA | nr7 | 32700 | 29350 | 37750 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | POLICYBZR | flag | 1204 | 1098 | 1364 | 41 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | PETRONET | nr7 | 334.0 | 314.5 | 363.5 | 149 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | PAYTM | nr7 | 1762 | 1578 | 2038 | 27 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | NUVAMA | nr7 | 1854 | 1704 | 2080 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | NETWEB | volbreak | 4480 | 3975 | 5240 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | MAXHEALTH | don55 | 1110 | 1024 | 1240 | 45 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | J&KBANK | qdrop10 | 145.75 | 130.75 | 168.25 | 333 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | INOXINDIA | nr7 | 2240 | 2025 | 2565 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | IIFL | qdrop | 550 | 501 | 624 | 90 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | IGIL | don55 | 500 | 457 | 565 | 100 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | HINDPETRO | nr7 | 374.0 | 347.0 | 414.5 | 133 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | GODREJPROP | flag | 1856 | 1718 | 2064 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | GODREJCP | nr7 | 924 | 867 | 1010 | 54 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | GLENMARK | don55 | 2930 | 2745 | 3210 | 17 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | FORTIS | volbreak | 873 | 804 | 977 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | FORCEMOT | don55 | 22925 | 20800 | 26125 | 2 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | ENRIN | don55 | 3420 | 3100 | 3900 | 14 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | DIVISLAB | don55 | 12675 | 11825 | 13950 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | DELHIVERY | nr7 | 460.5 | 431.0 | 505.0 | 108 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | CYIENT | hi52v | 1320 | 1160 | 1560 | 31 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | COHANCE | don55 | 520 | 470 | 595 | 96 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | CIEINDIA | don55 | 401.5 | 373.0 | 444.5 | 124 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | CHENNPETRO | qdrop10 | 1280 | 1144 | 1484 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | CGCL | qdrop10 | 215.5 | 202.5 | 235.0 | 232 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | CEMPRO | qdrop10 | 1288 | 1154 | 1490 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | CAMS | nr7 | 722 | 672 | 797 | 69 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | BRIGADE | flag | 612 | 566 | 681 | 81 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | BIOCON | volbreak | 379.0 | 351.5 | 420.5 | 131 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | BELRISE | flag | 241.25 | 221.5 | 271.0 | 207 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | BEL | don55 | 424.0 | 400.5 | 459.5 | 117 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | AUROPHARMA | hi52v | 1878 | 1766 | 2046 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | ANURAS | flag | 1376 | 1286 | 1512 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | ANANDRATHI | nr7 | 2425 | 2315 | 2590 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | AMBER | flag | 6770 | 6210 | 7610 | 7 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | AIIL | nr7 | 546 | 497 | 620 | 91 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | AETHER | don55 | 1934 | 1740 | 2226 | 25 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | ACUTAAS | don55 | 4190 | 3880 | 4655 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | ACE | flag | 1322 | 1212 | 1488 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | ABDL | don55 | 898 | 825 | 1008 | 55 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | ABCAPITAL | nr7 | 411.5 | 382.0 | 456.0 | 121 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | ABBOTINDIA | don55 | 28450 | 26550 | 31300 | 1 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-02 | ZENTEC | don55 | 1936 | 1744 | 2224 | 25 | no | open | 1 | +2.4% | +2.5% | 1,049 |
| 2026-12-02 | ZENSARTECH | nr7 | 532 | 484 | 604 | 93 | no | open | 1 | +3.6% | +3.7% | 1,680 |
| 2026-12-02 | WIPRO | nr7 | 193.0 | 181.0 | 211.0 | 259 | no | open | 1 | -1.3% | -1.2% | -760 |
| 2026-12-02 | VOLTAS | flag | 1188 | 1092 | 1332 | 42 | no | open | 1 | +2.2% | +2.3% | 980 |
| 2026-12-02 | VIJAYA | flag | 1564 | 1446 | 1742 | 31 | no | open | 1 | +2.2% | +2.3% | 945 |
| 2026-12-02 | UCOBANK | nr7 | 24.7 | 23.15 | 27.05 | 2024 | no | open | 1 | -1.9% | -1.9% | -1,096 |
| 2026-12-02 | TRENT | hi52v | 3450 | 3215 | 3805 | 14 | no | open | 1 | -0.1% | -0.1% | -191 |
| 2026-12-02 | SUNTV | nr7 | 655 | 586 | 759 | 72 | no | open | 1 | -1.3% | -1.2% | -726 |
| 2026-12-02 | RUBICON | don55 | 1972 | 1700 | 2380 | 18 | no | open | 1 | -2.4% | -2.3% | -929 |
| 2026-12-02 | RADICO | nr7 | 4590 | 4195 | 5185 | 10 | no | open | 1 | -0.1% | -0.0% | -165 |
| 2026-12-02 | PTCIL | don55 | 26450 | 23950 | 30200 | 1 | no | open | 1 | +3.6% | +3.7% | 889 |
| 2026-12-02 | POLICYBZR | flag | 1200 | 1086 | 1372 | 41 | no | open | 1 | +0.4% | +0.5% | 82 |
| 2026-12-02 | PNB | flag | 149.75 | 140.5 | 163.75 | 333 | no | open | 1 | -2.7% | -2.6% | -1,473 |
| 2026-12-02 | PFOCUS | qdrop | 231.25 | 199.75 | 278.5 | 158 | no | open | 1 | +4.4% | +4.5% | 1,525 |
| 2026-12-02 | NYKAA | nr7 | 360.5 | 337.5 | 395.0 | 138 | no | open | 1 | +1.2% | +1.3% | 497 |
| 2026-12-02 | NUVAMA | nr7 | 1854 | 1700 | 2086 | 26 | no | open | 1 | +0.0% | +0.1% | -120 |
| 2026-12-02 | NAVINFLUOR | don55 | 10900 | 10125 | 12075 | 4 | no | open | 1 | -1.1% | -1.0% | -569 |
| 2026-12-02 | NAM-INDIA | qdrop10 | 952 | 845 | 1113 | 46 | no | open | 1 | +0.8% | +0.9% | 258 |
| 2026-12-02 | MFSL | flag | 1388 | 1294 | 1530 | 36 | no | open | 1 | -1.2% | -1.1% | -708 |
| 2026-12-02 | LTTS | nr7 | 4360 | 4055 | 4820 | 11 | no | open | 1 | -0.0% | +0.1% | -133 |
| 2026-12-02 | LEMONTREE | nr7 | 126.5 | 118.25 | 139.0 | 395 | no | open | 1 | -0.9% | -0.8% | -556 |
| 2026-12-02 | KPRMILL | nr7 | 1196 | 1110 | 1326 | 41 | no | open | 1 | +1.8% | +1.9% | 751 |
| 2026-12-02 | KOTAKBANK | nr7 | 519 | 493 | 558 | 96 | no | open | 1 | -0.3% | -0.2% | -283 |
| 2026-12-02 | KARURVYSYA | qdrop10 | 352.5 | 322.0 | 398.5 | 141 | no | open | 1 | -5.8% | -5.7% | -3,015 |
| 2026-12-02 | KALYANKJIL | hi52v | 711 | 639 | 819 | 69 | no | open | 1 | -3.0% | -2.9% | -1,572 |
| 2026-12-02 | JKCEMENT | flag | 5450 | 5110 | 5960 | 9 | no | open | 1 | -1.6% | -1.5% | -892 |
| 2026-12-02 | J&KBANK | qdrop10 | 148.5 | 131.5 | 174.0 | 294 | no | open | 1 | -1.9% | -1.8% | -953 |

Full ledger: `journal/recommendations.json` (969 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-06 (out-of-sample from 2024-12-03, 498 stocks). 8 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 229 | +1.66% | +1.47% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1022 | +1.49% | +1.30% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 255 | +1.40% | +1.20% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 816 | +1.23% | +1.03% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | yes | no | 157 | +1.16% | +0.97% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2053 | +1.09% | +0.90% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 728 | +0.94% | +0.75% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2504 | +0.79% | +0.60% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1476 | +0.72% | +0.53% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 39 | +0.68% | +0.49% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3172 | +0.66% | +0.47% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | yes | no | 2444 | +0.52% | +0.33% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1711 | +0.48% | +0.29% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1081 | +0.43% | +0.24% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 118 | +0.41% | +0.22% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6442 | +0.37% | +0.18% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1337 | +0.33% | +0.13% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 848 | +0.29% | +0.10% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2840 | +0.27% | +0.07% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1935 | +0.26% | +0.07% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3238 | +0.18% | -0.01% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9171 | +0.13% | -0.06% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 506 | +0.13% | -0.06% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1357 | +0.10% | -0.09% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 3021 | +0.09% | -0.10% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 880 | +0.06% | -0.13% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1497 | +0.05% | -0.14% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1414 | +0.05% | -0.14% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1065 | -0.05% | -0.24% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-10-30 to 2026-12-02), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1517 | -0.22% | 42% | -5.7 | no | -18714 |
| 12:30 | 1517 | -0.11% | 40% | -4.4 | no | 6679 |
| 15:00 | 1517 | -0.11% | 42% | -8.43 | no | -9509 |

## Rule changes

- 2026-12-03: Relative strength line crosses above its 50-day average removed from avoid; now favoured: Factor: top 10% by 12-month return skipping the last month (momentum); now favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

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

Back-test 2015-11-06 to 2026-12-03 on 484 stocks; out of sample from 2023-12-04. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

| Rule | Verdict | In-sample vs avg stock /month (t) | Out-of-sample vs avg stock (t) | OOS net vs Nifty /month | OOS a year | Nifty a year | OOS worst fall | Turnover |
|---|---|---|---|---|---|---|---|---|
| Momentum 12-1: top 30 by 12-month return, skipping the last month | LEANING | +1.98% (5.03) | +1.21% (1.8) | +1.87% | +29.5% | +6.2% | -30% | 29% |
| Risk-adjusted momentum (NSE Momentum 30 style): 6- and 12-month return divided by volatility | LEANING | +1.63% (4.14) | +0.85% (1.27) | +1.49% | +24.6% | +6.2% | -26% | 36% |
| Residual momentum: 12-1 month return left after the Nifty's move, divided by its own noise | LEANING | +1.28% (3.6) | +0.91% (1.7) | +1.55% | +25.8% | +6.2% | -27% | 33% |
| Closest to the 52-week high | DROP | +0.39% (1.02) | +0.05% (0.1) | +0.55% | +12.3% | +6.2% | -21% | 76% |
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

