# Dr. Adham Hegazy Dental Clinic: homepage mockup prompt and site plan

This file has two parts.

1. **The prompt** for Claude Code, to build the free homepage mockup.
2. **The site plan**, the pages to offer once Dr. Adham accepts.

Attach the two competitor screenshots (Smart Clinic and Dr. Ahmed Abdelrahman) to Claude Code together with the prompt.

---

## Part 1. Prompt for Claude Code

Copy everything between the two lines.

---

You are designing a free homepage mockup for a real dental clinic in Zagazig, Egypt. The goal is to win the client: the doctor should open it on his phone and think "this is better than every dental site in Zagazig". Build the homepage only. Do not build other pages.

### The client

- **Name (use exactly):** عيادة دكتور أدهم حجازى
- **English name:** Dr. Adham Hegazy Dental Clinic
- **Doctor's title on his own branding:** Specialist Dentist (أخصائي طب وجراحة الفم والأسنان). Do not add any other degree, university or years of experience. They are unknown.
- **Google rating:** 5.0 stars from 174 reviews.
- **Facebook:** https://www.facebook.com/DrAdhamhegazy/ (17K followers). Facebook also shows "100% recommend" from 31 reviews.
- **TikTok:** https://www.tiktok.com/@dr.adham.hegazy
- **Instagram handle (listed on Facebook):** dradhamhegazy. Confirm the link works before using it.
- **Phone and WhatsApp:** +20 10 69041444 (WhatsApp Business account).
- **Address:** الممر، المنتزه، شارع الجيش، أمام الكوبري، الزقازيق، الشرقية
- **Google Maps:** https://maps.app.goo.gl/FNmhnJrUTKMA3YPw5
- **Hours:** Google Maps says the clinic opens at 4 PM. Facebook says "always open" and offers 24 hour emergency service. These disagree, so use a placeholder hours table marked `[يتأكد من العيادة]`.
- **What the clinic says about itself (Facebook intro and Google "From the owner"):**
  - the clinic is licensed (مرخصة)
  - fully sterilized (معقمة بالكامل)
  - equipped with the latest modern dental devices
  - all integrated services in one place
  - 24 hour emergency service
  - free examination for people who cannot afford it (الكشف مجاني لغير المقتدرين)
- **"Why us" points from the clinic's own Facebook cover:** the newest filling and sterilization devices for quality and safety, professional service with the best international devices, keeping up with the latest in dentistry.
- **Services seen in their posts:** cosmetic prosthetics and crowns for missing front and side teeth (restoring a natural smile, speech and chewing). For the rest, use the standard list in the services section below and mark it `[يتأكد من العيادة]`.
- **What patients praise in Google reviews:** sterilized work, clinic cleanliness, a respectful doctor, a skilled doctor, a friendly and professional staff, a clean and modern clinic, treatment explained clearly.

Anything not listed above is unknown. Do not invent prices, degrees, years of experience, patient counts or device brands. Use clear placeholders like `[يضاف لاحقًا: ...]`.

Two items need the clinic's approval before they appear. Build them, but hide them behind a config flag:

- the 24 hour emergency badge, until the hours are confirmed
- the free examination for people who cannot afford it, because the doctor may not want it on his website

### Brand

Take the look from the clinic's own Facebook cover and logo:

- **Logo:** a black tooth outline with an "AH" monogram inside, next to "Dr. Adham Hegazy, SPECIALIST DENTIST". Recreate it as a clean SVG placeholder in the same spirit so it can be swapped for the real file later. Do not trace or redraw it exactly.
- **Colors:** royal blue, white and black. Suggested palette:
  - primary royal blue around `#1E5BC6`
  - deep navy around `#0E2A5C` for headings and footer
  - light blue tint around `#EEF4FD` for section backgrounds
  - black `#111111` for the logo
  - one warm accent, a soft orange around `#F28C28`, used sparingly. It echoes the orange stripes inside the real clinic.
  Check that all text passes WCAG AA contrast.
- **Fonts:** a modern Arabic font that reads well on phones, such as Cairo, Tajawal or IBM Plex Sans Arabic. Use Western digits for phone numbers.
- **Feel:** clean, bright, modern, clinical but friendly. The clinic's whole message is clean, sterile and modern, so the design should feel exactly that.

