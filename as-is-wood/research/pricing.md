# Bellevue / Eastside firewood pricing evidence
Accessed 2026-12-21. These are advertised asking prices, not transactions or assurance of availability. Use softwood comparisons for this inventory; do not market hardwood.

| Seller | Type | Quarter | Half | Full | Delivery |
|---|---|---:|---:|---:|---|
| [Eastside Firewood](https://eastsidefirewood.com/) | Mixed conifer | $210 | $260 | $460 | included in King County |
| [Evergreen Firewood](https://evergreenfirewood.com/bellevue/) | Douglas fir | — | $315 | $525 | advertised delivered |
| [Woodinville OfferUp seller](https://offerup.com/item/detail/c64da8b2-4030-3d4e-b84b-b13933112ed6) | Seasoned, species unspecified | $130 | $250 | — | advertised within 10 miles |
| [Trustworthy Firewood](https://trustworthyfirewood.com/pricing) | mixed maple, alder, fir, tamarack | — | $345 + $65 | $495 + $65 | $65; not included in wood benchmark due to species mix |
| [Aadams Tree Service](https://aadamstreeservice.com/services/firewood-for-sale/) | dry softwood vs green/semi-green | — | — | — | pickup per loose load $160 dry / $120 green/semi-green; delivery $40 more |
| [Sibi Firewood](https://www.sibifirewood.com/king-county) | multiple grades/species | — | — | — | $100–175, up to 3 cords (distance dependent) |

## Model
Weighted advertised delivered anchors: quarter = 65% Eastside + 35% private; half = 50% Eastside + 35% Evergreen + 15% private; full = 60% Eastside + 40% Evergreen. Higher weight for clearly specified conifers and local professional comparable sources; private listing is a weaker anchor because species/actual stock are unknown. No statistical precision is claimed.
Third = linear interpolation one-third of the way from the quarter to the half price. Eighth = 57% of quarter pickup price (small-order handling assumption). Deduct $50 for quarter/third and $65 for half/full to estimate comparable self-load pickup, informed by $40–$65 fee observations; this is an estimate, not observed pickup price.
Dry softwood = 1.00, partial = 0.75 (Aadams' green/semi-green vs dry softwood ratio is 120/160), green = 0.55 (additional seller-policy discount, not independently measured). Apply global multiplier to all wood prices and round to nearest $5 last. Delivery fees are separate, per trip: $50/$75/$100 by distance; availability and load limits govern.
Suggested match is 1.00. Honor-system prices are voluntary; rounds have no fixed volume price until measured. Recheck sources before changing prices. No outage surge premium.

## Site design evidence
Applied tree-web/research/arborist-web-study/analysis/thematic-findings.md and comparisons/cta-and-trust-comparison.md: geography plus specific product in hero; prominent pricing and emergency path; concise mobile CTAs; no invented trust badges/reviews, response times, or credentials; concrete FAQs with local source links. sites-docs/STORY-DECISIONS.md and sites-web/apps/renderer/README.md describe the shared bundle renderer and approval pipeline; standalone static output is a temporary fallback because the documented publisher runs locally and needs owner-scoped credentials/registration. Keep this client-specific source separate from shared code.

## Safety / measurement sources
- [WSDA firewood](https://agr.wa.gov/services/inspections-and-investigations/inspections/weights-and-measures/firewood)
- [EPA Burn Wise](https://www.epa.gov/burnwise/best-wood-burning-practices), [moisture testing](https://www.epa.gov/sites/default/files/2020-11/documents/moisturemeter_flyer_02112020_v1_d35_print_opt.pdf)
- [Puget Sound Clean Air Agency](https://www.pscleanair.gov/325/Cleaner-Burning-Practices), [burn bans](https://www.pscleanair.gov/168/Air-Quality-Burn-Ban-Status)
- [Bellevue Fire FAQ](https://bellevuewa.gov/city-government/departments/fire/faqs)
- [Utah State Extension wood heating](https://extension.usu.edu/forestry/resources/forest-products/wood-heating)
- [Cornell firewood storage](https://washington.cce.cornell.edu/energy/heating-with-wood/storing-and-drying-firewood)
