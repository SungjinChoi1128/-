# Council answer C

Emphasis: the builder's own gym experience, what they can test on themselves and their gym friends, and whether they will keep it going for years. Evidence is from the six research notes unless marked "(my own knowledge)". Most primary sources in the notes were not read, so figures are search-summary level.

## Ranked top 5

### 1. First Ten Visits: a free gym-floor guide for anxious beginners

**What it is:** A static web page that walks a complete beginner through their first ten gym visits, organised around the floor (find the machine, set the seat and pin, pick a starting weight, how to ask staff or someone to work in, wiping down, etiquette), with one short session plan per visit.

**Who it helps:** Adults who have joined or are about to join a commercial gym and do not know what to do.

**First version (two weeks):** Ten visit pages, each covering three to five machines with photos taken in the builder's own gym. One printable QR sheet that a gym could put by its machines. Test it by watching two or three friends who have never lifted use it on the floor.

**Evidence:**
- Fear of not knowing equipment is common, but the figures are vendor surveys with wide ranges: "not knowing how to use equipment" appears at 29-36% and asking for help at 36% (underserved_populations.md, section 3 and section 7). The PureGym figure runs from 8% to 56% depending on year and wording (underserved_populations.md, section 3).
- A peer-reviewed campus-gym cohort of 6,513 people found 32% quit after their first one or two visits (access_and_community.md, section 3). This is the highest-loss window.
- Old 2015 review: 23 of 30 popular free fitness apps gave no actual training plan (underserved_populations.md, section 3).
- No free strength equivalent to Couch to 5K exists (competitive_landscape.md, section 6, an inference from absence).

**Running cost:** $0. Static hosting on Cloudflare Pages or GitHub Pages (build_feasibility.md, section 7). GitHub Pages terms exclude commercial use, which is fine for a free project.

**Adoption path:** No app store, so no install or review gate (build_feasibility.md, section 7). Spread through QR sheets at gyms, gym inductions, forums and the builder's own gym. The page works in a phone browser.

**Biggest risk:** Nobody finds it, or it does not change anything. No trial in the notes tests whether a guide reduces gym anxiety (underserved_populations.md, section 3). Failure looks like visitors who do not come back after visit two. Mitigation: a single optional "I came back" tap, kept anonymous.

**Builder advantage:** Very high. Knowing which machine confuses people and what staff will actually say is the product. The builder can update it for years from the floor.

### 2. One-Gym Induction Buddy

**What it is:** A single-gym (or single-campus) scheme where a regular pairs with a newcomer for their first four sessions. It is run by hand with a sign-up sheet, a weekly check-in message and a short induction page. No matching algorithm.

**Who it helps:** New members at one gym, especially people who would otherwise leave in the first weeks.

**First version (two weeks):** A one-page sign-up and check-in form, plus a short agreement covering what a buddy does and does not do (no coaching, no paid training). Run it with the builder's own gym friends as the first buddies.

**Evidence:**
- A field experiment (Gershon, Cryder and Milkman) paid people only for joint visits and raised overall gym visits by 35% (access_and_community.md, section 3). Note that this was an incentive study, not a buddy study.
- Volunteer gym-buddy schemes already run for disabled people and people with mental health needs, with manual matching (access_and_community.md, section 4). Nothing general for beginners was found.
- More than a dozen swipe-to-match gym-partner apps exist with no visible traction and a cold-start density problem (competitive_landscape.md, sections 1 and 4; user_pain_points.md, section 3).

**Running cost:** $0.

**Adoption path:** Density at one gym, through the builder's own regulars and the front desk. Scoping to one site is what avoids the cold start that killed the apps.

**Biggest risk:** Gym managers refuse, or the buddies drift away. Safeguarding for newcomers needs a simple checklist. Failure looks like a sign-up sheet nobody uses after month one.

**Builder advantage:** High. The builder already has the relationships that make density possible.

### 3. Plain-Language "What Do I Lift Next?" Offline Logger

**What it is:** A free, offline, no-account logger for intermediate lifters that shows the next weight and rep target using transparent rules the user can read. Not a black-box AI plan.

**Who it helps:** Lifters who have outgrown a notebook but do not want an opaque or paywalled generator.

**First version (two weeks):** A progressive-overload rule set (double progression, with deloads on a stated trigger) on a local-first web page, plus CSV export on day one. Test it by running the builder's own programme and two gym friends' programmes through it.

**Evidence:**
- The free tier of Hevy "doesn't tell you what to lift next," and Hevy Trainer is Pro-only (user_pain_points.md, section 1).
- Fitbod is criticised for opaque, rotating and sometimes "broken" suggestions, and costs about $96 a year (user_pain_points.md, section 1; competitive_landscape.md, section 1).
- Experienced lifters say they want less, not more, and often still use notebooks (user_pain_points.md, section 2).
- The notes' inference: transparent rule-based progression sits between Hevy and Fitbod (user_pain_points.md, "Inferences").

**Running cost:** $0. Local storage, no server (build_feasibility.md, section 7).

**Adoption path:** Lifting forums and the builder's own posts. Export to and from Strong or Hevy CSV (user_pain_points.md, section 1) lowers switching cost.

**Biggest risk:** The logger market is saturated and free (competitive_landscape.md, section 2). Failure looks like being a fifth tracker nobody switches to. Mitigation: be clearly narrower and more honest than the rest.

**Builder advantage:** High. Writing progression rules that actually work is what experienced lifters do, and the builder can test them on themselves for years.

### 4. Classroom Weight-Room Starter for PE Teachers

**What it is:** A free, printable progressive beginner programme for a 30-student class with few racks, with station rotation plans, cue cards and a spotting and safety induction.

