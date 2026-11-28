# Council answer B: what a solo gym-goer should build

Short verdict: build a free, no-account, offline beginner strength programme that works on any phone browser. The gaps in the notes are about content, confidence and access, not technology, and content is what an experienced lifter can write. Everything below can run at $0 a month on static hosting with data kept on the user's device.

Labels: "(notes: file)" means the fact comes from the research files, and most of those are search summaries. "(mine)" means my own knowledge or judgement.

Shared $0 stack for ideas 1 to 3 (mine, backed by build_feasibility.md section 7):
- Static PWA on Cloudflare Pages. Its free tier allows commercial use and has effectively unmetered static bandwidth. Vercel Hobby is non-commercial only, and GitHub Pages bars SaaS-style use.
- Plain HTML or Preact built with Vite, a hand-written service worker for offline use, and content held as JSON or Markdown in a git repo.
- User data lives in IndexedDB or localStorage, with a one-tap JSON export. iOS can evict storage, so export is not optional (notes: build_feasibility.md).
- No accounts, no backend, no analytics SDK, no LLM. This also avoids most GDPR and Washington health-data duties, which is my inference and the notes say so too. Check it with a lawyer.

## Ranked top 5

### 1. Day One: a first-ten-visits beginner programme for the gym floor
**What it is:** a free PWA that walks a nervous beginner through a fixed 8-week, 3-day full-body plan. It explains each machine and dumbbell lift (setup, starting weight, etiquette, what to say if you need to ask) and automates simple progression.
- **Who it helps:** anxious or novice gym members. These include women, people in larger bodies and people starting GLP-1 drugs, who can get a gentle-framing variant page with no medical claims.
- **Two-week first version:**
  - Days 1 to 4: write 2 alternating workouts of about 8 exercises each, with a machine version and a dumbbell version, plus a "visits 1 to 10" script and an etiquette page.
  - Days 5 to 9: build the app. It needs a programme engine (add weight when all reps are done), a set logger, an in-app rest timer and export.
  - Days 10 to 12: take your own photos at your gym, and add large text and screen-reader labels.
  - Days 13 to 14: test with 3 to 5 real beginners, fix what confuses them, and ship.
- **Evidence:**
  - Only about 22.8% of adults meet the strength guideline, and 17.3% in Europe (notes: underserved_populations.md).
  - About half of people report gym intimidation, and 29 to 36% say they don't know the equipment. These are vendor polls whose wording swings the figure from 8% to 80% (notes: underserved_populations.md).
  - 32% of new members quit after one or two visits (notes: access_and_community.md).
  - No "Couch to 5K for lifting" exists. Boostcamp serves enthusiasts, not true novices (notes: competitive_landscape.md).
- **Running cost:** $0.
- **Adoption path:**
  - Machine-by-machine pages that rank in search ("how to use a lat pulldown").
  - Printable QR cards that a friendly gym can hand out at induction.
  - Posts in beginner lifting communities.
  - Free for gyms to link to.
- **Biggest risk:** no trial shows that information reduces anxiety or improves retention (notes: underserved_populations.md). Free Hevy and Boostcamp may already be "good enough" for people who find them. It fails if beginners never discover it. Also, a 2-week build cannot judge whether the programme works, so ask a coach or physio to review it.

### 2. First Rung: large-type, band and chair programme for 60+ and low-income users, in more than one language
**What it is:** the same engine as idea 1 with no equipment (bands, chair, backpack, water bottles) and a simplified interface. A relative can pre-configure it through a shareable link, using URL parameters and no backend.
- **Who it helps:** older adults, people who cannot afford a gym, and people in countries where gyms are rare.
- **Two-week first version:**
  - A 10-week sit-to-stand, push, row and carry progression adapted from published protocols such as Otago (notes: underserved_populations.md).
  - A screening page that tells users to check with a doctor first.
  - Two languages through an i18n JSON file. Then get volunteer translators for more.
  - Simple line drawings you make yourself.
- **Evidence:**
  - Only 13.9% of US adults 65+ meet both guidelines (notes: underserved_populations.md).
  - App-guided resistance training matched supervised training in a 2025 randomised trial of 58 people (notes: competitive_landscape.md).
  - Only 4 apps and 6 websites were recommendable and none was trialled (notes: underserved_populations.md).
  - There is no data on low- and middle-income countries, so "largest underserved group" is plausible but unmeasured.
- **Running cost:** $0.
- **Adoption path:**
  - Pitch it to ageing charities, GP or physio clinics, and library and community centres.
  - Provide a printable one-page version.
  - Have translators in each target language review it.
- **Biggest risk:** safety and liability, because the builder is not a clinician. Older users are also hard to reach directly. It fails without a clinical reviewer or a partner organisation that will recommend it.

### 3. Park Routine: QR-code beginner workouts for outdoor gyms, with an OpenStreetMap map
**What it is:** pick an outdoor gym on a map and get a beginner routine for the equipment actually there, with printable QR signs for councils or volunteers.
- **Who it helps:** people who cannot afford a gym and the many users who don't know how to use park equipment.
- **Two-week first version:**
  - A scheduled GitHub Actions job runs one Overpass query for `leisure=fitness_station` and `amenity=exercise_point`. It writes static GeoJSON, so clients never touch Overpass.
  - A MapLibre map with free tiles (their free limits were not researched).
  - 10 hand-written routines keyed by equipment type, plus a "tag what is at your park" link back to OSM.
