# Historical Bellevue Firewood Depot source

**Archived authoring mirror.** The canonical site source is now [site-bellwood-web](https://github.com/aaronse/site-bellwood-web). This branch is retained solely for earlier history; its files and contact details may be stale. Make future site, spec, pricing and research changes in the tenant repository. Generated deployment output is independent.

---

# Bellevue Firewood Depot

A low-bandwidth, accessible, static small-business site for Bellevue ZIP 98008.
Build: `node build.mjs` (no third-party dependencies). Output: `dist/`.
Preview: `python -m http.server 8000 --directory dist`.

## Updating pricing
Edit `pricing.json` and run the build. Set globalMultiplier to 0.90 or 0.85 for a 10% or 15% change to all wood prices; rounding occurs last. Keep delivery fees separate. The same model emits the static table and the estimator data. See `research/pricing.md` for source quality and assumptions.

## Launch checklist
- Replace explicitly marked 425-000-0000 placeholder and enable real contact once approved.
- Confirm moisture samples, actual availability, inventory photos, rounds dimensions and payment/photo coordination. Do not publish home address; provide it privately after confirming pickup.
- Delivery is conditional on safe roads and rated payload. Do not promise availability, response times, or online payment.
- Migrate the static build to Maker Galaxy when owner-authorized infrastructure/registration is available. No unrelated existing site or shared renderer code is modified. This is a standalone emergency launch, not a native shared-renderer bundle.

## UI and regression checks
- Fast syntax check: `node gate.mjs --fast`. Full static build and structural regression check: `node gate.mjs`.
- To run the browser-frame probe, build, copy `tools/ux-probe.html` to `dist/__qa/index.html`, open that preview route, and inspect its JSON. Remove `dist/__qa` before packaging. Optional compare mode expects a prior build in `dist/__qa/old/`.
- Before production claims, check the real phone, contrast/focus/hover states and verified contact transport. The visual probe is not a full accessibility audit.