### Competitors

These two dental clinics in Zagazig already have websites. Screenshots of both are attached. Use them only to understand the bar we must beat. Do NOT copy their text, images, layout or colors, and do not reuse their patient reviews.

**1. Smart Clinic, https://smartclinic-dental.com/**

- Has two branches (Zagazig and Badr City), a team of 8 specialists, and a professor at Zagazig University as lead doctor.
- Its page goes: header with WhatsApp, a hero with a booking button, a six service icon grid, an intro, teeth cleaning with before and after photos, a 12 service grid, the team, a booking block, Google ratings, an FAQ, maps for both branches, and a footer.
- What to beat:
  - services and navigation are repeated several times
  - some headings and alt texts are leftover or broken
  - the footer has an unrelated phone number and names a different company
  - SEO keywords are stuffed
  - there is no real "about" section

**2. Dr. Ahmed Abdelrahman, https://zagdent.com/**

- A one page site in Egyptian dialect.
- Its page goes: hero, clinic info and hours, 7 numbered services, "meet your doctor", a clinic tour, a 4 step "how we work", a long list of Google reviews, Facebook news, location, and booking.
- It is a strong, simple site. What to beat:
  - it shows no rating number or review count up front
  - it has no clear "why choose us" section
  - the reviews section is a very long wall of text

**How we win:**

- Lead with proof. 5.0 from 174 Google reviews and 17K Facebook followers go right in the hero. Neither competitor does this.
- Keep it short and scannable on a phone. Every section must earn its place.
- One clear booking action everywhere: WhatsApp.
- Make the clinic's strongest message, licensed, fully sterilized and modern devices, a visual trust strip, not a paragraph.

### Homepage sections (in this order)

1. **Header:** logo, nav (الخدمات، ليه إحنا، آراء المرضى، العنوان), and a "احجز على واتساب" button. Make it sticky on mobile with a small call icon.
2. **Hero:**
   - an Arabic headline about a confident, healthy smile, written fresh by you
   - one line about a licensed, fully sterilized clinic with modern devices
   - a badge: ★ 5.0 من 174 تقييم على جوجل
   - two buttons, احجز على واتساب and اتصل بنا
   - a photo placeholder for the doctor or the clinic
3. **Trust strip:** four icons: عيادة مرخصة، تعقيم كامل، أحدث الأجهزة، 5.0 على جوجل. Add a fifth for 24 hour emergency, hidden by the config flag.
4. **Services:** 8 cards. Each card has a simple icon, one short line, and a link that opens WhatsApp with the service name in the message:
   - التركيبات التجميلية
   - الحشو التجميلي
   - علاج العصب
   - زراعة الأسنان
   - تقويم الأسنان
   - تبييض الأسنان
   - تنظيف الأسنان واللثة
   - أسنان الأطفال
   Mark all but the first with `[يتأكد من العيادة]` in an HTML comment.
5. **Why patients choose Dr. Adham:** 3 or 4 short points built from the review themes: sterilized work, a clean modern clinic, a respectful doctor, treatment explained clearly. Do not quote any reviewer by name.
6. **Before and after:** an empty gallery with `[يضاف لاحقًا بعد موافقة المرضى]`, hidden by default. The clinic posts real cases on Facebook, so this can be filled later with consent.
7. **Inside the clinic:** 4 image placeholders (treatment room, sterilization, reception, devices). This backs up the "sterilized and modern" message.
8. **Reviews:** the big 5.0 / 174 number, 3 placeholder review cards to fill with real reviews after the clinic approves, and a link "شوف كل التقييمات على جوجل" to the Maps listing.
9. **Follow us:** a small block with Facebook (17K) and TikTok links, because the clinic is active there.
10. **Location and hours:** the address, an embedded Google Map, a directions button, and the placeholder hours table.
11. **Final booking block:** one short line and a big WhatsApp button.
12. **Footer:** the name, address, phone, social links and copyright. Nothing else.
13. **Floating WhatsApp button** on every screen, bottom left (RTL), opening `https://wa.me/201069041444?text=` with a short prefilled message like "السلام عليكم، عايز أحجز كشف في عيادة دكتور أدهم حجازى".

### Optional booking system (design only)

