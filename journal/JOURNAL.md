# Evidence Desk journal

Last updated by the daily run: **04 Dec 2026 16:56 IST**, market data as of the close of **2026-12-04**. This file is rebuilt automatically every run. Research software, not advice.

## Today in one paragraph

Nifty 50 closed at 25,698.9 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 1 for weak markets. Trade plans printed: 39, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1008 (145 closed, 863 open).

## Today's playbook (feeds the Trading Terminal)

**Market type: rising** since 2026-11-11. Rising market: Nifty above its 200-day average and up 3%+ over 63 sessions. The terminal's at-a-glance cards, its screen order and the back-test picks all follow this section, and the trade plans skip any signal the back-test warns against in this market type. Rebuilt every run, so it changes when the market type changes or the evidence moves.

Grades: **proven** passed every check including the many-ideas correction; **leaning** was positive before and after the cut-off in this market type (t 1.5+ both times) and beat the Nifty after charges, but has not survived the many-ideas correction, so it is a lead; **avoid** was reliably worse than the average stock in this market type.

### Favoured in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| New 52-week closing high on 1.5x average volume | leaning | +1.6% | 2.81 | +2.2% | 4291 | +0.9% (t 1.65) | ANURAS, FLUOROCHEM, INOXINDIA, PETRONET |
| Factor: top 10% by closeness to the 52-week high | leaning | +1.2% | 2.13 | +2.1% | 677 | +0.7% (t 1.63) | ABCAPITAL, ACUTAAS, ADANIPORTS, ANANDRATHI, ANGELONE, ANTHEM, ANURAS, APOLLOHOSP, AUROPHARMA, AXISBANK, BEML, BOSCHLTD +37 |
| Relative strength line vs Nifty at a 1-year high | leaning | +1.2% | 2.37 | +1.8% | 2868 | +1.0% (t 1.93) | CUPID, ICICIBANK, KOTAKBANK, PETRONET |
| Up 10%+ in 10 days | leaning | +0.9% | 2.94 | +1.4% | 3942 | +0.5% (t 2.36) | LAURUSLABS |
| Beats the Nifty by 10%+ over 3 months, first day | leaning | +0.8% | 2.15 | +1.6% | 3049 | +0.6% (t 1.71) | BANKBARODA, CYIENT, PETRONET, ZENSARTECH |
| Up day on 2x the 50-day average volume | leaning | +0.4% | 1.5 | +1.1% | 8299 | +0.7% (t 2.81) | BALRAMCHIN, BANKBARODA, BANKINDIA, BLS, FLUOROCHEM, IDFCFIRSTB, IEX, INOXINDIA, LICHSGFIN, MANAPPURAM, OLAELEC, PNBHOUSING +5 |

### Warnings in a rising market

| Indicator | grade | vs average stock after | t | vs Nifty after charges | cases | before cut-off | fired today |
|---|---|---|---|---|---|---|---|
| Close back inside the lower Bollinger band | avoid | -1.3% | -2.02 | +0.1% | 2481 | -0.4% (t -0.84) | BPCL, CGCL, CONCOR, FIVESTAR, IDBI, IOB, NAM-INDIA, NTPCGREEN, OLAELEC, SUNDARMFIN |
| Close crosses below the 200-day average | avoid | -1.0% | -2.41 | +0.1% | 1692 | -0.5% (t -1.33) | ADANIPOWER, CARBORUNIV, EXIDEIND, GVT&D, IIFL, INDUSINDBK, JKCEMENT, SHREECEM, SOBHA |
| Close crosses above the 200-day average | avoid | -0.8% | -1.79 | +0.1% | 1780 | -0.4% (t -1.42) | CAMS, CANBK, CENTRALBK, ELGIEQUIP, HINDPETRO, INFY, IOC, TATACHEM |
| 20-day EMA crosses above the 50-day EMA | avoid | -0.6% | -1.55 | -0.0% | 1193 | -0.3% (t -0.97) | AEGISLOG, CIEINDIA, FORTIS, GILLETTE, SYRMA |
| OBV crosses above its 20-day EMA | avoid | -0.3% | -1.63 | +0.7% | 6618 | -0.2% (t -1.29) | ABCAPITAL, ABSLAMC, APLAPOLLO, AZAD, BAJAJHFL, BALKRISIND, BRITANNIA, CANBK, CARTRADE, CCL, CHENNPETRO, ECLERX +14 |

### Market type history (from this journal)

- 2026-11-26 to 2026-12-04: rising (4 indicators favoured at the start)

## Which indicators work (back-test)

Tested **78 indicators** on 474 Nifty 500 stocks, Dhan daily data 2015-11-09 to 2026-12-04. In-sample: before 2023-12-05. Out-of-sample: 2023-12-05 onwards. Outcome: the next 21 trading days, bought at the signal day's close, after 0.25% round-trip charges.

Yardstick: the average stock in this universe did +0.58% vs the Nifty per 21 days after charges out-of-sample. An indicator has to beat the average stock, not just the Nifty.

**Kept: 0.** None passed every check, so the desk adds no new buy rule from this test.

**Warnings (reliably worse than the average stock): 0.** None.

**Near misses (positive in both periods, p under 0.05 on its own, but not after the many-ideas correction or the charges): 4.** These are watched, not traded.

