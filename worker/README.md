# prarthan://ai — the chat worker

The Cloudflare Worker behind the AI chat page. It proxies chat messages to Gemini
with a rich, always-current system prompt built from real sources:

| File | What it is | How it changes |
|---|---|---|
| `worker.js` | Worker source (root of repo) | hand-edited code |
| `worker/knowledge/static.md` | Hand-written facts: bio, resume, links, Surf Time, stack | edit directly |
| `worker/knowledge.md` | Generated: static.md + site data (projects, bucket list, thoughts) | `bun run ai:knowledge` |
| `worker/tweets.json` | Older tweets imported from an X archive (history layer) | `bun run ai:tweets <archive.zip>` |
| `worker/worker.deploy.js` | Generated single-file worker, everything inlined | `bun run ai:knowledge` |

`scripts/build-knowledge.mjs` reads the actual site source (`projects-data.ts`,
the projects page, bucket list, thoughts) so the persona can't drift out of sync
with the site.

## Live tweets (fresh, ~$0.50/month)

The worker pulls Prarthan's latest tweets and replies + live X profile from
[SocialData.tools](https://socialdata.tools) and caches them in KV. SocialData
bills $0.0002 per tweet returned (about 20 per run) plus $0.0002 for the profile,
so each run costs ~$0.004: every 6 hours is roughly $0.50/month.

**Setup:** the `prarthan-tweets` KV namespace, the `TWEETS_KV` binding and the
`17 */6 * * *` cron (every 6 hours; keep it sparse, SocialData bills per tweet)
live in `wrangler.jsonc`. The SocialData key is the `TWEETS_API_KEY` secret
(`npx wrangler secret put TWEETS_API_KEY` to change it).

The first chat bootstraps the cache even before the first cron fires; the
bundled archive snapshot is the fallback whenever KV is empty. Optional
variables: `TWITTER_USER_ID`, `TWITTER_SCREEN_NAME`.

## Adding / changing site content

1. Edit the site (or `worker/knowledge/static.md` for bot-only facts).
2. `bun run ai:knowledge` — regenerates `knowledge.md` + `worker.deploy.js`.
3. `npm run worker:deploy`.

## Optional: import your X archive (deep history)

The live sync only covers the latest tweets; the archive import backfills
everything older, so the bot knows your full history.

1. On X: Settings → Your account → **Download an archive of your data** (~24h).
2. `bun run ai:tweets /path/to/twitter-archive.zip`
   - flags: `--limit 100` (default), `--include-retweets` (excluded by default)
3. `npm run worker:deploy`.

## Deploying

```
npx wrangler login        # once per machine
npm run worker:deploy     # rebuilds knowledge.md, then wrangler deploy
```

`wrangler.jsonc` is the source of truth for bindings, vars and crons: anything
added only in the dashboard is replaced on the next deploy (`keep_vars` keeps
plain-text vars). Secrets are set with `npx wrangler secret put <NAME>` and
survive deploys: `GEMINI_API_KEY`, `TWEETS_API_KEY`.

`worker/worker.deploy.js` (everything inlined) still works as a fallback:
paste it into Workers & Pages → don-portfolio → Edit code.

## Model

Defaults to `gemini-3.5-flash-lite` — the cheapest current-gen flash (free-tier
eligible; cheapest paid flash otherwise). `gemini-2.0-flash` is shut down and
the 2.5 family is no longer available to new API users. If the default model
404s for your account, the worker automatically tries `gemini-3.6-flash`,
`gemini-3.5-flash`, then `gemini-3.7-flash`. Set the `GEMINI_MODEL` variable to
force a single model.

## Rate limiting

Best-effort in-memory limit (20 req/min per IP, per isolate). The durable
KV token-bucket upgrade is documented in `docs/rate-limit.md`.
