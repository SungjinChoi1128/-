# Council answer A: which project to build

I weighted ideas by whether they could plausibly change health outcomes, not by whether a gap is merely visible. Where something comes from my own knowledge rather than the notes, it says "(my knowledge)".

## Ranked top 5

### 1. Strong Steps: a free home strength-and-balance programme for adults 65+
**What it is:** a large-type web page that walks a never-lifted older adult through a progressive chair, band and bodyweight programme built on published protocols (Otago). It tracks sessions and prompts the next step.
**Who it helps:** 65-80-year-olds at risk of falls and frailty, plus the adult child who sets it up for them.
**Two-week version:** 12 weeks of sessions (sit-to-stand, wall push-up, heel raise, step-ups, balance holds) with plain video or photo cues. A "too easy / OK / too hard" button sets progression. It starts with a screening page (recent falls, dizziness, chest pain go to "see your doctor first"), and progress is stored on the device with a printable log.
**Evidence:** only 17-22% of US over-65s meet the strength guideline, and 6.2% of the oldest meet both guidelines. Resistance exercise is among the most effective treatments for sarcopenia (moderate-to-high certainty). Long-term exercise reduces falls in RCTs. Unsupervised home resistance training in older adults gave 67% adherence with no major adverse events (21 RCTs). App-guided training matched therapist-supervised training in a small 2025 RCT. Otago's bottleneck is that it needs a therapist, which is a delivery problem software can address. Only 1 of 15 apps for frail older adults was evidence-based, and none had RCT backing in 2020 (underserved_populations.md; access_and_community.md; competitive_landscape.md).
**Running cost:** $0 on static hosting with local-only storage, which also keeps it clear of health-data law (build_feasibility.md). Add a domain at about $10 a year (my knowledge).
**Adoption path:** do not count on app stores. Give it to the people who already refer older adults: falls-prevention services, physios with Otago waiting lists, older-people charities and GP social prescribers. Send it to adult children through word of mouth. Openly license the content so a health body can rebrand it.
**Biggest risk:** nobody finds it, because uptake of simple exercise interventions in this group can be as low as 10% (underserved_populations.md). The second risk is an injury blamed on the tool. Either one kills it. A clinician or physio reviewer is needed before launch.

### 2. Couch to Strong: a strength version of Couch to 5K
**What it is:** one named, free, 8-week, no-equipment beginner programme with a clear finish line. It works offline and is built to be translated.
**Who it helps:** the roughly 77% of adults who do no guideline-level strength work, especially lower-income people and people in low- and middle-income countries with no gym.
**Two-week version:** three 20-minute sessions a week that progress through bodyweight, backpack and water-bottle loads. It has a "graduation" test (for example 10 push-ups from the knees and 20 chair squats), offline caching and English plus one other language.
**Evidence:** pooled guideline adherence is 22.8%. Muscle-strengthening is associated with 10-17% lower mortality and disease risk, with maximum benefit at only 30-60 minutes a week (observational). Couch to 5K reached more than 8 million downloads with state backing, and no strength equivalent was found. Minimal-dose training is argued to be more feasible for adherence (underserved_populations.md; competitive_landscape.md; access_and_community.md).
**Running cost:** $0.
**Adoption path:** the format's strength is that it can be named and passed on. Pitch it to public-health bodies, workplace schemes and community organisations as a ready-made, openly licensed programme. Content is the shareable unit. I believe the NHS has a "Strength and Flex" podcast plan with low visibility (my knowledge, unverified), which a builder should check first.
**Biggest risk:** Couch to 5K's reach came from the BBC and the NHS. Without an institutional partner, this becomes one more beginner plan among thousands.

### 3. Park Plan: QR-code routines for outdoor gyms and calisthenics parks
**What it is:** a printable QR sign for a specific outdoor gym that opens a beginner routine for that exact equipment, with progressions (for example dead hang, then negatives, then pull-ups).
**Who it helps:** people who cannot afford a gym. Cost is the top barrier at 61% (access_and_community.md). It also helps councils whose equipment sits unused.
**Two-week version:** generic routines for the 8-10 common equipment types (OSM `fitness_station=*` tags), a sign generator, and a static map built from one scheduled OpenStreetMap extract.
**Evidence:** studies across Australia, Finland and Taiwan consistently name "not knowing how to use the equipment" as the barrier. Instructed sessions increased use among older adults. One evaluation found 55% wanted better publicity. Existing directories map parks but give no instruction (access_and_community.md; build_feasibility.md).
**Running cost:** $0, using a static GeoJSON file so the app never queries Overpass live (build_feasibility.md).
**Adoption path:** this has the best distribution of any idea. The sign is physically where the user already stands. Start by printing signs for your own city's parks, then offer the kit to councils and to Steel Warriors-type charities.
**Biggest risk:** the evidence is that instruction helps, and comes from small, older-adult studies. Nobody has tested QR signs. Weatherproof signs also need council permission.

