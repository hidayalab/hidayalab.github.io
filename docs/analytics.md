# Analytics (Google Tag Manager)

Container: `GTM-WTHVWXLV`. The standard snippet is in `index.html` (head script plus body noscript iframe). Helpers live in `src/lib/track.js`. No personal data is ever sent: no phone numbers, emails, names or free text.

## How events are produced

- `track(event, params)` pushes to `window.dataLayer` (no-op if it is missing).
- One delegated click listener (started in `App.jsx`) reads `data-track="event_name"` and `data-track-*` attributes (`data-track-cta-id` becomes `cta_id`). Every `data-track` event also gets `location` and `page`.
- The same listener infers `contact_click`, `demo_request` and `outbound_click` from the link `href`, so no attribute is needed on those links. `location` is `nav` (inside `<header>`), `footer`, or the section: `hero`, `pricing`, `contact`, or the section id.
- `/erp` only: `startErpPageTracking()` (called from `HidayaERP.jsx`) fires `section_view`, `pricing_section_view` and `scroll_depth`, each once per page view.
- The first page load is counted by GTM's own Page View. `virtual_page_view` fires only for later route changes.

## Events

| Event | Params | Fires when |
|---|---|---|
| `virtual_page_view` | `page_path`, `page_title`, `language` | Route (pathname) changes after first load |
| `pricing_section_view` | `language` | `#pricing` reaches the upper 60% of the viewport, once per /erp view |
| `section_view` | `section_id` (familiar, features, unit-conversion, transaction-detail, roles, storefront, discoverable, regulars, couriers, how-it-works, pricing, contact) | Section top enters the upper 60% of the viewport (observer threshold 0, bottom margin -40%), once each per /erp view |
| `faq_open` | `question_id` (`faq_1`, `faq_2`, ...), `location`, `page` | A pricing FAQ is opened (closing does not fire) |
| `scroll_depth` | `percent` (25, 50, 75, 100) | /erp scrolled that far, once each |
| `pricing_click` | `plan` (`erp_only`, `erp_storefront`), `cta`, `language` | The per-plan "Start trial" button only (`cta=start_free_month`). Untagged clicks are not tracked and no page text is ever sent |
| `cta_click` | `cta_id`, `location`, `page` | Tagged CTAs: `nav_cta`, `hero_whatsapp`, `hero_see_pricing`, `hero_explore_products`, `hero_erp_for_sellers`, `contact_whatsapp`, `contact_start_conversation`, `hiring_see_job` (/erp strip), `nav_apply`, `careers_hero_apply`, `careers_apply`, `careers_email_address`, `careers_copy_email`, `careers_explore_erp` (/erp/careers) |
| `contact_click` | `channel` (whatsapp, email, phone, facebook), `location` | Click on a wa.me, mailto:, tel: or facebook.com link |
| `demo_request` | `channel` (whatsapp, email), `source` (section) | WhatsApp or email click while on /erp. Not fired on /erp/careers, where emails are job applications. This is the lead-intent event |
| `product_card_click` | `slug` (erp, amana_fund, hifzqalb, school_management), `link_type` (internal, external) | Home Products card link |
| `outbound_click` | `link_domain`, `location` | Link to another domain (not WhatsApp/email/phone/Facebook, which are `contact_click`) |
| `language_switch` | `from`, `to` | Language toggle |
| `theme_toggle` | `to` (light, dark) | Theme toggle |

On /erp the nav CTA ("Start 1-month trial") links to `#pricing`, so `nav_cta` no longer fires `contact_click` / `demo_request`; the /erp contact section has WhatsApp only (the email button and `contact_email` were removed). `discoverable` is the "Found on Google and AI search" tick inside `#storefront`. Ids keep the old "storefront" name for analytics continuity; the visible section/plan is "Your website" / "ERP + Website". `unit-conversion`, `transaction-detail` and `roles` are now feature tiles inside `#features` (not sections), so their `section_view` fires when the tile reaches the viewport; `location` for clicks inside them is `features`. `how-it-works` is the 3-step section.

One click can fire several events by design, for example the per-plan WhatsApp button fires `pricing_click`, `contact_click` and `demo_request`. In GA4 use the funnel events below and avoid summing them.

The free-setup banner in `#pricing` fires `cta_click` with `cta_id=pricing_offer_whatsapp`, plus `contact_click` and `demo_request`.

## Suggested GTM setup

1. Variables: Data Layer Variables for `page_path`, `page_title`, `language`, `section_id`, `percent`, `plan`, `question_id`, `cta`, `cta_id`, `location`, `channel`, `source`, `slug`, `link_type`, `link_domain`, `from`, `to`.
2. Triggers: one Custom Event trigger per event name above (exact match). For `virtual_page_view` use a Custom Event trigger as well.
3. Tags:
   - GA4 Configuration/Google tag on All Pages (Initialization). Set "send a page view event when this configuration loads" ON for the initial load.
   - GA4 Event tag for `virtual_page_view`: event name `page_view`, parameters `page_location` and `page_title` from the variables (this covers SPA navigation; do not also enable history-change page views).
   - One GA4 Event tag per other event, same event name, with its parameters mapped from the variables.
4. GA4: register `plan`, `question_id`, `cta_id`, `location`, `channel`, `section_id`, `slug` as custom dimensions if you want to report on them.
5. Mark as GA4 key events: `demo_request` (primary lead), `contact_click`, and optionally `pricing_click` with `cta=start_free_month`.
6. Test every tag with GTM Preview before publishing.

## Funnel

Home view -> `product_card_click` (`slug=erp`) or direct /erp view -> `nav_cta` (optional, now only scrolls to pricing) -> `pricing_section_view` -> `pricing_click` -> `contact_click` / `demo_request`.

Build it as a GA4 Funnel exploration with those steps.

## Not implemented

- Consent: some audiences may require a cookie/consent banner before loading GTM (consent mode). Not implemented here.
- The privacy copy (EN + BN, in `src/contexts/LanguageContext.jsx` and `public/llms.txt`) already discloses Google Tag Manager / Google Analytics, cookies, that no personal data is sent, and that there are no ads.
- If the GTM container ever adds ad/remarketing tags, Google Signals or ads features, the privacy copy must be updated again, and a consent banner may be needed.

## Notes for GA4 setup in the container

- We push our own `virtual_page_view` event on every route change. If a GA4 tag is added in the container, trigger page views with EITHER that custom event OR GA4 Enhanced measurement's history-change page views, not both, or page views are double counted.
- One click can fire several events. Pick one event per funnel step when marking GA4 key events.
