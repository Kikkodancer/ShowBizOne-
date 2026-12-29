# Analytics deployment checklist (not yet released)

Existing GA4 measurement ID: G-3F8YZLKCKS, confirm ownership in Google Analytics before publishing. The previous homepage tag fired without a consent gate; this draft replaces it with a site-wide opt-in gate. Cloudflare token remains blank pending authorized access. No paid services.

Before production:
- Confirm GA4 data stream hostname and account, disable ads personalization, Google Signals, and Enhanced Measurement automatic outbound clicks/downloads (avoid duplicate events and raw contact URLs); confirm data retention, data processing terms and sharing settings.
- Verify Cloudflare Web Analytics site token, disable automatic beacon injection if needed to honor opt-in, set CF_TOKEN to the verified token, then add Cloudflare details to the privacy notice.
- Review privacy notice with controller: identity/contact details, actual retention, vendor processing terms and international transfers; check PayPal SDK, Google Fonts and all other third-party requests for necessity/consent. No legal compliance guarantee.
- Test no Google Analytics or Cloudflare beacon requests before consent or on reject; test opt-in, cross-page/language persistence, revoke and refresh; verify no nonessential analytics request after revoke.
- Test real navigation and clicks in GA4 Realtime/DebugView: page_view, hospitality_view, hospitality_open_click, whatsapp_click, email_click, phone_click, cv_download_click, brochure_download_click. These are clicks, not confirmed contact messages/documents received. Mark relevant events as key events only after verification.
- Verify each CV link, including four language/profile variants, and brochure. Verify site navigation, existing galleries and payment integration visually on desktop/mobile.
- Sample campaign link: https://www.showbizone.it/hospitality/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=hospitality_wellness
- Use utm_source=instagram or linkedin, utm_medium=paid_social for paid campaigns and organic_social for organic, utm_campaign=hospitality_wellness. Never embed personal data in campaign tags.
- Confirm successful deployment and dashboard reception, then begin daily reporting. Treat unavailable measurements as unavailable, not zero.