### 4. Strong on GLP-1: a conservative beginner strength plan for people on weight-loss drugs
**What it is:** two or three short sessions a week, beginner-first, with gentle progression and a daily protein check.
**Who it helps:** about 12% of US adults on GLP-1 drugs, of whom only 38% strength train (underserved_populations.md).
**Two-week version:** a 12-week machine-or-home programme with low-energy-day options, a protein tally and a "talk to your prescriber" page.
**Evidence:** about 25% (in some estimates up to 40%) of weight lost comes from fat-free mass. Clinical advice "rarely specifies frequency, intensity, volume, or progression". One conference abstract showed little muscle lost with guidance (underserved_populations.md). The evidence that muscle loss on these drugs harms health is still contested: clinicians note that body composition usually improves.
**Running cost:** $0.
**Adoption path:** patient forums and prescribers. Commercial and pharma competitors are moving fast.
**Biggest risk:** making medical claims, and being drowned out by funded competitors.

### 5. First Ten Visits: a gym-floor on-ramp with a pair mode
**What it is:** a scripted plan for each of a beginner's first ten visits. It covers what each machine is, how to set the seat and pin, a starting weight, etiquette, and a "bring a friend" version in which two people follow the same plan.
**Who it helps:** new members in the highest-dropout window. In one gym, 32% quit after 1-2 visits (access_and_community.md).
**Evidence:** paying people for joint gym visits raised overall visits by 35% in a field experiment. Visiting four times a week for six weeks is associated with habit formation. Fears of not knowing the equipment are widely reported, but only by vendors (access_and_community.md; underserved_populations.md).
**Running cost:** $0.
**Adoption path:** independent gyms' induction packs and student unions.
**Biggest risk:** no trial shows that information reduces gym anxiety. Help that stays inside a gym does not reach people who never join.

## Ideas I rejected and why
- **Another workout logger, or free offline trackers:** saturated (Hevy has 18M+ users and seven or more free open-source options), and it serves people who already train (user_pain_points.md).
- **AI form check:** no validation for loaded lifts and 18-20 degree errors in the frontal plane. Claims about preventing injury bring regulatory risk (build_feasibility.md; harms_and_misinformation.md).
- **Gym-buddy matching and crowd tracking:** both need users at local density or data held by gym operators, and many apps of each kind show no traction (competitive_landscape.md).
- **Steroid/SARMs harm-reduction signposting:** the harm is serious (mortality HR 2.8), but no intervention for this group has ever been evaluated. It also carries legal and app-store risk (Queensland's ban). A real public-health need, but too uncertain for a solo builder.
- **Supplement certification aggregator, gym myth claim-checker:** the evidence measures bad content, not harm to viewers. Behaviour change from labels is untested, and listing brands risks defamation (harms_and_misinformation.md).
- **Muscle dysmorphia self-check:** the screening instruments may be copyrighted, there is a risk of over-pathologising, and there is no evidence that self-screening leads to treatment.
- **Equipment donation board, cancellation-rights helper:** the hard parts are logistics and the gyms' own policies, not software (access_and_community.md).
- **School weight-room curriculum:** a close call. The gap in teacher knowledge is real (a mean score of 45%), but free NSCA-type material may already exist, and that is unchecked.

## What I am least sure about
- **Adoption above all.** None of my top three has evidence that a solo-built tool, without institutional backing, reaches people. The notes' own sources show that helpful apps die from lack of users. A partner is probably required, not optional.
- **Whether the gaps are real.** "No older-adult app of scale found" rests on searches that could not open pages. Products such as Bold or Mighty Health were not evaluated.
- **How strong the outcome evidence is.** The mortality benefit is observational. Effects from apps come from short, small trials.
- **Whether #1 or #2 should lead.** I put older adults first because the evidence there is causal (falls RCTs). #2 reaches far more people, but its effect is weaker and less proven.