The clinic was offered an optional online booking system (patient picks a day and time, the clinic sees bookings in one dashboard, the patient gets an automatic reminder). In this mockup, add a secondary button "احجز موعد أونلاين" next to WhatsApp in the hero. It can link to `#` for now. Do not build the system.

### SEO and AI search

- Arabic `<title>` and meta description targeting "دكتور أسنان في الزقازيق" and "أفضل دكتور أسنان الزقازيق". Write them naturally, with no keyword stuffing (a competitor's mistake).
- One `<h1>`, then one `<h2>` per section.
- JSON-LD with `Dentist` (a schema.org LocalBusiness type): name, address, telephone, sameAs (Facebook and TikTok), and aggregateRating 5.0 / 174 with a code comment to keep it in sync with Google.
- Open Graph tags, so the link looks good when shared on WhatsApp.
- Fast on mobile data: no heavy libraries, lazy load images.
- Alt text on every image, visible focus states, tap targets of at least 44px.

### Medical content rules

- No guarantees ("100%", "بدون ألم مضمون", "نتيجة دائمة").
- No prices or offers.
- Before and after photos only with patient consent, so that section stays hidden by default.

### Technical

- Arabic first, `lang="ar" dir="rtl"`. No English version in the mockup.
- Mobile first. Design at 375px, then make sure it looks great at 1440px.
- Plain HTML, CSS and a little vanilla JS (or Tailwind via CDN). Keep each section a clean, separate block so it can become a WordPress theme later.
- Image placeholders should be soft blue gradient blocks with a label. No stock photos of people and no fake before and after images.

### Deliverables

1. `index.html` with its CSS and JS.
2. `PLACEHOLDERS.md` listing everything we need from the clinic: real photos, the logo file, confirmed hours, confirmed services, reviews to feature, and whether to show the emergency and free exam lines.
3. Screenshots at 375px and 1440px.

Then stop and wait for my review.

---

## Part 2. Site plan after Dr. Adham accepts

Start with the free homepage. If he accepts, offer these pages. Each one helps both patients and Google search.

### Main website (the core package)

| Page | What it has | Why it matters |
|---|---|---|
| **Home** | Everything in the mockup | The free sample, already done |
| **About Dr. Adham** | His story, his approach, photos of him at work, certificates once he sends them | Patients choose a dentist they trust |
| **Services** | All services on one page with short cards | A quick overview for patients |
| **One page per main service** | For example implants, cosmetic crowns, orthodontics, whitening, root canal, kids' dentistry. Each has what it is, who it's for, the steps, an FAQ and a WhatsApp button | This is the biggest SEO win. People search "زراعة أسنان الزقازيق", not "dentist". Start with 3 to 4 pages and add more later |
| **Before and after gallery** | Real cases with patient consent, filtered by treatment | The strongest proof for cosmetic work |
| **Clinic tour** | Photos and short videos of the sterilization and devices | Backs up "fully sterilized, modern devices" |
| **Reviews** | The best Google reviews, approved by the clinic, plus a link to all of them | Social proof |
| **FAQ** | Common questions: does it hurt, how many sessions, do you take kids, emergencies | Good for Google and for ChatGPT style answers |
| **Contact and booking** | Map, hours, phone, WhatsApp, and a simple booking request form | One place to act |

### Add-ons to sell separately

| Add-on | What it does |
|---|---|
| **Online booking system** | The patient picks a day and time, the clinic sees every booking in one dashboard, and the patient gets an automatic WhatsApp or SMS reminder |
| **Blog or tips** | Short Arabic articles such as "how to care for implants". Good for SEO over time |
| **Offers page** | Real text offers with clear terms, easy for staff to edit |
| **English version** | Only if he wants patients from outside Zagazig |
| **Monthly SEO and Google Maps care** | Posts on the Google profile, review collection, new service pages and a monthly report |

### Suggested order

1. Free homepage mockup, which you are doing now.
2. He accepts. Build the core package: Home, About, Services, 3 to 4 service pages, Gallery, Reviews, FAQ, Contact. Put it on WordPress so staff can edit it.
3. Connect the domain and Google Search Console, and update his Google Maps "Website" link from Facebook to the new site.
4. Offer the booking system and monthly SEO once he sees the site working.