### All indicators, best out-of-sample first

| Indicator | cases before | vs average stock before | cases after | vs average stock after | vs Nifty after charges | share beating Nifty | p-value | verdict |
|---|---|---|---|---|---|---|---|---|
| Factor: top 10% by 12-month return skipping the last month (momentum) | 3077 | +1.8% (t 4.61) | 1533 | +1.2% (t 2.3) | +1.6% | 0.515 | 0.010724 | **near** |
| Gap up 3%+ that holds into the close | 3130 | +0.1% (t 0.33) | 1584 | +0.8% (t 2.0) | +1.7% | 0.603 | 0.02275 | **near** |
| Relative strength line vs Nifty at a 1-year high | 10825 | +0.5% (t 2.08) | 6600 | +0.7% (t 1.89) | +1.0% | 0.52 | 0.029379 | **near** |
| Narrowest range in 7 days | 82109 | +0.1% (t 1.44) | 40925 | +0.1% (t 1.73) | +0.5% | 0.476 | 0.041815 | **near** |
| Close 15%+ below the 50-day average (stretched down) | 3781 | +0.0% (t 0.0) | 1801 | +1.3% (t 1.5) | +2.3% | 0.553 | 0.066807 | **drop** |
| New 52-week closing high | 15435 | -0.0% (t -0.09) | 8008 | +0.5% (t 1.43) | +0.8% | 0.52 | 0.076359 | **drop** |
| Factor: top 10% by 6-month return skipping the last month | 3076 | +1.5% (t 4.03) | 1533 | +0.6% (t 1.31) | +1.0% | 0.485 | 0.095098 | **drop** |
| Within 3% of the 52-week high, first day | 14350 | +0.2% (t 0.58) | 7690 | +0.5% (t 1.24) | +0.8% | 0.526 | 0.107488 | **drop** |
| Beats the Nifty by 10%+ over 3 months, first day | 14360 | -0.2% (t -1.34) | 6869 | +0.2% (t 1.11) | +0.6% | 0.487 | 0.1335 | **drop** |
| Up day on 2x the 50-day average volume | 41158 | +0.2% (t 1.21) | 18406 | +0.2% (t 1.09) | +0.6% | 0.476 | 0.137857 | **drop** |
| Down day on 3x the 50-day average volume | 7990 | -0.1% (t -0.4) | 3723 | +0.2% (t 1.05) | +0.8% | 0.477 | 0.146859 | **drop** |
| Close 40%+ above the 200-day average (overextended) | 3659 | +0.4% (t 0.52) | 1780 | +0.7% (t 1.01) | +1.2% | 0.54 | 0.156248 | **drop** |
| New 52-week closing high on 1.5x average volume | 14693 | +0.3% (t 1.07) | 6685 | +0.5% (t 1.01) | +0.8% | 0.531 | 0.156248 | **drop** |
| Factor: bottom 10% by last month's return (short-term reversal) | 3077 | +0.4% (t 1.32) | 1533 | +0.4% (t 0.99) | +0.8% | 0.473 | 0.161087 | **drop** |
| Down 10%+ in 5 days | 7371 | +0.4% (t 1.18) | 3311 | +0.5% (t 0.97) | +1.5% | 0.537 | 0.166023 | **drop** |
| Up 10%+ in 10 days | 17063 | +0.1% (t 0.56) | 8094 | +0.2% (t 0.88) | +0.5% | 0.497 | 0.18943 | **drop** |
| Close above the prior 100-day high | 12257 | +0.1% (t 0.3) | 6201 | +0.3% (t 0.75) | +0.5% | 0.508 | 0.226627 | **drop** |
| MACD crosses below its signal line | 24304 | +0.0% (t 0.22) | 13275 | +0.1% (t 0.71) | +0.7% | 0.475 | 0.238852 | **drop** |
| ATR(14) under 60% of ATR(100), above the 50-day average | 302 | -1.3% (t -0.77) | 52 | +1.9% (t 0.65) | +1.4% | 0.327 | 0.257846 | **drop** |
| 20 > 50 > 200-day averages all lined up, first day | 5033 | -0.1% (t -0.29) | 2322 | +0.2% (t 0.62) | +0.4% | 0.487 | 0.267629 | **drop** |
| Closes in the bottom 20% of the day's range above the 200-day average | 61145 | +0.3% (t 2.36) | 31768 | +0.1% (t 0.6) | +0.5% | 0.477 | 0.274253 | **drop** |
| Factor: highest 10% 60-day volatility | 3078 | +1.0% (t 2.14) | 1533 | +0.4% (t 0.6) | +0.8% | 0.459 | 0.274253 | **drop** |
| ADX(14) crosses above 20 with +DI above -DI | 6744 | +0.0% (t 0.07) | 3227 | +0.2% (t 0.58) | +0.2% | 0.47 | 0.280957 | **drop** |
| Bollinger width in its lowest 20% of 6 months, then close above the upper band | 8960 | +0.3% (t 1.75) | 3895 | +0.1% (t 0.55) | +0.4% | 0.466 | 0.29116 | **drop** |
| New 52-week closing low | 6008 | -0.2% (t -0.28) | 2996 | +0.3% (t 0.53) | +1.2% | 0.516 | 0.298056 | **drop** |
| Aroon up crosses above 70 with Aroon down under 30 | 8493 | +0.3% (t 1.08) | 3619 | +0.1% (t 0.53) | +0.4% | 0.48 | 0.298056 | **drop** |
| Close above the prior 55-day high | 15577 | -0.1% (t -0.28) | 7760 | +0.1% (t 0.34) | +0.3% | 0.502 | 0.366928 | **drop** |
| 50-day average crosses above the 200-day average (golden cross) | 1766 | -0.5% (t -1.06) | 847 | +0.2% (t 0.29) | +0.7% | 0.498 | 0.385908 | **drop** |
| MACD(12,26,9) crosses above its signal line | 24549 | +0.1% (t 1.2) | 13287 | +0.0% (t 0.26) | +0.7% | 0.48 | 0.397432 | **drop** |
| CCI(20) crosses above +100 | 32189 | +0.1% (t 0.83) | 15555 | +0.0% (t 0.25) | +0.4% | 0.485 | 0.401294 | **drop** |
| Up 10%+ over 10 days, then 5 days inside a 5% range | 13561 | +0.2% (t 0.89) | 6429 | +0.1% (t 0.22) | +0.3% | 0.492 | 0.412936 | **drop** |
| Close above the upper Keltner channel (EMA 20 + 2 ATR) | 15814 | -0.0% (t -0.18) | 7465 | +0.0% (t 0.14) | +0.2% | 0.489 | 0.44433 | **drop** |
| Close above the upper Bollinger band (20, 2) | 22435 | +0.0% (t 0.21) | 10211 | +0.0% (t 0.09) | +0.3% | 0.488 | 0.464144 | **drop** |
| Factor: top 10% by closeness to the 52-week high | 3172 | +0.4% (t 1.18) | 1639 | +0.0% (t 0.08) | +0.5% | 0.494 | 0.468119 | **drop** |
| Close above the prior 20-day high | 24729 | -0.2% (t -1.13) | 12291 | +0.0% (t 0.06) | +0.2% | 0.49 | 0.476078 | **drop** |
| Stochastic(14,3) %K crosses below %D above 80 | 19068 | -0.1% (t -0.55) | 10154 | -0.0% (t -0.1) | +0.0% | 0.488 | 0.539828 | **drop** |
| 20-day rate of change turns positive | 30691 | +0.1% (t 1.23) | 15956 | -0.0% (t -0.15) | +0.6% | 0.476 | 0.559618 | **drop** |
| RSI(14) crosses back above 30 | 7189 | -0.3% (t -1.07) | 4254 | -0.1% (t -0.15) | +0.9% | 0.468 | 0.559618 | **drop** |
| Money Flow Index(14) under 20 | 6206 | -0.4% (t -1.38) | 3267 | -0.1% (t -0.19) | +0.6% | 0.48 | 0.575345 | **drop** |
| Stochastic(14,3) %K crosses above %D below 20 | 19631 | -0.2% (t -1.13) | 11060 | -0.1% (t -0.2) | +0.9% | 0.467 | 0.57926 | **drop** |
| MACD crosses above zero | 10461 | +0.0% (t 0.07) | 5356 | -0.1% (t -0.3) | +0.3% | 0.469 | 0.617911 | **drop** |
| Three down closes in a row above the 200-day average | 21491 | +0.6% (t 3.28) | 11019 | -0.1% (t -0.35) | +0.4% | 0.475 | 0.636831 | **drop** |
| Chaikin Money Flow(20) crosses above +0.10 | 18726 | +0.0% (t 0.26) | 11133 | -0.0% (t -0.4) | +0.4% | 0.485 | 0.655422 | **drop** |
| +DI crosses above -DI with ADX above 25 | 4641 | -0.1% (t -0.62) | 2232 | -0.1% (t -0.42) | +0.5% | 0.466 | 0.662757 | **drop** |
| TRIX(15) turns positive | 7461 | +0.0% (t 0.05) | 3627 | -0.1% (t -0.49) | +0.0% | 0.468 | 0.687933 | **drop** |
| Narrowest range in 4 days and an inside bar | 67516 | +0.1% (t 1.74) | 29127 | -0.0% (t -0.51) | +0.4% | 0.467 | 0.694974 | **drop** |
| RSI(14) falls back below 70 | 13310 | +0.2% (t 0.69) | 5696 | -0.2% (t -0.63) | +0.0% | 0.498 | 0.735653 | **drop** |
| Williams %R(14) crosses back above -80 | 38812 | -0.0% (t -0.56) | 22148 | -0.1% (t -0.72) | +0.8% | 0.475 | 0.764238 | **drop** |
| 9-day EMA crosses above the 21-day EMA | 13525 | -0.0% (t -0.3) | 7038 | -0.1% (t -0.75) | +0.3% | 0.47 | 0.773373 | **drop** |
| RSI(14) crosses above 70 (momentum) | 13424 | +0.1% (t 0.54) | 5587 | -0.3% (t -0.8) | -0.1% | 0.498 | 0.788145 | **drop** |
| 50-day average crosses below the 200-day average (death cross) | 1701 | -0.5% (t -1.43) | 1045 | -0.3% (t -0.81) | +0.3% | 0.443 | 0.79103 | **drop** |
| Ichimoku Tenkan crosses above Kijun | 15656 | +0.1% (t 0.43) | 7707 | -0.1% (t -0.81) | +0.2% | 0.466 | 0.79103 | **drop** |
| Factor: lowest 10% 60-day volatility | 3078 | -0.7% (t -2.04) | 1533 | -0.4% (t -0.83) | +0.0% | 0.464 | 0.796731 | **drop** |
| 20-day EMA crosses above the 50-day EMA | 5842 | -0.5% (t -2.44) | 2885 | -0.3% (t -0.86) | -0.1% | 0.475 | 0.805105 | **drop** |
| RSI(2) under 5 | 23057 | +0.3% (t 2.18) | 12530 | -0.2% (t -1.0) | +0.6% | 0.468 | 0.841345 | **drop** |
| Close crosses above the 20-day average | 36227 | +0.0% (t 0.19) | 19084 | -0.1% (t -1.24) | +0.6% | 0.477 | 0.892512 | **drop** |
| MACD crosses above its signal line below zero | 13652 | +0.0% (t 0.19) | 7910 | -0.3% (t -1.25) | +0.4% | 0.46 | 0.89435 | **drop** |
| Money Flow Index(14) crosses above 80 | 15336 | -0.1% (t -0.47) | 7156 | -0.3% (t -1.28) | -0.1% | 0.472 | 0.899727 | **drop** |
| RSI(2) under 10 while above the 200-day average | 19833 | +0.4% (t 2.43) | 10559 | -0.3% (t -1.29) | +0.3% | 0.473 | 0.901475 | **drop** |
| Close above the Ichimoku cloud, first day | 16057 | -0.2% (t -1.41) | 8155 | -0.2% (t -1.35) | +0.3% | 0.469 | 0.911492 | **drop** |
| Close below the lower Bollinger band (20, 2) | 15754 | -0.2% (t -0.79) | 9339 | -0.4% (t -1.36) | +0.6% | 0.482 | 0.913085 | **drop** |
| OBV at a 50-day high while price is not | 21899 | +0.1% (t 0.53) | 10911 | -0.2% (t -1.45) | +0.2% | 0.461 | 0.926471 | **drop** |
| Close back inside the lower Bollinger band | 15839 | -0.1% (t -0.59) | 9345 | -0.3% (t -1.49) | +0.7% | 0.471 | 0.931888 | **drop** |
| Gap down 3%+ | 8145 | -0.6% (t -1.37) | 2902 | -0.8% (t -1.49) | -0.1% | 0.511 | 0.931888 | **drop** |
| Bullish engulfing candle after a down day | 22264 | -0.0% (t -0.27) | 12475 | -0.2% (t -1.53) | +0.4% | 0.466 | 0.936992 | **drop** |
| Close crosses below the 200-day average | 9532 | -0.4% (t -2.03) | 5392 | -0.4% (t -1.62) | +0.2% | 0.443 | 0.947384 | **drop** |
| Factor: bottom 10% by 12-1 month return (losers) | 3077 | -0.9% (t -2.21) | 1533 | -0.7% (t -1.7) | -0.2% | 0.429 | 0.955435 | **drop** |
| Close crosses above the 50-day average | 21306 | -0.2% (t -1.67) | 11380 | -0.2% (t -1.76) | +0.4% | 0.466 | 0.960796 | **drop** |
| CCI(20) crosses back above -100 | 27087 | -0.1% (t -1.23) | 16126 | -0.3% (t -1.79) | +0.5% | 0.471 | 0.963273 | **drop** |
| OBV crosses above its 20-day EMA | 35823 | -0.2% (t -2.56) | 18534 | -0.2% (t -1.96) | +0.4% | 0.471 | 0.975002 | **drop** |
| Relative strength line crosses above its 50-day average | 23761 | -0.3% (t -2.66) | 11709 | -0.3% (t -2.09) | +0.2% | 0.466 | 0.981691 | **drop** |
| Parabolic SAR flips below price | 26770 | -0.1% (t -1.26) | 14534 | -0.2% (t -2.12) | +0.4% | 0.474 | 0.982997 | **drop** |
| Close crosses above the 200-day average | 9691 | -0.5% (t -2.85) | 5163 | -0.5% (t -2.16) | +0.1% | 0.46 | 0.984614 | **drop** |
| Close above a rising 200-day average, first day | 6418 | +0.0% (t 0.06) | 3522 | -0.6% (t -2.3) | +0.0% | 0.46 | 0.989276 | **drop** |
| Up-day volume 1.5x down-day volume over 50 days, above the 50-day average | 17005 | -0.0% (t -0.07) | 8348 | -0.3% (t -2.32) | +0.2% | 0.465 | 0.98983 | **drop** |
| Hammer after a 5-day decline | 9436 | -0.1% (t -0.37) | 6065 | -0.3% (t -2.39) | +0.6% | 0.481 | 0.991576 | **drop** |
| Supertrend(10, 3) turns up | 7606 | -0.5% (t -2.25) | 4223 | -0.5% (t -2.66) | -0.1% | 0.459 | 0.996093 | **drop** |
| RSI(14) crosses above 50 | 34165 | -0.1% (t -0.81) | 17936 | -0.2% (t -2.7) | +0.4% | 0.47 | 0.996533 | **drop** |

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