**Who it helps:** Secondary-school students in weight rooms and PE classes, and the teachers who run them.

**First version (two weeks):** One six-week programme for a class of 30 on limited equipment, with cue cards for six core lifts and a one-page safety induction. Check it with one PE teacher.

**Evidence:**
- Secondary PE teachers scored 6.77 of 15 (45%) on a strength-and-conditioning knowledge test (access_and_community.md, section 6, ERIC record; US, 2024).
- Schools have facilities (96% of 26 Alberta high schools had one) but teachers lack training (access_and_community.md, section 6).
- Teachers crowdfund basic weight-room kit on DonorsChoose (access_and_community.md, section 6).
- Only 16% of US high-school students meet both aerobic and strength guidelines (underserved_populations.md, section 1, CDC YRBS 2025).

**Running cost:** $0.

**Adoption path:** Teachers are hard to reach cold. The route is a PE department or a subject association, with the builder visiting or running a session.

**Biggest risk:** Existing free PE curricula may already cover this. The notes say this was not checked (access_and_community.md, section 6 gaps). Also safeguarding and school approval take time. Failure looks like a PDF that no department adopts.

**Builder advantage:** Medium to high. An experienced lifter can author a sensible beginner programme. Whether the builder has teaching or youth coaching experience changes this.

### 5. Beginner Strength Plan for GLP-1 Users

**What it is:** A conservative, short-session (two or three a week) strength plan with a protein prompt, for people taking semaglutide, tirzepatide and similar drugs. It stays away from medical claims.

**Who it helps:** A large and growing group. About 12% of US adults were taking a GLP-1 drug (underserved_populations.md, section 4, KFF poll, date inconsistent). Roughly 25% of weight lost on these drugs is fat-free mass (narrative review, Quality in Sport 2025).

**First version (two weeks):** Three sessions a week of machine and dumbbell work, conservative progression, and a one-page "what to ask your doctor" note. Test it with any gym friends who are on these drugs, with their consent.

**Evidence:**
- Clinical advice "is clinically incomplete and rarely specifies frequency, intensity, volume, or progression" (underserved_populations.md, section 4).
- Only 38% of surveyed GLP-1 users do strength work, in a pharma-sponsored survey (underserved_populations.md, section 4, industry; weak).
- Women given resistance and nutrition guidance lost 1.4 lb of muscle against 24 lb of fat at six months, in a conference abstract (underserved_populations.md, section 4, hard but unpublished).

**Running cost:** $0.

**Adoption path:** Search and social content, with the clinical note given to users to show a doctor.

**Biggest risk:** Medical-claim and liability exposure. The notes say this must be kept clear of medical claims (underserved_populations.md, section 4 inference). It is also a fast-moving commercial space. Failure looks like a plan that is too generic to be useful or too clinical to be trusted.

**Builder advantage:** Lower than the other four. The builder has no direct experience of these drugs, so the plan would rest on published advice and on friends.

## Ideas I rejected and why

- **Machine-settings memory app.** At least four live products exist (Rackord, RACKD, SetTrace, Vayen) (user_pain_points.md, section 3). A fifth has no clear angle, though the builder's knowledge is real.
- **Crowd or equipment-occupancy tracker.** Real data sits with gym operators. Consumer apps rely on crowdsourced counts, and chains already show busyness (access_and_community.md, section 7; competitive_landscape.md, section 1). Not doable at $0 outside one cooperative gym.
- **Camera form-check or automatic rep counter.** Validation is weak: frontal-plane errors near 20 degrees, and no study validates single-camera pose estimation for loaded barbell lifts (build_feasibility.md, section 3). A "form is safe" claim is also a medical-device risk (harms_and_misinformation.md, section 7). The builder's eye is good, but not a validated system.
- **Steroid and SARMs harm-reduction tool.** Queensland banned drug checking in September 2025 (harms_and_misinformation.md, section 4). App-store guideline 1.4.3 restricts drug-related content (harms_and_misinformation.md, section 7). Signposting only would be weak impact for the effort.
- **Overtraining or RED-S detector.** Overtraining as a syndrome in lifters has little support, and a tool that claims to detect it would overclaim (harms_and_misinformation.md, section 6).
- **Muscle-dysmorphia self-check.** The need is real (harms_and_misinformation.md, section 5), but a validated instrument has licence and clinical-routing requirements that a solo builder cannot meet safely.
- **Cancellation letter or "click to cancel" tool.** Real money harm (access_and_community.md, section 1), but US federal rules were vacated and state law is fragmented. The builder has no edge here.
- **Second-hand equipment matching board.** Logistics, transport and liability dominate, and the evidence is US-heavy (access_and_community.md, section 8). It needs a local partner, not a builder's skills.
- **Generic workout logger.** Saturated and free (competitive_landscape.md, section 2).

## What I am least sure about

- Whether any guide actually changes behaviour. No trial in the notes tests it, and the anxiety data is vendor-sourced.
- The 32% early-dropout figure comes from one campus gym. The four-visits-a-week habit finding was surfaced only through search summaries (access_and_community.md, section 3). I could not verify either.
- The size of the anxious-beginner group. Survey figures range from 8% to 80% depending on wording.
- The GLP-1 numbers come from an industry poll and narrative reviews. I rank that idea lowest for builder fit, and it carries the most medical risk.
- Whether free PE weight-room curricula already exist. The notes did not check.
- My ranking assumes the builder is comfortable in commercial gyms and has no clinical or teaching role. A school, clinic or physio link would change the order.
- No Reddit or forum data was read, so demand is inferred rather than measured.
- My own knowledge is used only to judge fit and gym norms. It is marked where used, and I did not do new web research.
