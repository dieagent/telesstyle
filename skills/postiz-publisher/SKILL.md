---
name: postiz-publisher
description: Upload and schedule rendered telesstyle MP4 videos to X, TikTok, Instagram, YouTube Shorts, or Telegram via the Postiz Public API (docs.postiz.com/public-api).
---

# Postiz Publisher Skill

Use `scripts/postiz_publish.mjs` to publish or schedule finished vertical MP4 videos from `telesstyle` through Postiz (`https://api.postiz.com/public/v1/` or a self-hosted Postiz instance).

## Prerequisites
1. Set `POSTIZ_API_KEY` in your environment (from Postiz Settings -> API Key).
2. Optional: set `POSTIZ_BASE_URL` if self-hosting (default: `https://api.postiz.com/public/v1`).

## Commands

```bash
# 1. List connected social channels (get integration IDs)
node scripts/postiz_publish.mjs list

# 2. Upload an MP4 and schedule (or publish now)
node scripts/postiz_publish.mjs publish \
  --file examples/teles-ads-15s/out/teles-ads-15s.mp4 \
  --integration <INTEGRATION_ID> \
  --text "Stop guessing with Telegram Ads. Scale with precision at telesads.com" \
  --date "2026-12-30T14:00:00.000Z"
```

## Notes
- Always confirm with the user before publishing live to external social accounts.
- Rate limits: 100 req/hr (Postiz Cloud) / 90 req/hr (self-hosted) on `POST /posts`.
