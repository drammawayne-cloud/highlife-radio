# Publisher monetization repairs — 2026-11-14

This Worker supplies valid publisher authorization files, public sitemaps, public-page ownership/indexing metadata, and a substantive radio listening guide. It also narrows the radio footer/mobile navigation to implemented destinations.

It runs in front of the current production websites because the deployed radio-player assets are newer than this repository's static homepage. It fetches and preserves the current origin response, with bounded transformations. Do not redeploy the old static radio snapshot over the production player to apply these changes.

No ad requests are enabled by this Worker. Website approval, consent coverage, app-store linking, app verification, native ad SDK integration and testing remain separate steps. The app-ads.txt line authorizes the same Google publisher already used for these properties. It does not itself activate app ads.

Run `node --test worker.test.mjs` from this directory. Deploy through `wrangler deploy --config wrangler.jsonc` using the existing authorized Cloudflare account. The configured routes are the deployment scope. All admin, API, non-GET and preview responses pass through; only listed public pages receive metadata changes.

The artist biography changes live in the separate waynekastro-site, dracodon17 and goldenrama440-site repositories. They embed the already-public published biography as a fallback and refresh it after successful dynamic loading.

Rollback: remove this Worker's routes to return to the previous origin behavior, or deploy a previous Worker version. Preserve the current radio stream/player origin deployment. Google approval status must be checked in AdSense/AdMob, not inferred from deployment success.
