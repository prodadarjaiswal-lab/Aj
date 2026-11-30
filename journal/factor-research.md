# Which stock-pick rules have the best evidence in India (research, 29 Nov 2026)

Published evidence (past performance and back-tests, not a promise):

| Factor | Evidence in India | Source |
|---|---|---|
| Momentum (winners keep winning) | Strongest priced factor: WML +10.96% a year, vol 17.3%, Oct 1993 - Dec 2025. Big crashes: -62% (2000-05), -53% (2008-09), -37% (2013-14), -28% (2020). | [IIMA Indian Fama-French-momentum data](https://faculty.iima.ac.in/iffm/Indian-Fama-French-Momentum/drawdown.php) |
| Momentum, risk-adjusted (NSE index rule) | Nifty200 Momentum 30: 19.2% a year vs 15.1% for the Nifty 200 (Apr 2005 - Feb 2026); beat it in 15 of 20 years; worst fall -68% vs -64%. Rule: 6- and 12-month return / volatility, top 30. | [NSE momentum whitepaper 2026](https://www.niftyindices.com/docs/default-source/indices/nifty200-momentum-30/momentum-strategy-whitepaper_2026.pdf) |
| Low volatility | Alpha Low-Vol 30: 20.3% a year vs 13.5% for the Nifty 50 (Apr 2005 - May 2017). Blends with quality/low-vol fell far less in 2008 (-44% vs -67%). | [NSE multi-factor whitepaper](https://archives.nseindia.com/content/indices/NIFTY_Multi-Factor_Indices_whitepaper.pdf), [Alpha Low-Vol 30 whitepaper](https://www.niftyindices.com/docs/default-source/indices/nifty-alpha-low-volatility-30/nifty-alpha-low-volatility-30-whitepaper_2020.pdf) |
| Value | HML +6.86% a year (1993-2025), worst fall -64%. | IIMA data above |
| Quality | Nifty200 Quality 30 index exists with long back-test; quality + low-vol is the smoothest blend. | [NSE Quality 30 whitepaper](https://archives.nseindia.com/content/indices/NIFTY200_Quality30_Whitepaper_Final.pdf) |
| Size (small beats big) | Negative in India: SMB -4.0% a year, -87% drawdown. Not used. | IIMA data above |

What we can and cannot test on our own data:
- Price-based rules (momentum variants, 52-week high, low volatility, low beta, blends, trend switch, 3-year losers) are tested in `scripts/dhan_refresh/factor_lab.py` on 11 years of Dhan daily history, as monthly 30-stock portfolios net of charges, with an out-of-sample split and Holm's many-ideas correction. Results: `journal/factor-lab.json` and the "Stock-pick factors" section of `JOURNAL.md`.
- Value and quality need point-in-time fundamentals (what book value, earnings and ROE were on each past date). This repo keeps about 2 weeks of fundamentals and 2 quarters of results, so they are **not tested**. The Value tab's Damodaran screen therefore stays labelled as unproven by our own back-test.
