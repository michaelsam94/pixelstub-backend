# PixelStub Backend

Cloudflare Worker API for building and streaming DummyImage-backed placeholders.

## Scripts

- `npm run dev` starts Wrangler locally.
- `npm test` runs the API tests.
- `npm run deploy` deploys to Cloudflare Workers.

## Environment

Set these in `wrangler.jsonc` or Cloudflare dashboard variables:

- `ALLOWED_ORIGIN`
- `UPSTREAM_BASE_URL`

## Endpoints

- `GET /api/health`
- `GET /api/presets`
- `POST /api/placeholders/build`
- `POST /api/placeholders/image`
