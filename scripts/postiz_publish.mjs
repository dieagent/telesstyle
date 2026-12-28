#!/usr/bin/env node
/**
 * Postiz Public API uploader & scheduler for telesstyle videos.
 * Docs: https://docs.postiz.com/public-api
 *
 * Usage:
 *   POSTIZ_API_KEY=... node scripts/postiz_publish.mjs list
 *   POSTIZ_API_KEY=... node scripts/postiz_publish.mjs publish --file out.mp4 --integration <id> --text "Caption" [--date ISO8601]
 */
import fs from 'node:fs';
import path from 'node:path';

const BASE = (process.env.POSTIZ_BASE_URL || 'https://api.postiz.com/public/v1').replace(/\/$/, '');
const KEY = process.env.POSTIZ_API_KEY;

function arg(name, fallback = null) {
  const i = process.argv.indexOf('--' + name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

if (!KEY) {
  console.error('Error: set POSTIZ_API_KEY environment variable first.');
  process.exit(1);
}

const cmd = process.argv[2] || 'list';

async function api(endpoint, options = {}) {
  const res = await fetch(`${BASE}${endpoint}`, {
    ...options,
    headers: { Authorization: KEY, ...(options.headers || {}) },
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Postiz ${res.status}: ${text}`);
  return text ? JSON.parse(text) : {};
}

if (cmd === 'list') {
  const integrations = await api('/integrations');
  console.log(JSON.stringify(integrations, null, 2));
} else if (cmd === 'publish') {
  const file = arg('file');
  const integration = arg('integration');
  const text = arg('text', '');
  const date = arg('date', new Date(Date.now() + 5 * 60_000).toISOString());
  const type = arg('type', 'schedule'); // 'schedule' | 'now' | 'draft'
  if (!file || !integration) {
    console.error('Usage: publish --file <video.mp4> --integration <id> --text "caption" [--date ISO] [--type schedule|now|draft]');
    process.exit(1);
  }
  const bytes = fs.readFileSync(file);
  const form = new FormData();
  form.append('file', new Blob([bytes], { type: 'video/mp4' }), path.basename(file));
  const uploaded = await api('/upload', { method: 'POST', body: form });
  const media = { id: uploaded.id, path: uploaded.path || uploaded.url };
  const payload = {
    type,
    date,
    shortLink: false,
    tags: [],
    posts: [
      {
        integration: { id: integration },
        value: [{ content: text, image: [media] }],
        settings: {},
      },
    ],
  };
  const created = await api('/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  console.log(JSON.stringify({ uploaded, created }, null, 2));
} else {
  console.error('Unknown command. Use "list" or "publish".');
  process.exit(1);
}