- near: Factor: top 10% by 12-month return skipping the last month (momentum): ACMESOLAR, ACUTAAS, AEGISLOG, AETHER, ANANDRATHI, APARINDS, ATHERENERG, AZAD, BALRAMCHIN, BHEL, CEMPRO, CHENNPETRO, CPPLUS, CRAFTSMAN, CUPID, DIVISLAB, EMCURE, ENGINERSIN, FINCABLES, GLAND, GVT&D, HEGAM, HFCL, HONASA, INOXINDIA, JINDALSAW, KIRLOSENG, LAURUSLABS, LENSKART, LLOYDSME and 19 more
- near: Narrowest range in 7 days: AAVAS, ACE, ACMESOLAR, ADANIENSOL, ASAHIINDIA, ATUL, AVANTIFEED, BELRISE, BHARATFORG, BHARTIARTL, BPCL, CHOLAHLDNG, COALINDIA, DALBHARAT, EMCURE, ENDURANCE, ETERNAL, EXIDEIND, GRASIM, HINDZINC, ICICIGI, IRB, ITI, JSWCEMENT, JSWINFRA, JUBLINGREA, JWL, LICI, LTM, MARUTI and 17 more
- near: Relative strength line vs Nifty at a 1-year high: CUPID, ICICIBANK, KOTAKBANK, PETRONET

