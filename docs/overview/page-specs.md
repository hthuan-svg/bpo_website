# Page specs (source of truth for the current design)

Content keys are in `content/{vi,en,ja}.json`; image slots in `content/images.json` (`docs/images/image-slots.md`). Global rules are in `AGENTS.md`; colours in `design-system.md`.

## Global
- **Header** (white, sticky, full viewport width): left = `company_logo` + divider + bold "BPO" badge + small "BUSINESS PROCESS OUTSOURCING" (`ui.brand.*`, hidden <700px except "BPO"). Right = main-menu **tabs** immediately left of a compact language control showing a globe, the selected language name, and its country flag; tab labels use bold, high-contrast text; clicking the language control opens choices for Tiếng Việt, English, and 日本語 with a right-aligned flag for Vietnam, the USA, and Japan. The full navigation switches to a viewport-height, scrollable hamburger panel below ~1800px so several translated labels remain visible; the language control always stays visible. Services tab has a dropdown (Creation, Collection, Data Engineering). The selected tab has a rounded green fill with `aria-current="page"`. **No skip link.**
- **Footer** (black): column 1 logo (`company_logo_on_dark`) + company name and division label, with "(Business Process Outsourcing)" on a new line; column 2 **contact address** (`ui.footer.address_title`): head-office and branch addresses from `site.config.json → contact.address[lang]` (and `about.offices` names if address is empty), email (`mailto:`), phone (`tel:`) — each hidden when empty; quick links are grouped into two columns: main pages on the left, Why BRYCEN BPO and all service pages on the right, with link labels kept on one line; social icons (hidden when empty) + "Brycen Japan website" link; bottom line copyright.
- **Contact CTA sections** (Home, About, Services overview and all service pages, Subaru, Why BRYCEN BPO, Achievements, Vision, News, Recruitment): show the configured email (`mailto:`) and phone (`tel:`) immediately before the Contact button; hide each detail independently when its config value is empty. Display the details on a dark panel with bold white labels and bright green links. Labels use `ui.footer.email` and `ui.footer.phone`. Contact buttons show decorative phone and envelope icons.
- **Back-to-top** button (global, `backtotop.js`, `site.config.json → backToTop`). **Lightbox** for any `[data-lightbox]` image (Esc closes, keyboard accessible). **Placeholder** styling for slots with `placeholder:true`. **Breadcrumb** on sub-pages. **Marquee** component (below).
- **Marquee strip** (reusable): horizontal, auto-scrolling image strip; items duplicated for a seamless loop; pause on hover/focus; click opens the lightbox; speed = `site.config.json → marquee.<area>.secondsPerLoop`; under `prefers-reduced-motion` it is a static horizontally scrollable row with scroll-snap. Images keep 16:9 frames; placeholders keep the dashed frame.

## Home (`index.html`)
Order: Hero → Stats → Services (+ showcase marquee) → Commitments + Certifications → Partners → Latest news → CTA. Alternate dark/light sections.
1. **Hero (split)**: black. **Left ~55%**: dark panel (`--black-900`→`--charcoal-800` gradient) with the stylised lettering pattern; large "BPO" in green, "BUSINESS PROCESS OUTSOURCING" large letter-spaced white, "BRYCEN VIETNAM" + `company_logo_mark_on_dark`, then `home.hero.title/subtitle` and the two buttons. **Right ~45%**: image slot `home_hero_image` (the AI-hand picture has a white background, so it lives in a rounded light frame; it is NOT used as a background behind text). Stacked on mobile (text first).
2. **Stats**: 4 cards from `home.stats[]` — image (`stats[i].image`, 8:5) on top, count-up number, label; footnote `home.stats_note`.
3. **Services** ("Our services"): show the same three service cards as `services.html`, using the shared service titles, leads, images, links, and statuses (Creation = Open, Collection = Open, Data Engineering = Coming soon). Below the cards the **showcase marquee** from registered `home_showcase_*` image slots.
4. **Commitments** (`home.commitments`) then **Certifications** (top-level `certifications.items[]`, title `home.certifications_title`): 2 portrait certificate cards (larger 16rem image frame + code + name): **ISO 9001:2015** and **ISO/IEC 27001:2013** (text editable in content; see open questions about the 27001 edition).
5. **Partners**: title/lead from `home.partners`; ONLY the SUBARU logo (slot `subaru_logo`, on a white pill), linking to `subaru.html`, with caption `ui.partner_main`. No other customer logos or names anywhere on Home. Remove old "customers" code/CSS.
6. Latest news (3 newest from `news.json`); final CTA (`home.cta`).

