# The Rolling Stocks

A single-page technical stock checker. Type in a ticker (US or TSX) and get a Buy / Hold / Sell score based on a trend-following rule set. Analysis runs on the **weekly** chart, built from five years of daily prices.

Rules, in order of importance:

1. **Trend:** weekly higher highs / higher lows (or lower highs / lower lows), and price position vs. the 200-day simple moving average. Breaks and breakouts need three closes to count (the three-bar rule), unless the move is very fast. A lower high, a lower low and a confirmed 200-day break together give a sell signal. Moves 10%+ away from the 200-day are flagged as stretched.
2. **Money flow:** direction of the Accumulation/Distribution line and Chaikin Money Flow.
3. **Momentum (supporting only):** weekly MACD vs. its signal line, RSI (14) hooks off overbought/oversold, stochastic hooks off oversold, and RSI/MACD divergences.

**Key support / resistance** (top stats box) comes from the weekly chart: the nearest swing low/high below and above price over the last two years, where price has turned before. Old resistance can become new support, so highs and lows count on either side; swing points within ~3% are treated as one level, and the box shows how many times each was tested. These levels are drawn as soft solid lines on every chart. Reference only, not scored.

**14-day support / resistance** (lowest low / highest high of the previous 14 trading days) is shown on every chart view and noted when price is near it (as stepped lines that move day by day on the 2, 12 and 32-week charts) for reference. It isn't scored: a backtest on eight stocks from Oct 2022 to Dec 2026 found no edge in buying at the 14-day low or selling at the 14-day high, and the levels broke about a third of the time.

**Time horizons:** a 2 / 12 / 32 week table compares the short-term move with the longer trend. For each window it shows the trend (price vs. its 10, 60 or 160-day average and whether that average is rising: Up, Down, Sideways, Turning up, Turning down), % change, low–high range and where price sits in it, plus a one-line summary (e.g. "short-term dip within a longer uptrend"). Chart buttons switch between daily 2-week, 12-week and 32-week views and the weekly 3-year view, and the watchlist shows the three trends as arrows. Horizons are context only and don't change the score.

Momentum can't override the trend: the verdict is capped at Hold unless price has held above the 200-day for three closes and the weekly chart isn't making lower highs and lower lows.

Every rule that fires is listed with its points, alongside a weekly chart with the 40-week (≈200-day) average, swing highs/lows and RSI. Settings and the watchlist live only in your browser's local storage.

## Watchlist

- **Add one ticker:** type it and press **+ Watchlist**. It's added and checked straight away, with the full breakdown shown.
- **Add several at once:** type them separated by commas or spaces (e.g. `AAPL, CNQ.TO RY.TO`) and press **+ Watchlist**. New tickers are added and scored one after another. Tickers already on the list are skipped, and entries that don't look like tickers are reported and ignored.
- **Check** looks up one ticker at a time. If the box holds more than one, it shows an error pointing you to **+ Watchlist**.
- **Scan all** re-scores every ticker on the list. Click a ticker to open its full breakdown, or **Remove** to drop it.
- A ticker that can't be fetched (mistyped, delisted, or missing the `.TO` suffix) shows **Error**. Hover over the badge for the reason.

## Setup

Browsers can't fetch Yahoo Finance data directly, so the page reads prices through a tiny Cloudflare Worker. The free plan (100,000 requests a day) is plenty, and responses are cached for 15 minutes.

### 1. Create the Worker

1. Sign in to the [Cloudflare dashboard](https://dash.cloudflare.com) (a free account works) and open **Workers & Pages** from the sidebar (under **Compute**).
2. Click **Create application → Start with Hello World!**
   (Cloudflare now calls Workers "applications"; there's no separate "Create Worker" button.)
3. Give it a name, e.g. `rolling-stocks-data`, and click **Deploy**. Ignore the sample code.
4. Click **Edit code**, delete everything in the editor, paste in the full contents of [`worker.js`](worker.js), and click **Deploy** again.
5. Copy the Worker's URL. It looks like `https://rolling-stocks-data.<your-subdomain>.workers.dev`.

### 2. Test it

Open this in your browser (with your own URL):

```
https://rolling-stocks-data.<your-subdomain>.workers.dev/?symbol=AAPL&range=5y
```

You should see a long block of JSON price data. `{"chart":{"error":{"description":"Bad or missing symbol"}}}` means the Worker is running but the `symbol=` part is missing or mistyped.

### 3. Connect the page

Open The Rolling Stocks, expand **Data source settings**, paste the Worker URL into **Worker URL**, and click **Save settings**. The URL is saved only in your browser, so anyone you share the page with can use your Worker URL or deploy their own.

US tickers have no suffix (`AAPL`). TSX tickers end in `.TO` (`SHOP.TO`), TSX Venture in `.V`.

A Financial Modeling Prep free key is supported as a fallback for US tickers.

## Disclaimer

Educational tool, not financial advice. It scores mechanical rules only; chart patterns, trading ranges, trendlines, fundamentals, sentiment and seasonality are not included.

## License

MIT
