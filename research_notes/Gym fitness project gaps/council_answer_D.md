# Which gym project to build: ranked answer

**How I chose.** I ranked only ideas where I can name who puts the product in front of its first 100 users. That removes most ideas that depend on app-store search, SEO or a network effect. Each fact names its note file; "(own)" marks my own knowledge, not checked this session. Most figures in the notes are search-summary extracts, and I treated "no tool found" as weak evidence.

## Ranked top 5

### 1. Floor Guide: a first-eight-visits guide to one specific gym, starting with the builder's own
- **Helps:** new members of independent and campus gyms in their first weeks.
- **Two-week version:** a static site. One page per machine in that gym (own photos, seat and pin setup, a starting-weight rule) and eight visit scripts that walk the real floor in 25 minutes. QR stickers and a front-desk card. No accounts. Content sits in one file so a regular at another gym can copy it.
- **Evidence:** 32% of 6,513 campus gym users quit after one or two visits (access_and_community.md). 29-36% cite not knowing the equipment and 36% say asking for help is the worst part, but these are vendor polls and no trial shows information reduces anxiety (underserved_populations.md). The gap is partial: RACKD already puts QR codes on machines in the UK (user_pain_points.md), and big chains and equipment makers ship tutorials and placards (own). What is missing is the script: what to do, in what order, on this floor.
- **Cost:** $0 on static hosting. Own photos avoid the image-licence problem (build_feasibility.md).
- **First 100 users:** the builder asks the owner they already know, and the desk hands the card to each joiner. My estimate, assuming 40-80 joiners a month and half using it, is three to five months. Later gyms come through other regulars and campus induction weeks.
- **Fails if:** the owner refuses or nobody scans. Test with a paper handout for a week before writing code.

### 2. Strong Parents: a 12-week chair-and-band programme that a lifter sets up for their own parent
- **Helps:** adults 65+ who have never trained, reached through their adult children.
- **Two-week version:** a large-type web page with six moves, three 15-minute sessions a week and a progression rule. The child does setup, including a safety screen and starting level. A "Done" button opens a prefilled message to the child. No account.
- **Evidence:** only 22% of US men and 17% of women 65+ meet the strength guideline; resistance training is among the best-evidenced treatments for sarcopenia; barriers are awareness and ageism; the notes suggest relative-led setup (underserved_populations.md). A 2025 trial found app-guided training matched supervised training in 58 older adults (competitive_landscape.md). Unsupervised home training showed no major adverse events across 4,053 people (access_and_community.md). Free content already exists, such as NHS pages and Otago videos (own), so the gap is delivery, not content.
- **Cost:** $0, local storage only.
- **First 100 users:** marketed to lifters, not pensioners. The builder's own parents first, then a poster in the gym and lifting communities. One hundred lifters each setting up one parent.
- **Fails if:** setup happens once and the parent stops. Uptake of simple exercise interventions can be as low as 10% (underserved_populations.md). A fall is the liability risk.

### 3. First Four: a volunteer scheme where a regular walks a newcomer through their first four sessions at one gym or campus
- **Helps:** beginners who would otherwise quit in week one.
- **Two-week version:** a sign-up form, manual matching in a spreadsheet, a one-page volunteer briefing (show round, no programming, no heavy spotting), and a session checklist. Almost no software.
- **Evidence:** paying only for joint visits raised gym visits 35%. A dozen partner apps show no traction, while the schemes that run are local, manually matched and institution-backed. No scheme for ordinary beginners was found, which is weak evidence (access_and_community.md). FitFriends has 2.8 stars from 14 ratings (user_pain_points.md).
- **Cost:** $0.
- **First 100 users:** the builder is volunteer one and recruits five to ten regulars they know. Ten volunteers taking ten newcomers each over a term.
- **Fails if:** the gym objects because trainers sell this, volunteers drift, or a safeguarding incident occurs. The Chorus failure shows shame drives avoidance (competitive_landscape.md).

### 4. First Lift: a free two-day beginner strength plan for people on GLP-1 drugs
- **Helps:** new GLP-1 users told to "do resistance training" with no detail.
- **Two-week version:** one static page and a printable sheet. Six machine or dumbbell moves, a conservative progression rule, a protein prompt, and a "talk to your prescriber if" list. No medical claims.
- **Evidence:** about 12% of US adults take a GLP-1 drug; 38% of users strength train (pharma survey); advice "rarely specifies frequency, intensity, volume, or progression" (underserved_populations.md). Wellness framing stays outside device rules (harms_and_misinformation.md). Weight-loss and telehealth companies are bundling companion programmes (own), so this gap is closing.
- **Cost:** $0.
- **First 100 users:** large patient forums where "how do I start lifting" recurs (own). Answer as a person, ask moderators to add it to the FAQ, and ask one local prescriber or pharmacist to hand out the sheet.
- **Fails if:** moderators remove links, commercial programmes get there first, or a user under-eats and faints. It is also US-centric.

### 5. Weight Room in a Box: a free print-first kit for PE teachers running a school weight room
- **Helps:** teenagers, through teachers who lack training.
- **Two-week version:** enter an equipment list and get a station rotation for 30 students, an eight-week beginner unit, cue cards and a spotting induction.
- **Evidence:** PE teachers averaged 45% on a strength knowledge test; resistance training is often not taught; teachers crowdfund benches; whether free curricula exist "was not checked" (access_and_community.md). Supervised youth training is judged safe by professional bodies (underserved_populations.md). Paid school platforms exist (own), so only the free end is open.
- **Cost:** $0.
- **First 100 users:** one teacher brings 100 students. Email 20 local schools and post in PE teacher groups.
- **Fails if:** the builder's country has no school weight rooms, or teachers distrust an uncertified author. Minors raise the safety stakes.

## Ideas I rejected and why
- **Another workout logger:** saturated. Hevy holds 4.9 stars and at least seven free offline trackers exist (user_pain_points.md).
- **Partner-matching or crowd-tracking app:** needs local density or operator data; many entrants, none with scale (competitive_landscape.md).
- **Camera form check or bar-speed tracking:** angle errors of 3-30 degrees and no validation on loaded lifts (build_feasibility.md); one wrong count loses the user.
- **A generic "Couch to 5K for strength":** the gap is distribution, which the NHS and BBC supplied for running. Free beginner programmes already exist and stayed obscure (own).
- **Offline multilingual no-equipment programme:** the largest population, but no demand evidence, no channel, and the builder's country is unknown.
- **Myth checker or supplement lookup:** no evidence fact-checks change behaviour (harms_and_misinformation.md); nobody opens a checker at the moment of belief.
- **Steroid harm-reduction signposting:** real need, but legality varies by country and peer forums already hold the audience (own).
- **Outdoor-gym routine cards:** studies credit instructed sessions, not signs (access_and_community.md), and it needs council permission.

## What I am least sure about
- Whether information changes behaviour at all. No trial in the notes shows it, and machines already carry placards (own).
- Whether a gym owner says yes. Ideas 1 and 3 depend on one conversation.
- Real user demand. Reddit was unreadable for every researcher, so none of these has first-hand user evidence.
- My own-knowledge claims about existing products were not checked and could shrink or widen each gap.
- Country. A US builder should move idea 4 up; outside North America idea 5 may not apply.