## Every recommendation and what happened

The desk printed **1008 trade plans** since 2026-11-13. **0** passed every check (a real call); the rest failed at least one check, most often the many-signals test, and were shown as plans only. Each plan is scored on Dhan daily bars: stop first if the stop and target are touched the same day, otherwise target, otherwise sold at the 21st close. Rupee results use the plan's own share count and 0.25% charges.

- Closed so far: 145 (target 51, stop 94, time exit 0); open: 863.
- All plans, including open ones marked to the last close: average +0.0%, -0.3% vs the Nifty, 0.452 beat the Nifty, Rs -104,906 if every plan had been taken.
- Closed plans only: average -0.8%, Rs -46,886.
- Real calls (all checks passed): 0.

| Signal | plans | closed | target / stop / time | average so far | vs Nifty so far | Rs if all taken |
|---|---|---|---|---|---|---|
| flag | 449 | 79 | 32 / 47 / 0 | +0.3% | -0.6% | -13,940 |
| don55 | 160 | 21 | 5 / 16 / 0 | -0.5% | -0.3% | -25,008 |
| nr7 | 155 | 23 | 8 / 15 / 0 | +0.4% | +0.6% | -12,247 |
| hi52v | 83 | 6 | 0 / 6 / 0 | -0.2% | +0.4% | -18,907 |
| qdrop10 | 62 | 3 | 2 / 1 / 0 | -1.1% | -1.2% | -19,899 |
| volbreak | 42 | 8 | 1 / 7 / 0 | -1.5% | -1.4% | -11,188 |
| downtrend | 24 | 4 | 3 / 1 / 0 | +0.9% | -0.7% | 709 |
| qdrop | 23 | 1 | 0 / 1 / 0 | +1.6% | +1.6% | 1,459 |
| macd0 | 10 | 0 | 0 / 0 / 0 | -0.9% | +0.8% | -5,885 |

