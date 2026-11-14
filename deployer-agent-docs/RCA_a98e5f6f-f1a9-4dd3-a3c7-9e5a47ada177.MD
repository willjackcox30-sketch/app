# RCA — Google Search Console verification failed for https://revtechautos.com (HTML meta-tag method)

## Problem statement
Owner's GSC URL-prefix ownership verification for `https://revtechautos.com` (HTML meta-tag method) failed. Tag ships in build via `public/index.html` → `<meta name="google-site-verification" content="%REACT_APP_GOOGLE_SITE_VERIFICATION%" />`, token saved in frontend env, verified present in preview. Owner deployed immediately before clicking Verify.

## Environment
- Deployment `revtech-booking`, active run `a98e5f6f-f1a9-4dd3-a3c7-9e5a47ada177` (redeploy, success, completed 2026-11-14 04:51:29Z).
- Template `fastapi_react_mongo_shadcn_base_image`, **frontend_type = cloudflare** (static build in R2, served by a CF worker), crawler_enabled = true.
- Domains `revtechautos.com` and `www.revtechautos.com` both verified at the platform/Cloudflare level.

## What I checked (all against the LIVE production site)

### (1) Does the live homepage serve the tag, and does it match the production secret?
- `GET https://revtechautos.com/` → **200**, meta tag **present**, token = `DaXXm9OA1hPokPK5_a5FQ3WeVO7LqiR8s6Kdd6YySJ0` (43 chars).
- `list_secrets` with `equals` on the production `REACT_APP_GOOGLE_SITE_VERIFICATION`: **`matches_expected: false`** — the value stored in the Secrets tab does NOT equal the token actually baked into and served by the live site.
- In the sandbox, the pulled-source `frontend/.env` token == the live-served token (both 43 chars, equal). So the live HTML was baked from `frontend/.env` at build time, and is internally consistent.

### Why the Secrets-tab value ≠ live token (the mechanism)
For this Cloudflare/CRA frontend, the `%REACT_APP_GOOGLE_SITE_VERIFICATION%` placeholder is substituted at **build_image** time from `frontend/.env` in the pulled source (confirmed in `Dockerfile.cloudbuild` stage 1a `yarn build`, and `build-frontend-artifacts.sh`). The `write_secrets` step runs *after* build and only feeds the backend pod's runtime env — it does **not** reach the static frontend HTML. Therefore the token on the live page comes solely from `frontend/.env` in source; the Secrets-tab value has no effect on the served meta tag.

### (2) www vs non-www redirect
- `www.revtechautos.com/` → 301/redirect → final `https://revtechautos.com/` (apex), tag present, same token.
- The apex (the exact URL-prefix property being verified) serves the tag **directly at 200, no redirect**. Redirect is not a factor.

### (3) Stale CDN/edge cache
- Response headers on apex: `cache-control: no-cache, no-store, must-revalidate`, no `cf-cache-status`, no `age`. HTML is served **fresh** every request. No stale edge cache. RULED OUT.

### (4) Crawler / prerender render
- `Google-Site-Verification/1.0` UA → 200, tag present, matches live token.
- `Googlebot/2.1` UA → 200, full prerender (len ~75 KB vs ~3 KB raw), tag present, matches live token.
- The crawler/prerender path serves the correct tag. RULED OUT.

## Root cause
The live site is, right now, correctly and consistently serving the `google-site-verification` meta tag (token ending `...SJ0`) on **every** path — apex, www→apex, default host, raw HTML, the `Google-Site-Verification` UA, and the Googlebot prerender — served fresh with `no-store`. Caching, redirect, and prerender are all ruled out.

The single real discrepancy is that the **production Secrets-tab value of `REACT_APP_GOOGLE_SITE_VERIFICATION` does not match the token baked into / served by the live site** (`matches_expected: false`). Because the frontend token is baked at build time from `frontend/.env` — not from the Secrets store — editing it in the Secrets tab does NOT change the served meta tag.

So the verification failure resolves to one of two cases, decided by which token Google actually issued for this property:

- **Case A — Google's token IS the live one (`...SJ0`):** the page already serves the correct tag correctly; the earlier Verify failed as a **deploy-timing race** — the owner clicked Verify in the short window before the new R2 artifacts/worker were serving the updated HTML. Simply re-clicking Verify now will pass.
- **Case B — Google's token is a DIFFERENT/newer one (likely the value the owner put in the Secrets tab):** that value will never appear in the HTML. The token must be set in **`frontend/.env` in the source** and the app redeployed; the Secrets tab alone cannot fix it.

## Fix
1. Owner: in Google Search Console, read the exact token GSC shows for the `https://revtechautos.com` property and compare it to the token the live site serves: `DaXXm9OA1hPokPK5_a5FQ3WeVO7LqiR8s6Kdd6YySJ0`.
   - If they MATCH → click **Verify** again now (tag is live, fresh, on all paths; prior failure was the deploy-timing race).
   - If they DIFFER → the required token was only placed in the Secrets tab, which does not reach the static HTML.
2. Code (E1), only if the tokens differ: set `REACT_APP_GOOGLE_SITE_VERIFICATION` in **`frontend/.env`** to the exact token from GSC, then redeploy. (Note the platform carries custom secrets forward, but for a CRA/Cloudflare static frontend the authoritative source for this value is `frontend/.env`, baked at build time.)

## Verified vs inferred
- Verified by tool evidence: tag present & identical token on apex/www/default/crawler/prerender; no-store headers (no stale cache); build bakes from `frontend/.env`; pulled `.env` == live token; production secret `matches_expected: false`.
- Inferred (needs owner confirmation): which of the two tokens Google actually expects — I cannot see the token displayed in the owner's GSC.