- **Evidence:**
  - Studies in Australia, Taiwan and Finland say users don't know how to use outdoor gym equipment, and instruction raises use (notes: access_and_community.md).
  - Overpass limits make a static extract the only workable design (notes: build_feasibility.md).
  - Two directories already exist, CaliBase and Calisthenics-Parks, and consumer finder apps exist.
- **Running cost:** $0. ODbL needs OSM attribution.
- **Adoption path:** councils, parks groups and calisthenics communities; QR signs are the distribution.
- **Biggest risk:** OSM equipment tags are probably sparse outside Europe (mine, noted in build_feasibility.md). The finder part is already served, so only the routine layer is new. It fails if nobody prints the signs.

### 4. Weight Room Kit: a free class-ready programme and station-rotation planner for school PE teachers
**What it is:** a printable programme, technique cards and a client-side tool that turns "30 students, 4 racks, these dumbbells" into a station rotation.
- **Who it helps:** teachers with weak strength-training training and their students. Each teacher reaches about 30 students at a time.
- **Two-week first version:** a 6-week beginner programme, technique and spotting cards as PDFs, and a single-page JavaScript rotation planner.
- **Evidence:**
  - PE teachers scored 45% on a strength-knowledge test, and teachers crowdfund benches (notes: access_and_community.md).
  - The evidence is thin and mostly North American and UK.
  - The notes did not check whether NSCA or national PE bodies already offer free curricula, so verify that first.
- **Running cost:** $0.
- **Adoption path:** teacher forums, a PE-teacher newsletter, and emailing a few schools directly.
- **Biggest risk:** curricula differ by country, and child-safety review is needed. It fails if good free resources already exist or teachers need approved materials.

### 5. Lift Myths: an evidence-graded claim checker for gym myths, with a supplement-testing explainer
**What it is:** short pages on common gym claims (e.g. "you need protein within 30 minutes") with a plain evidence grade and citations. It also explains what NSF, Informed Sport and Consumer Reports testing do and do not cover, and links out.
- **Who it helps:** gym-goers, especially teens and under-25s, who see misleading content.
- **Two-week first version:** a static Markdown site of about 25 pages, with search done client-side.
- **Evidence:**
  - About 60% of popular TikTok fitness videos had incorrect or harmful information (notes: harms_and_misinformation.md).
  - About 28% of analysed supplements held undeclared substances, although this figure comes from older studies (notes: harms_and_misinformation.md).
  - The notes found no free tool that aggregates claims or supplement certifications, but that is weak evidence of a gap.
- **Running cost:** $0.
- **Adoption path:** search traffic and short posts linking to pages.
- **Biggest risk:** the builder is a gym rat, not a researcher, so evidence grading may be wrong. Naming brands risks defamation, and certifier database terms are unverified, so link out only. It fails if its quality or reach cannot beat the influencers.

## Ideas I rejected and why
- **A new workout logger or "better Hevy":** saturated, free, and at least seven free offline trackers already exist (notes: user_pain_points.md, competitive_landscape.md).
- **Camera form-check or injury-risk scoring:** the notes found no validation for single-camera MediaPipe on loaded lifts, with errors of 3 to 30 degrees. It could mislead users and may cross into medical-device claims (notes: build_feasibility.md, harms_and_misinformation.md).
- **Barbell velocity tracking:** commercial apps with full teams still trail a $300 transducer, and no open phone-native option exists. Hard to do well solo (notes: build_feasibility.md).
- **Training-partner matching:** a cold-start problem with many dead apps (notes: access_and_community.md). The idea is better as a manual scheme run through one gym.
- **Gym crowd or equipment-availability tracker:** needs operator data or sensors, and chains already show headcount (notes: access_and_community.md).
- **Steroid, SARM or muscle-dysmorphia tools:** the need is real, but legal, app-store and clinical risk is too high for a solo builder (notes: harms_and_misinformation.md). Only signposting would be safe, and it needs a clinician.
- **Wearable sync or Garmin integration:** blocked by API approvals and fees, and a PWA cannot read HealthKit (notes: build_feasibility.md).
- **LLM "AI coach":** not $0 at scale, needs a key proxy, and the field is crowded (notes: build_feasibility.md, competitive_landscape.md). Progression is rule-based anyway.
- **Gym cancellation or price-comparison guides:** useful, but the law differs by country and the country is unknown, so upkeep is heavy (notes: access_and_community.md).
- **Equipment donation board:** the software is easy but logistics and liability are not (notes: access_and_community.md).

## What I am least sure about
- **Whether information alone helps.** Nothing in the notes shows that a guide or programme improves retention or lowers gym anxiety. Intimidation figures are vendor surveys, and the notes say so.
- **Whether idea 1 is truly a gap.** The notes found no beginner on-ramp, but "no tool found" is weak evidence. Free apps and YouTube may already cover it, and Reddit was not searchable.
- **Discovery.** The notes give no data on how beginners or older adults find tools. Distribution decides impact, and my adoption paths are reasoned, not tested.
- **Safety review.** I assumed a coach or physio can review the programmes at no cost. That is the weakest link for ideas 1, 2 and 4.
- **Exercise images and licences.** free-exercise-db text is Unlicense, but its image provenance is unclear, so I advised making your own photos or drawings. wger's per-entry CC-BY-SA licence was not checked in full.
- **Country.** The builder's country is unknown, so language and local rules could change the ranking, for example moving idea 2 up.