### The live track record (picks logged before the outcome)

| Kind | picks | vs Nifty so far | share ahead of Nifty |
|---|---|---|---|
| dips | 84 | +0.4% | 0.393 |
| rising | 450 | +0.3% | 0.48 |
| score0 | 220 | -0.4% | 0.377 |
| score2 | 376 | -0.9% | 0.412 |
| score4 | 230 | +0.3% | 0.474 |
| score6 | 119 | +1.5% | 0.571 |

Kinds: *rising* = tested breakout signals on leading stocks, *dips* = tested dip signals, *score0/2/4/6* = the research screener's score bands (score0 is a random control group). These are days old, so they say very little yet; they become meaningful after 21 trading days.

### Latest plans, newest first

| Day | Stock | Signal | Entry | Stop | Target | Qty | Called? | Status | Days | Return | vs Nifty | Rs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-04 | WELSPUNLIV | flag | 284.0 | 256.0 | 326.0 | 176 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | UNITDSPR | nr7 | 1468 | 1394 | 1580 | 34 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | STARHEALTH | don55 | 589 | 555 | 640 | 84 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | SONACOMS | nr7 | 958 | 899 | 1047 | 52 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | POLICYBZR | flag | 1206 | 1108 | 1354 | 41 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | PETRONET | hi52v | 345.0 | 320.5 | 382.0 | 144 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | PERSISTENT | nr7 | 6160 | 5730 | 6810 | 8 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | NAVINFLUOR | nr7 | 10700 | 10000 | 11750 | 4 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | MCX | don55 | 4110 | 3750 | 4650 | 12 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | LTM | nr7 | 4260 | 3990 | 4665 | 11 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | KOTAKBANK | don55 | 530 | 503 | 571 | 94 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | JSWINFRA | nr7 | 353.0 | 327.0 | 392.0 | 141 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | JKTYRE | don55 | 379.0 | 348.5 | 425.0 | 131 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | J&KBANK | qdrop10 | 148.75 | 134.75 | 169.75 | 336 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | INOXINDIA | hi52v | 2310 | 2085 | 2650 | 21 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | IIFL | qdrop | 541 | 492 | 615 | 92 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | ICICIGI | nr7 | 1686 | 1600 | 1816 | 29 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | HINDUNILVR | don55 | 2205 | 2075 | 2400 | 22 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | GROWW | hi52v | 241.0 | 214.5 | 280.75 | 188 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | GLENMARK | don55 | 3015 | 2820 | 3310 | 16 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | FLUOROCHEM | hi52v | 5180 | 4780 | 5780 | 9 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | ETERNAL | nr7 | 371.5 | 345.5 | 410.5 | 134 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | EICHERMOT | nr7 | 8100 | 7670 | 8750 | 6 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | DIVISLAB | don55 | 12850 | 12025 | 14100 | 3 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | DEEPAKFERT | flag | 1522 | 1398 | 1708 | 32 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | CUPID | don55 | 440.0 | 397.5 | 504.0 | 113 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | CUB | qdrop10 | 212.5 | 187.25 | 250.5 | 198 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | CGCL | qdrop10 | 215.25 | 202.75 | 234.0 | 232 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | CEMPRO | qdrop10 | 1282 | 1154 | 1474 | 39 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | BRIGADE | flag | 602 | 557 | 670 | 83 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | BEML | flag | 2355 | 2115 | 2715 | 20 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | BELRISE | flag | 242.75 | 223.0 | 272.5 | 205 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | AUROPHARMA | don55 | 1902 | 1790 | 2070 | 26 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | ASHOKLEY | qdrop10 | 148.5 | 136.5 | 166.5 | 336 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | ANURAS | hi52v | 1386 | 1300 | 1516 | 36 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | ANGELONE | flag | 389.5 | 353.5 | 443.5 | 128 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | ADANIGREEN | qdrop | 1200 | 1070 | 1396 | 38 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | ACE | flag | 1320 | 1214 | 1480 | 37 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-04 | ABDL | flag | 876 | 801 | 989 | 57 | no | open | 0 | n/a | n/a | 0 |
| 2026-12-03 | VIJAYA | flag | 1598 | 1468 | 1794 | 31 | no | open | 1 | +2.2% | +2.0% | 946 |
| 2026-12-03 | URBANCO | hi52v | 196.0 | 165.25 | 242.25 | 162 | no | open | 1 | +0.7% | +0.5% | 151 |
| 2026-12-03 | UNOMINDA | hi52v | 1430 | 1324 | 1590 | 34 | no | open | 1 | -1.5% | -1.7% | -836 |
| 2026-12-03 | TIINDIA | nr7 | 2270 | 2100 | 2525 | 22 | no | open | 1 | -0.7% | -0.9% | -490 |
| 2026-12-03 | SYRMA | nr7 | 1600 | 1442 | 1838 | 31 | no | open | 1 | +0.5% | +0.3% | 133 |
| 2026-12-03 | SUNPHARMA | nr7 | 1900 | 1804 | 2044 | 26 | no | open | 1 | -1.5% | -1.6% | -841 |
| 2026-12-03 | SRF | don55 | 2630 | 2500 | 2825 | 19 | no | open | 1 | -1.0% | -1.2% | -640 |
| 2026-12-03 | SONACOMS | don55 | 969 | 909 | 1059 | 51 | no | open | 1 | -1.1% | -1.3% | -659 |
| 2026-12-03 | SANSERA | don55 | 5080 | 4670 | 5700 | 9 | no | open | 1 | +0.4% | +0.2% | 67 |
| 2026-12-03 | RAINBOW | volbreak | 1342 | 1204 | 1550 | 36 | no | open | 1 | -0.3% | -0.5% | -265 |
| 2026-12-03 | PTCIL | hi52v | 27400 | 24400 | 31900 | 1 | no | open | 1 | +0.8% | +0.6% | 156 |
| 2026-12-03 | POWERINDIA | nr7 | 32700 | 29350 | 37750 | 1 | no | open | 1 | -1.3% | -1.5% | -522 |
| 2026-12-03 | POLICYBZR | flag | 1204 | 1098 | 1364 | 41 | no | open | 1 | +0.2% | +0.0% | -4 |
| 2026-12-03 | PETRONET | nr7 | 334.0 | 314.5 | 363.5 | 149 | no | open | 1 | +3.3% | +3.1% | 1,515 |
| 2026-12-03 | PAYTM | nr7 | 1762 | 1578 | 2038 | 27 | no | open | 1 | -1.0% | -1.2% | -578 |
| 2026-12-03 | NUVAMA | nr7 | 1854 | 1704 | 2080 | 26 | no | open | 1 | -1.7% | -1.9% | -937 |
| 2026-12-03 | NETWEB | volbreak | 4480 | 3975 | 5240 | 9 | no | open | 1 | -1.7% | -1.9% | -780 |
| 2026-12-03 | MAXHEALTH | don55 | 1110 | 1024 | 1240 | 45 | no | open | 1 | -2.0% | -2.2% | -1,124 |
| 2026-12-03 | J&KBANK | qdrop10 | 145.75 | 130.75 | 168.25 | 333 | no | open | 1 | +2.0% | +1.8% | 854 |
| 2026-12-03 | INOXINDIA | nr7 | 2240 | 2025 | 2565 | 22 | no | open | 1 | +3.1% | +2.9% | 1,421 |
| 2026-12-03 | IIFL | qdrop | 550 | 501 | 624 | 90 | no | open | 1 | -1.6% | -1.8% | -925 |
| 2026-12-03 | IGIL | don55 | 500 | 457 | 565 | 100 | no | open | 1 | +0.0% | -0.2% | -110 |
| 2026-12-03 | HINDPETRO | nr7 | 374.0 | 347.0 | 414.5 | 133 | no | open | 1 | +1.5% | +1.3% | 627 |
| 2026-12-03 | GODREJPROP | flag | 1856 | 1718 | 2064 | 26 | no | open | 1 | -1.6% | -1.8% | -911 |
| 2026-12-03 | GODREJCP | nr7 | 924 | 867 | 1010 | 54 | no | open | 1 | +1.3% | +1.1% | 515 |
| 2026-12-03 | GLENMARK | don55 | 2930 | 2745 | 3210 | 17 | no | open | 1 | +2.9% | +2.7% | 1,331 |
| 2026-12-03 | FORTIS | volbreak | 873 | 804 | 977 | 57 | no | open | 1 | -1.4% | -1.6% | -837 |
| 2026-12-03 | FORCEMOT | don55 | 22925 | 20800 | 26125 | 2 | no | open | 1 | +0.1% | -0.1% | -75 |
| 2026-12-03 | ENRIN | don55 | 3420 | 3100 | 3900 | 14 | no | open | 1 | -1.8% | -2.0% | -962 |
| 2026-12-03 | DIVISLAB | don55 | 12675 | 11825 | 13950 | 3 | no | open | 1 | +1.3% | +1.1% | 403 |
| 2026-12-03 | DELHIVERY | nr7 | 460.5 | 431.0 | 505.0 | 108 | no | open | 1 | -0.2% | -0.4% | -205 |
| 2026-12-03 | CYIENT | hi52v | 1320 | 1160 | 1560 | 31 | no | open | 1 | +0.9% | +0.7% | 273 |
| 2026-12-03 | COHANCE | don55 | 520 | 470 | 595 | 96 | no | open | 1 | -0.8% | -1.0% | -547 |
| 2026-12-03 | CIEINDIA | don55 | 401.5 | 373.0 | 444.5 | 124 | no | open | 1 | -1.7% | -1.9% | -974 |
| 2026-12-03 | CHENNPETRO | qdrop10 | 1280 | 1144 | 1484 | 36 | no | open | 1 | +0.2% | -0.0% | -29 |
| 2026-12-03 | CGCL | qdrop10 | 215.5 | 202.5 | 235.0 | 232 | no | open | 1 | -0.1% | -0.3% | -199 |
| 2026-12-03 | CEMPRO | qdrop10 | 1288 | 1154 | 1490 | 37 | no | open | 1 | -0.5% | -0.7% | -356 |
| 2026-12-03 | CAMS | nr7 | 722 | 672 | 797 | 69 | no | open | 1 | +1.7% | +1.5% | 745 |
| 2026-12-03 | BRIGADE | flag | 612 | 566 | 681 | 81 | no | open | 1 | -1.6% | -1.8% | -914 |
| 2026-12-03 | BIOCON | volbreak | 379.0 | 351.5 | 420.5 | 131 | no | open | 1 | -0.5% | -0.7% | -386 |
| 2026-12-03 | BELRISE | flag | 241.25 | 221.5 | 271.0 | 207 | no | open | 1 | +0.6% | +0.4% | 163 |