## Subaru (`subaru.html`)
Breadcrumb Home › Partners › SUBARU. Sections: (1) Hero: `subaru_hero` with dark overlay, eyebrow `subaru.hero.eyebrow`, title, subtitle, logo. (2) **Subaru introduction** (`subaru.intro`): two blocks **History** and **Global position**, each image-left/text-right with its slot (`subaru_intro_history`, `subaru_intro_global`); show `global.source` in small text. (3) **Core technology** (`subaru.tech`): four technology cards for SGP, BOXER Engine, Symmetrical AWD, and EyeSight. EyeSight receives the featured wide treatment, green partnership badge, translated collaboration sentence, and a visible framed image placeholder using `partnership_image`. Subaru is a header tab. CTA → contact. SUBARU is the only named partner on the site.

## About (`about.html`)
1. Intro (`about.intro`).
2. **History timeline**: `about.history.lead` + timeline in **three horizontal rows**: row 1 = **years** evenly spaced across the width (above the pictures), row 2 = **icons** (`icon` slot, in light circles), row 3 = **text** (same position as before). Horizontal scroll with connecting line on desktop; vertical list on mobile. 2025 has no office-opening text.
3. **Offices** (`about.offices.items[]`, 2 cards): **Head office** `Floors 2–6, 25 Nguyễn Văn Cừ, Thuận Hóa, Huế, Vietnam` and **Branch** `28 Lý Thường Kiệt, Thuận Hóa, Huế, Vietnam`. "View map" opens `https://www.google.com/maps/search/?api=1&query=<encodeURIComponent(map_query)>` in a new tab. (Phạm Văn Đồng office removed.)
4. **Multinational collaboration** (`about.global`): dark-green heading, lead in normal section flow, and 3 country cards (Vietnam, Cambodia, Myanmar) in one row on wide screens, each with its image slot. No banner image.
5. End with the shared Contact CTA (`home.cta`).

## Services overview (`services.html`)
Lead + overview note, three cards (images `services_overview_3d/2d`; Data Engineering has "Coming soon"), breadcrumb and service switch (Creation | Collection | Data Engineering). End with the shared Contact CTA (`home.cta`).

## Services › AI Training Data Creation (`services-annotation.html`)
Breadcrumb Home › Services › Creation + service switch (Creation | Collection | Data Engineering). Hero (title, lead, 3 highlights).
**Left vertical side-nav** (desktop ≥1024px): sticky, follows the screen while scrolling, scroll-spy highlight, title `ui.on_this_page`; entries in the order of `services.annotation.order` = **Use cases → Data types** (labels `services.annotation.tabs.*`). On mobile it becomes a sticky horizontal chip bar.
Sections in that same order:
1. `#usecases` "What is labeled data used for?" (`usecases`, 4 cards) — placed **before** the work areas.
2. `#modalities` two bands: **3D (LiDAR)** = SEGMENT, BOUNDING BOX; **2D (Image)** = SEGMENT, BOUNDING BOX, KEYPOINT, SATELLITE. Each type is a full-width row: **image(s) left, text right** (`site.config.json → layout.annotationRows`: `image-left` default or `zigzag`); lightbox on images. **Under each row a marquee strip** of 4 images from `services.annotation.strips[type.id]` (label `ui.gallery`) — placeholders for the owner to fill in.
3. End with the shared Contact CTA (`home.cta`) spanning the full page width, with space above it after the main content.

## Services › AI Training Data Collection (`services-collection.html`)
Intentionally empty "coming soon" page: status chip, lead, message, 3 placeholder gallery frames (`services.collection.gallery`), and the shared Contact CTA (`home.cta`). Do not add technical content.

## Services › Data Engineering (`services-data-engineering.html`)
Intentionally empty "coming soon" page matching the Collection page: status chip, lead, message, 3 placeholder gallery frames (`services.data_engineering.gallery`), and the shared Contact CTA (`home.cta`). Do not add technical content.

## Why BRYCEN BPO (`why_bpo.html`) — vertical sections, no in-page tabs: Our Organization · Our principles · Our work · Our quality control · Our information security · Trained people
1. `#org` "Our Organization": four equal metric cards (550 team members, 10+ years of AI training data creation, No. 1 in Japan for five consecutive years, and 235+ completed projects with major Japanese companies) + `org.lead` + ONE large image slot `why_bpo_org_image` (owner will add a photo of working with customers conveying trust). Use the image's 16:9 ratio for the section itself so the background fills it; let the section grow if its content needs more height. **No org-chart drawing.**
2. `#principles` "Our Principles": gray section with five equal-size light cards stacked vertically from `principles.items[]`, with the existing `why_bpo_process_image` slot on the left at desktop widths. The image is an ordinary image, not a placeholder frame.
3. `#workflow` "Our work": dark section; lead, with four equal-size vertical cards from `workflow.steps[]` on the left and the `why_bpo_workflow_image` slot on the right, using the Our Principles layout.
4. `#quality` "Our quality control": gray section with `quality.lead`, `quality.flow_image` (`why_bpo_quality_flow`) on the left of four equal-size light cards from `quality.principles[]`; hide its caption when empty. Do not add a separate heading above the cards.
5. `#security` "Our information security": dark section; place `security.text` directly under the section title as its lead, followed by `security.image` (`why_bpo_security_image`) and the shared `certifications.items[]` displayed with the same card and image-frame layout as Home's Certifications section.
6. `#people` "People trained in Vietnam and Japan": lead, 3 steps timeline, 3 photos (`people.images`) in a centered, bordered gallery box the same width as each step's content card, with a 50%-opaque black backdrop, and the **Japan country image** slot `people.country_image` shown faded behind the section content at full width and its original aspect ratio.
7. End with the shared Contact CTA (`home.cta`) linking to `contact.html`.
Recruitment moved to the **Recruitment** page; remove every link to `why_bpo.html#recruit`.

