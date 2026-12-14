# What we need from the clinic

Everything on the homepage that is still a placeholder or needs Dr. Adham's approval. Nothing below was invented: until the clinic confirms it, the page shows a placeholder or keeps it hidden.

## 1. Files

| Item | Where it goes | Notes |
|---|---|---|
| Logo file (SVG, or a large transparent PNG) | Header, footer, favicon, share image | The current mark is a placeholder in the same spirit (tooth + "AH"). It is the `#i-logo` symbol at the top of `index.html` and `assets/img/favicon.svg` |
| Before/after cases | "قبل وبعد" section (hidden) | Only with written patient consent. Faces cropped or blurred unless consent covers them |

### Photos: drop these files into `assets/img/`

Both pages (Arabic and English) use the same files. Until a file exists, its slot shows a blue gradient, so the page never looks broken. Best source: the clinic's own photos (their Facebook page has many). Stock photos are fine for the pitch only, and must be replaced before launch.

| File | Where | Size / shape | What it should show |
|---|---|---|---|
| `hero.jpg` | Hero background (dark overlay on top) | 1920×1080, landscape | Treatment room or the doctor at work. Keep the subject on the left side; the text sits on the right in Arabic |
| `about.jpg` | "ليه إحنا" section | 900×1100, portrait | Doctor with a patient, or the treatment chair |
| `clinic-1.jpg` | Gallery: غرفة العلاج | 600×800, portrait | Treatment room |
| `clinic-2.jpg` | Gallery: التعقيم | 600×800, portrait | Autoclave / sterilized tools |
| `clinic-3.jpg` | Gallery: الاستقبال | 600×800, portrait | Reception / waiting area |
| `clinic-4.jpg` | Gallery: الأجهزة | 600×800, portrait | Devices (x-ray, chair unit, scanner) |
| `cta.jpg` | Final booking band background | 1920×800, landscape | Any calm clinic shot; it sits under a strong blue overlay |

Compress to under ~250 KB each (e.g. squoosh.app, WebP or JPG at quality 75).

**Right now these slots hold Unsplash stock photos (free Unsplash License) for the pitch only.** They are not Dr. Adham's clinic, so replace every one with a real photo before launch. Keep the same file names and nothing else needs to change.

| File | Unsplash photo |
|---|---|
| `hero.jpg` | unsplash.com/photos/… id `1629909613654-28e377c37b09` |
| `about.jpg` | `1598256989800-fe5f95da9787` |
| `clinic-1.jpg` | `1629909615184-74f495363b67` |
| `clinic-2.jpg` | `1606265752439-1f18756aa5fc` |
| `clinic-3.jpg` | `1588776814546-1ffcf47267a5` (gallery caption changed from "الاستقبال" to "التشخيص بالأشعة" to match; switch back if a real reception photo comes) |
| `clinic-4.jpg` | `1600170311833-c2cf5280ce49` |
| `cta.jpg` | `1609207825181-52d3214556dd` |

## 2. Facts to confirm

| Item | Current state on the page |
|---|---|
| **Working hours** | Every day shows "يتأكد من العيادة". Google Maps says opens 4 PM, Facebook says always open. Need the real hours per day, and whether Friday is off |
| **Services list** | Only "التركيبات التجميلية" is confirmed (seen in their posts). The other 7 are marked `[يتأكد من العيادة]` in HTML comments: الحشو التجميلي، علاج العصب، زراعة الأسنان، تقويم الأسنان، تبييض الأسنان، تنظيف الأسنان واللثة، أسنان الأطفال. Remove or add any |
| **Instagram** | `dradhamhegazy` is listed on Facebook but the link was not verified, so it is left out. Confirm the account is active |
| **Google Maps pin** | The map uses a search embed for the clinic name. Replace it with the exact embed code from the listing (Google Maps > Share > Embed a map) |
| **Rating numbers** | 5.0 / 174 reviews on Google and 17K Facebook followers. Update before launch; the number appears in the hero, trust strip, reviews section and the JSON-LD |

## 3. Decisions for Dr. Adham

These are built but hidden. Flip the flag in `assets/js/main.js` (`SITE_CONFIG`) to show them. Add `?preview=all` to the page URL to show the doctor all of them at once.

| Flag | What it shows | Why it is hidden |
|---|---|---|
| `showEmergency24h` | "طوارئ 24 ساعة" in the trust strip and under the hours table | Hours are not confirmed |
| `showFreeExam` | "الكشف مجاني لغير المقتدرين" in the final booking block | The doctor may not want it on the website |
| `showBeforeAfter` | The before/after gallery | Needs patient consent |

## 4. Reviews to feature

Six real Google Maps reviews are on both pages, shortened, with first name + last initial only:

| Shown as | Topic | Written in |
|---|---|---|
| Rush D. (Local Guide) | Clear explanations | English |
| Amal A. | Fillings & crowns, root canal in one session | Arabic |
| Nancy A. | Kids & adults | Arabic |
| Heba B. | Dental anxiety | Arabic |
| Mariam G. | Filling & crown | Arabic |
| Mohamed B. | Sterilization & detail | Arabic |

Before launch:

- **Arabic wording:** we only had Google's English translation. The Arabic page uses our Arabic rendering, so for the five Arabic reviews paste the reviewer's original words from Google ("See original").
- **Approval:** the clinic confirms it is happy to show these six, and the names in short form.
- Left out on purpose: very broad claims ("best in Egypt / the world") and a reviewer who shares the doctor's surname.

## 5. English version

`en/index.html` mirrors the Arabic page (same CSS, JS and photos; WhatsApp messages are sent in English). Ask the clinic:

- whether staff can answer English messages on WhatsApp
- the preferred English spelling of the address (currently "Al-Mamar, Al-Montazah, El-Geish St., opposite the bridge, Zagazig")

The icon sprite at the top of `en/index.html` is a copy of the one in `index.html`. If an icon changes, copy the block across.

## 6. After launch (technical)

- Domain: add `<link rel="canonical">`, make `og:image` an absolute URL, and add `url`, `image` and `logo` to the JSON-LD.
- Online booking: the hero button was removed to keep the hero to two actions (WhatsApp, call). Add it back, linked to the booking page, if the clinic buys the booking system.
- Logo: the tooth badge (`i-logo` in the sprite, `assets/img/favicon.svg`, `assets/img/og-image.jpg`) is our proposal. Swap it if the clinic already has a logo.