Full ledger: `journal/recommendations.json` (1008 plans).

## The desk's own signal back-test

The 30 signals behind the desk's buy lists, re-tested every run on Dhan daily data from 2015-11-09 (out-of-sample from 2024-12-04, 498 stocks). 7 pass the desk's single-signal test in rising markets; 0 of 30 survive the joint many-signals test (risk lab), which is why the desk makes no real calls. Moved here from the Trading Terminal so the terminal stays a clean screen.

| Signal | passes (rising) | passes (weak) | cases after | 10-day vs Nifty after | lift vs average stock | many-signals p | survives |
|---|---|---|---|---|---|---|---|
| Gap up of 3% or more that holds into the close on 2x volume | no | yes | 229 | +1.66% | +1.42% | 0.434 | no |
| New 52-week closing high on 1.5x average volume | yes | no | 1017 | +1.49% | +1.25% | 0.434 | no |
| Relative strength line at a 1-year high before the price is | yes | no | 255 | +1.40% | +1.16% | 0.434 | no |
| Proven stock 25% below its 52-week high, first close back above its 20-day average | no | no | 808 | +1.22% | +0.98% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 15%+ within 10 days | yes | no | 157 | +1.16% | +0.92% | 0.434 | no |
| Bull flag: up 10%+ over 10 days, then 5 days inside a 5% range (trader-scanner) | yes | no | 2050 | +1.09% | +0.85% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 10%+ within 10 days | yes | no | 727 | +0.93% | +0.69% | 0.434 | no |
| Donchian breakout: close above the 55-day high (turtle rule) | yes | no | 2497 | +0.78% | +0.54% | 0.434 | no |
| Oversold bounce: RSI(14) under 30 yesterday, closes up today (trader-scanner) | no | no | 1471 | +0.72% | +0.48% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls 25%+ within 20 days | no | no | 39 | +0.68% | +0.44% | 0.434 | no |
| Tightest range in 7 days, inside the prior bar, in an uptrend | yes | no | 3159 | +0.65% | +0.40% | 0.434 | no |
| Volume breakout above the 20-day high (existing setup) | no | no | 2435 | +0.52% | +0.28% | 0.434 | no |
| MACD crosses above its signal line while above zero | no | no | 1706 | +0.47% | +0.23% | 0.434 | no |
| Overextended: RSI(14) over 80 and 25% above the 50-day average (warning) | no | no | 118 | +0.41% | +0.17% | 0.434 | no |
| Strong trend starting: ADX(14) crosses above 25 with buyers in control | no | no | 1074 | +0.38% | +0.14% | 0.434 | no |
| 20-day closing-high breakout with turnover of Rs 10 crore or more (nse-day-trader / trader-scanner) | no | no | 6393 | +0.37% | +0.13% | 0.434 | no |
| Trend template: price above rising 50, 150 and 200-day averages, near its 52-week high | no | no | 1323 | +0.32% | +0.08% | 0.434 | no |
| Downtrend: below a falling 200-day average and 50-day below 200-day (warning) | no | no | 844 | +0.31% | +0.07% | 0.434 | no |
| Accumulation: up-day volume 1.5x down-day volume over 50 days, above the 50-day average | no | no | 2816 | +0.24% | -0.00% | 0.434 | no |
| Pullback in an uptrend (existing setup) | no | no | 1927 | +0.23% | -0.01% | 0.434 | no |
| Three down closes in a row while above the 200-day average | no | no | 3237 | +0.18% | -0.06% | 0.434 | no |
| Closes back above the 200-day average after 20+ days below | no | no | 502 | +0.13% | -0.11% | 0.434 | no |
| Closes in the bottom 20% of its day's range while above the 200-day average | no | no | 9147 | +0.12% | -0.11% | 0.434 | no |
| Supertrend(10, 3) turns up | no | no | 1336 | +0.11% | -0.13% | 0.434 | no |
| Short dip in an uptrend: RSI(2) under 10 while above the 200-day average | no | no | 3020 | +0.09% | -0.15% | 0.434 | no |
| Bollinger squeeze breakout: band width in its lowest 20% of 6 months, close above the upper band | no | no | 1491 | +0.06% | -0.18% | 0.434 | no |
| Proven stock (beat the Nifty by 20%+ over 2 years) falls to 25% below its 52-week high | no | no | 877 | +0.05% | -0.19% | 0.434 | no |
| Closes back above the 20-day average after 5+ days below, in an uptrend (trader-scanner) | no | no | 1399 | +0.02% | -0.22% | 0.434 | no |
| Oversold: RSI(14) under 30 (trader-scanner) | no | no | 1065 | -0.05% | -0.29% | 0.434 | no |
| Volatility contraction near the high: 10-day range under 60% of the 50-day range | no | no | 1 | n/a | n/a | None | no |

