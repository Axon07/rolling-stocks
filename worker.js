// Cloudflare Worker: tiny proxy that fetches daily price history from Yahoo Finance
// and adds the CORS header so The Rolling Stocks page can read it from any browser.
// Only the chart endpoint is allowed, so it can't be used as an open proxy.
// Deploy: Cloudflare dashboard > Workers & Pages > Create > Worker > paste this > Deploy.

export default {
  async fetch(request) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    const url = new URL(request.url);
    const symbol = (url.searchParams.get("symbol") || "").trim();
    const range = ["1y", "2y", "5y"].includes(url.searchParams.get("range"))
      ? url.searchParams.get("range")
      : "2y";

    if (!/^[A-Za-z0-9.\-^=]{1,20}$/.test(symbol)) {
      return new Response(JSON.stringify({ chart: { error: { description: "Bad or missing symbol" } } }), {
        status: 400,
        headers: { ...cors, "Content-Type": "application/json" },
      });
    }

    const upstream =
      "https://query1.finance.yahoo.com/v8/finance/chart/" +
      encodeURIComponent(symbol) +
      "?range=" + range + "&interval=1d";

    const r = await fetch(upstream, {
      headers: { "User-Agent": "Mozilla/5.0" },
      cf: { cacheTtl: 900, cacheEverything: true }, // cache 15 min
    });

    return new Response(r.body, {
      status: r.status,
      headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "public, max-age=900" },
    });
  },
};