## Achievements (`achievements.html`)
1. **Achievements**: huge "#1" + `awards.headline_text` ("No.1 in Japan") + ONE image slot `awards.image` + the 5-years text and source (rest unchanged). No row of four badges.
2. **Projects**: big "235" + `projects.text` + 3 illustrative image slots (`projects.images`) — **no customer logos** (SUBARU in the text links to `subaru.html`). **Customer satisfaction** block (`projects.satisfaction`: image + title + text): customers always rate highly and keep coming back. End with the shared Contact CTA.

## Vision (`vision.html`)
1. **Direction** (`vision.direction`): text + image slot `vision.direction.image`.
2. **Growth timeline** (`vision.growth`): black section with background image slot `growth_timeline_image`, white heading and three equal-size image cards arranged as pronounced rising steps, left→right; **Now** (Japan + Viet Nam) sits lowest, followed by **Next step: United States** (featured, clean map image `vision_roadmap_usa`) and **Further ahead: Europe (EU)** (image `vision_roadmap_eu`, placeholder). Step headings are dark green on light cards. Vertical timeline on mobile. End with the shared Contact CTA; no recruitment content.

## News (`news.html`)
Images use `news_*` slots (`news_default` for items without an image). Dark theme styling. End the page with the shared Contact CTA.

## Recruitment (`recruits.html`, menu tab "Recruitment")
Banner `recruits_banner`; lead; filter tabs **All · Open · Closed** (`recruits.filters`); list from `content/recruits.json` sorted by posting `date` desc (image-free posts as rows/cards: posting date `YYYY.MM.DD` in bold black, status badge, title, summary, location, type, deadline). Set `date` to the date the recruitment post is published. Status = `status` field; if `deadline` is past and `site.config.json → recruits.autoCloseByDeadline` is true it shows **Closed**. Detail `recruits.html?id=<id>`: full `body` (split paragraphs on blank lines), meta, **Apply** button (`apply_link`, else `mailto:` to `contact.email` with subject `recruits.apply_subject` + title); for closed posts show `labels.closed_note` and no apply button. Empty state `recruits.empty`. Hidden items skipped. End with the shared Contact CTA.

## Admin (`admin/index.html`)
Local-only editor for News and Recruitment. Staff select the project folder, then add, edit, hide/show, duplicate, close/reopen, and delete posts. Saved JSON is the source rendered by the public pages; when Home, News, or Recruitment is open in the same browser, Admin signals the affected page to reload after a direct save. Advanced content, image, and settings tools remain under **Nâng cao ▾**. Direct JSON saves create timestamped backups in `content/_backup_admin/`; deployment and content validation ignore that directory.

## Contact (`contact.html`) — modelled on https://dataengineering.brycen.co.jp/contact/
Banner `contact_banner`, breadcrumb, lead + `response_note`. **Two columns**: **left** = form + privacy section; **right** = company information in **one vertical column**: logo, company/department name, head-office and branch addresses, email, phone ("call us" box), map link, social icons (all from `site.config.json`, empty = hidden). On mobile the company column goes below the form.
**Form** (`contact.form`): name*, company, department, position, email*, phone, inquiry type* (dropdown `type_options`), message*, consent checkbox*. Flow: validate → **review screen** (`review_title`, Edit / Send) → send. Sending: POST (JSON/FormData) to `site.config.json → contact.form.endpoint` (form-endpoint service that emails the owner; see `docs/release/contact-form-setup.md`); if the endpoint is empty, fall back to a `mailto:` link to `contact.form.recipientEmail` or `contact.email` (button `fallback_mailto`). Honeypot field, disable button while sending, success/error messages from content, no data stored in the browser. Required marks `form.required/optional`.
**Privacy section** "Handling of personal information" (`contact.privacy`): the 10 `items[]` as a definition list; item with `dynamic:"contact"` appends address/email/phone from config; item with `link:"policy"` shows `policy_link_label` linking to `site.config.json → contact.privacyPolicyUrl` (hidden if empty). The consent checkbox sits right under this section.