## The terminal's intraday back-test (last month)

Desk picks bought at 09:30, 12:30 or 15:00 on each of the last 22 sessions (2026-11-02 to 2026-12-03), 489 stocks, 5-minute Dhan bars, held to the plan's exit. Rules passing: 0.

| Buy time | trades | average vs Nifty | share up | t | passes | Rs over the month |
|---|---|---|---|---|---|---|
| 09:30 | 1641 | -0.23% | 41% | -6.25 | no | -52522 |
| 12:30 | 1641 | -0.08% | 43% | -3.34 | no | 33644 |
| 15:00 | 1641 | -0.10% | 43% | -8.48 | no | -36267 |

## Rule changes

- 2026-12-04: now favoured: Factor: top 10% by closeness to the 52-week high; no longer favoured: Factor: top 10% by 12-month return skipping the last month (momentum); no longer favoured: Factor: top 10% by 6-month return skipping the last month; no longer a warning: Factor: bottom 10% by 12-1 month return (losers)
- 2026-12-03: Relative strength line crosses above its 50-day average removed from avoid; now favoured: Factor: top 10% by 12-month return skipping the last month (momentum); now favoured: Factor: top 10% by 6-month return skipping the last month
- 2026-12-01: no longer a warning: Close above a rising 200-day average, first day; no longer a warning: Factor: bottom 10% by last month's return (short-term reversal)
- 2026-11-30: Relative strength line crosses above its 50-day average added to avoid; now favoured: Beats the Nifty by 10%+ over 3 months, first day; now a warning: 20-day EMA crosses above the 50-day EMA; now a warning: OBV crosses above its 20-day EMA; now a warning: Close crosses above the 200-day average; now a warning: Close crosses below the 200-day average

## Daily log, newest first

- **2026-12-04** (run 04 Dec 2026 16:56 IST): Nifty 50 closed at 25,698.9 (above its 200-day average, so the desk used its rising-market rules). 498 stocks loaded from Dhan. Desk signals passing its own back-test: 7 for rising markets, 1 for weak markets. Trade plans printed: 39, real calls (every check passed): 0. Indicator lab: 0 kept of 78. All plans so far: 1008 (145 closed, 863 open).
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

Back-test 2015-11-09 to 2026-12-04 on 486 stocks; out of sample from 2023-12-05. Charges 0.35% per name replaced. Kept: none. Leaning (watch, not proven): mom12_1, mom_nse, resid_mom, mom_trend.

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

