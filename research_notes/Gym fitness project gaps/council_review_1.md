# Council review 1

All four answers draw heavily on the "candidate projects" list at the end of underserved_populations.md. They agree more than four independent answers usually would, so where they agree it partly reflects that shared list, not separate confirmation. I spot-checked the figures each ranking depends on against the notes. Most are quoted correctly. The problems are mainly in emphasis and in reasoning.

## 1. Each answer

**A**
- Strongest: the most careful handling of evidence. It separates causal evidence (falls RCTs, the meta-analysis of 21 RCTs with 4,053 people, 67% adherence and no major adverse events) from observational evidence (the 10-17% lower mortality). It also says plainly that adoption is the weak point for all of its top three.
- Weakest: it calls the evidence for #1 "causal", but the RCTs test supervised exercise programmes, not a self-serve web page. The JAMA review also found no reduction in multiple falls, hospitalisation or mortality. The tool's own effect is unproven, just as it is for the other ideas.
- Checked: "studies across Australia, Finland and Taiwan consistently name not knowing how to use the equipment" overstates the notes. Espoo is a city survey. The Taiwan study observed misuse and poor labels. The Australian studies concern instructed sessions. The 38% GLP-1 strength-training figure is given without saying the survey was pharma-sponsored. The NHS "Strength and Flex" point is correctly marked as unverified.

**B**
- Strongest: the most concrete $0 technical stack, and its hosting claims check out (Vercel Hobby is non-commercial, GitHub Pages bars SaaS, export is needed because iOS can evict storage). Its "What I am least sure about" section is honest.
- Weakest: #1 adds a set logger, a rest timer and a progression engine. That pulls it toward the saturated tracker market the answer itself rejects, and adds build time that does nothing for nervous beginners. #5 (Lift Myths) conflicts with harms_and_misinformation.md line 71, which found no evidence that fact-checking or evidence labels change behaviour.
- Checked: the figures (17.3% in Europe, 13.9% of over-65s, "4 apps and 6 websites", 60% of TikTok videos, 28% of supplements) are all accurate. The claim that instruction raises outdoor gym use rests on small studies of older adults.

**C**
- Strongest: the builder-fit lens. Scoping the buddy scheme to one gym, with matching done by hand, is the right response to the cold-start evidence (local, manually matched schemes are the ones that run).
- Weakest: #3, the transparent-progression logger. The notes undercut it: Liftosaur already offers scriptable progression (user_pain_points.md line 90), at least seven free offline trackers with no account exist, and Hevy has 4.9 stars. It also serves people who already train, which is the lowest-impact group against the brief.
- Checked: its own risk notes say the Gershon study tested paying people for joint visits, not a buddy scheme. It is right to flag this, but it still treats the study as support for #2.

**D**
- Strongest: it is the only answer that ranks ideas by whether a named person can hand the product to its first 100 users. It also notices that RACKD already puts QR codes on machines in the UK, which narrows the gym-floor gap to "the script for this floor". "A lifter sets it up for their own parent" is the best adoption idea in any of the four answers.
- Weakest: it rejects several ideas on unchecked claims marked "(own)": that free beginner programmes stayed obscure, that steroid-harm forums already hold the audience, and that machines already carry placards. The notes call the missing Couch-to-5K-style strength programme "the clearest gap in the whole map". D's case that distribution is the real problem is reasonable, but it dismisses that gap without evidence.
- Checked: 4,053 people with no major adverse events, FitFriends at 2.8 stars, Hevy at 4.9 stars, and "wellness framing stays outside device rules" are all supported. Its estimate of three to five months to reach 100 users is arithmetic on assumptions, not evidence.

## 2. Ranking of the answers

1. **D**: the sharpest reasoning on the hardest constraint (distribution), with accurate figures. It loses some credit for "(own)" rejections.
2. **A**: the most rigorous on evidence and honest about uncertainty, with some overstatement on outdoor gyms and on how causal its #1 evidence is.
3. **B**: accurate and practical, but its #1 drifts toward a logger and its #5 conflicts with the notes.
4. **C**: good on builder fit, but #3 is contradicted by the notes and has low impact.

## 3. Merged top 5

**1. Strong Parents: a home strength-and-balance programme for adults 65+** (A1, B2, D2)
- Best version: a large-type, local-only page with chair and band moves adapted from Otago, a screening page, and a "too easy / OK / too hard" progression rule.
  - A relative does the setup through a shareable link (D's lifter-to-parent channel).
  - It has a printable log.
  - The content is openly licensed so that falls services can rebrand it.
- Why it ranks first: it has the strongest outcome evidence. It also has the clearest gap: 1 of 15 apps was evidence-based, and in 2020 none had been tested in an RCT.
- Most likely failure: setup happens once and the parent stops. Uptake of simple exercise interventions can be as low as 10%.

**2. First Visits floor guide** (A5, B1, C1, D1)
- Best version: written for one specific gym (D), with the builder's own photos.
  - Visit scripts covering seat and pin setup, a starting-weight rule and etiquette.
  - A card handed out at the front desk.
  - A pair mode (A).
  - Tested on paper for a week before any code.
  - No logger.
- Why it ranks second: it has the best path to the first 100 users and the best use of the builder's experience. Its impact evidence is weak (vendor surveys, no trial), and it serves people who have already paid for a gym.
- Most likely failure: information alone does not change who comes back after visit two.

**3. First Four induction buddy scheme** (C2, D3)
- Best version: one gym, matching done by hand, a briefing that rules out coaching and heavy spotting, and a session design where missing a visit does not cause shame (the Chorus lesson).
- Most likely failure: volunteers drift away after the first term.

**4. GLP-1 beginner strength plan** (A4, C5, D4, B1 variant)
- Best version: two days a week on machines or dumbbells, a protein prompt, a "talk to your prescriber if..." list, wellness framing only, and a printable sheet for prescribers.
- Most likely failure: commercial companion programmes fill the gap first. The second risk is a user who under-eats and faints.

**5. Park Plan: outdoor gym routines** (A3, B3)
- Best version: routines keyed by equipment type, a static GeoJSON extract from OpenStreetMap, and printed signs piloted in the builder's own city with council agreement. Ideally pair the signs with one free instructed session a month, since that is what the studies actually tested.
- Most likely failure: no permission to put signs up, and too little OpenStreetMap equipment data.

Next in line: the PE teacher kit. Whether free curricula already exist was not checked, and the idea depends on the country.

## 4. Where I disagree with the majority

- **Which idea goes first.** Three answers put the gym-floor guide first. It is the easiest to ship, not the most impactful: it helps people who have already joined a gym, and nothing shows it works. The older-adult programme should lead.
- **Couch to Strong.** Rather than drop it (D) or ignore it (B, C), use it as the content behind #1 and #2. One named programme with a clear finish line costs nothing extra.
- **A blind spot.** No answer considers the notes' accessibility-first candidate (an exercise library filtered by ability, for disabled lifters). The notes report that disabled adults exercise far less (17% versus 40%) and want to be more active at a higher rate (67% versus 54%). It needs co-design with disabled lifters, but all four answers skipped it without saying why.
