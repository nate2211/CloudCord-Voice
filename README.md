# CloudCord Voice — Cloudflare deployment and AdSense preparation

This archive retains the existing React website, images, contact form, voice signaling Worker and Durable Object migration. It excludes local Git history, IDE state, Wrangler runtime state, and incomplete dependency installs. Copy these files into your existing Git working tree if you want to preserve its history and remote.

## Deploy (Node 22 recommended)

```powershell
npm ci
npm run test:routing
npm run build
npx wrangler deploy
```

The production build goes into `build/` and automatically runs a verifier for hashed assets, AdSense and public files. The supplied `wrangler.toml` targets the existing `cloudcordvoice` Worker; verify this is your intended production Worker before deployment. Existing Cloudflare dashboard custom domains and Durable Object binding/migration are intended to remain in place. Use `npx wrangler login` if needed. Verify both apex and www hostnames point to the intended deployment. Avoid putting credentials in the archive or source repository.

## What changed

- Explicit document route allowlist; missing JS/CSS/image paths return real 404 responses, not index.html. HTML documents are returned with `Cache-Control: no-store` to avoid referencing older hashed bundles. Asset caching is otherwise retained. Cloudflare Worker-first routing runs for all requests; review Worker request usage for high-traffic sites.
- Removed unconditional homepage image preload/prefetch. Added canonical metadata for direct document requests, fixed sitemap filename and added a text-format sitemap.
- Retained publisher `ca-pub-7468131499712645` and corresponding `ads.txt`. The advertising script is present in the homepage and selected content pages, removed on contact and voice pages by the Worker. New guides use standalone HTML, which is available without JavaScript. Privacy and terms pages are ad-free. The main navigation uses full document requests to avoid carrying ad scripts into voice sessions.
- Existing WebSocket signaling routes and Durable Object implementation preserved. No changes to the voice transport or contact service credentials.

## Cloudflare and AdSense dashboard steps

1. Remove or detach any separate CloudCord Ad Manager injection route for this domain, if previously created; the source already has an AdSense loader. Avoid duplicate scripts or a second Worker replacing `/ads.txt`.
2. Purge cached HTML for the affected hostnames, especially `/`, if a cache rule overrides origin headers; disable cache-everything rules for documents. Do not cache `/api/*` or voice room responses. Check that www and apex serve the same deployment. If necessary, use a Cloudflare redirect from www to apex preserving path/query, after verifying both hostnames are configured.
3. In AdSense, add or verify `cloud-cord.com`, request review and configure Auto ads. Exclude `/voice-call`, `/contact`, `/privacy`, `/terms`, `/guides` (the guide index), and any non-content or utility URLs from Auto ads. Confirm the page exclusion for `/guides` is exact rather than a prefix if you want article pages eligible. Avoid ads near call controls or form buttons.
4. Set up Google's certified consent message under AdSense → Privacy & messaging for applicable EEA/UK/Swiss visitors, plus applicable US state privacy messages. Review actual data collection, retention and contact details in the supplied draft privacy/terms pages before publishing; the archive cannot configure or certify the account-side consent platform.
5. Check that `https://cloud-cord.com/ads.txt` returns 200 with `text/plain` and the publisher line. Check that the homepage has one AdSense script. Verify browser developer tools Network response for actual JS bundle: 200, JavaScript content type, not HTML. Request `/static/js/nonexistent.js` and expect 404. Verify `/api/voice/health` returns JSON and conduct a two-browser room call. Verify all guide and policy links. Test in a clean browser profile without an ad blocker for diagnosis; respect visitor blocking choices.

`ERR_BLOCKED_BY_CLIENT` on adsbygoogle.js usually indicates an ad/privacy blocker, not a broken deployment. `contentscript.js` listener and ObjectMultiplex warnings commonly originate from browser extensions; check in a clean profile. Do not modify the website to bypass such blockers. The missing-bundle syntax error is addressed in routing; stale cached HTML or an overriding external Worker can still cause issues until corrected.

## Verification status

Six dependency-free Node routing tests passed against a mocked assets binding. The React dependency install could not complete in the preparation environment because the npm registry DNS lookup failed (EAI_AGAIN). A complete production build and live Cloudflare/AdSense tests have not been performed. Run the above commands locally and confirm dashboard settings before production use. Google approval and ad availability are not guaranteed.

## Cloud-Cord website network

The **Websites** navigation item opens `/websites`. It includes the website directory, search and category filters, Amazon affiliate equipment links, and the Unusual Suspects Clothing creator/Depop feature. The directory data lives in `src/website-directory.mjs`, shared by the React page and Cloudflare's server-delivered HTML fallback. Update that catalog to add a website or change a link. The standalone clothing intake site's exact address has not been confirmed; its card currently links to the creator's Depop page rather than a guessed domain. Configured project URLs should be checked against your active deployments before publishing.

Amazon category links use the existing `thelab030-20` associate tag. Previously supplied Amazon short URLs are preserved without guessing their product names. Affiliate disclosures and sponsored link attributes are included. Confirm all destinations, product labels, and your Associates account's approved website list before deployment.

```bash
npm ci
npm run test:routing
CI=true npm test -- --watchAll=false
npm run build
npx wrangler deploy
```

The worker routing tests passed in the patch environment. The full React build and component tests require installing the existing npm dependencies (the package registry was unavailable in the patch environment).
