# The Rolling Stocks

A single-page technical stock checker. Type in a ticker (US or TSX) and get a Buy / Hold / Sell score based on a trend-following rule set:

- **Trend:** price vs. the 200-day average, 50-day vs. 200-day, slope of the 200-day, confirmed 200-day breaks, swing-low breaks, higher highs / higher lows, breakouts from a former downtrend
- **Momentum:** RSI (14), MACD, stochastics, money flow index
- **Divergences:** RSI vs. price

Every rule that fires is listed with its points, alongside a chart of price, the 50/200-day averages and RSI. There's also a watchlist with a "Scan all" button. Settings and the watchlist live only in your browser's local storage.

## Setup

Browsers can't fetch Yahoo Finance data directly, so the page reads prices through a tiny Cloudflare Worker (free tier is plenty).

1. In the Cloudflare dashboard: **Workers & Pages → Create → Worker**, paste in `worker.js`, and deploy.
2. Open the page, expand **Data source settings**, paste your Worker URL, and save.

US tickers have no suffix (`AAPL`). TSX tickers end in `.TO` (`SHOP.TO`), TSX Venture in `.V`.

A Financial Modeling Prep free key is supported as a fallback for US tickers.

## Disclaimer

Educational tool, not financial advice. It scores mechanical rules only; chart patterns, sentiment and seasonality are not included.

## License

MIT
