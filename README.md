# The Rolling Stocks

A single-page technical stock checker. Type in a ticker (US or TSX) and get a Buy / Hold / Sell score based on a trend-following rule set. Analysis runs on the **weekly** chart, built from five years of daily prices.

Rules, in order of importance:

1. **Trend:** weekly higher highs / higher lows (or lower highs / lower lows), and price position vs. the 200-day simple moving average. Breaks and breakouts need three closes to count (the three-bar rule), unless the move is very fast. A lower high, a lower low and a confirmed 200-day break together give a sell signal. Moves 10%+ away from the 200-day are flagged as stretched.
2. **Money flow:** direction of the Accumulation/Distribution line and Chaikin Money Flow.
3. **Momentum (supporting only):** weekly MACD vs. its signal line, RSI (14) hooks off overbought/oversold, stochastic hooks off oversold, and RSI/MACD divergences.

**14-day support / resistance** (lowest low / highest high of the previous 14 trading days) is shown on the chart and in the stats for reference. It isn't scored: a backtest on eight stocks from Oct 2022 to Dec 2026 found no edge in buying at the 14-day low or selling at the 14-day high, and the levels broke about a third of the time.

Momentum can't override the trend: the verdict is capped at Hold unless price has held above the 200-day for three closes and the weekly chart isn't making lower highs and lower lows.

Every rule that fires is listed with its points, alongside a weekly chart with the 40-week (≈200-day) average, swing highs/lows and RSI. There's also a watchlist with a "Scan all" button. Settings and the watchlist live only in your browser's local storage.

## Setup

Browsers can't fetch Yahoo Finance data directly, so the page reads prices through a tiny Cloudflare Worker (free tier is plenty).

1. In the Cloudflare dashboard: **Workers & Pages → Create → Worker**, paste in `worker.js`, and deploy.
2. Open the page, expand **Data source settings**, paste your Worker URL, and save.

US tickers have no suffix (`AAPL`). TSX tickers end in `.TO` (`SHOP.TO`), TSX Venture in `.V`.

A Financial Modeling Prep free key is supported as a fallback for US tickers.

## Disclaimer

Educational tool, not financial advice. It scores mechanical rules only; chart patterns, trading ranges, trendlines, fundamentals, sentiment and seasonality are not included.

## License

MIT
