# card-gift-proxy

Proxy layer for purchasing the Go-To Visa Gift Card ($150 digital) from card.gift through your own origin.

## Working methods (no break)

1. **iframe embed** — `card.gift` product page has no `X-Frame-Options` / no `frame-ancestors`. Checkout domain is locked (`DENY` + `frame-ancestors 'none'`). UI loads; final payment step leaves the frame or opens their checkout.
2. **Vercel / Next rewrite** — `/gift` and `/proxy/:path*` reverse-proxy to `https://card.gift/...`. Same origin in the address bar for the product step.
3. **Direct link** — open the official configure URL in a new tab (cleanest for full purchase).

## Deploy

```bash
npm i
npx vercel
```

Or connect the GitHub repo to Vercel dashboard.

Target URL:

`https://card.gift/product/go-to-visa-gift-card/configure?cardType=digital&cardValue=150`
