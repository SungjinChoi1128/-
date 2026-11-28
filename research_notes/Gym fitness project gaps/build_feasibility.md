# Build feasibility: free and low-cost building blocks for a solo-developer gym / strength-training app (2025-2026)

**Date checked: 28 November 2026.** Free tiers and prices change often; every number below should be re-checked against the linked page before it is relied on.

**Method caveat (applies to the whole file):** in this research session direct page fetches worked only for github.com. Official docs/pricing hosts (Cloudflare, Supabase, Firebase, Vercel, NCBI/PMC, taginfo, Overpass, Apple, Google) could not be opened directly, so those figures come from search-engine extracts of the official pages (the linked URL is the official page the extract was drawn from, unless marked "secondary"). Where only a third-party blog was available it is marked **(secondary)**.

---

## 1. Exercise data: which free/open exercise databases exist, what they contain, licences and limits

### Takeaway
There is exactly one zero-friction option for text data (free-exercise-db: ~800+ exercises, public-domain JSON, no API key), but its images have unknown provenance and the maintainer says use is "at your own risk"; wger is the only clearly open source with per-entry Creative Commons licensing and a live API. Everything with good GIFs/videos (ExerciseDB, MuscleWiki, WorkoutX) is a commercial API with tiny free tiers and unclear media licences. Licensed exercise media, not exercise text, is the real gap.

### Cited Findings
**free-exercise-db (yuhonas)**
- "800+" exercises as static JSON; no hosted API - a combined `exercises.json` plus images served from raw GitHub URLs, with a Vue browse frontend on GitHub Pages. 2.2k stars, 547 forks, 93 commits. — [GitHub repo](https://github.com/yuhonas/free-exercise-db)
- Each record has 11 fields: `id`, `name`, `force`, `level`, `mechanic`, `equipment`, `primaryMuscles`, `secondaryMuscles`, `instructions`, `category`, `images`; `force`, `mechanic`, `equipment` can be `null`. Images are JPG stills (example shows two per exercise, `0.jpg` and `1.jpg`) - no video or GIF. — [GitHub repo](https://github.com/yuhonas/free-exercise-db)
- Repo licence is the Unlicense (public domain dedication). — [GitHub repo](https://github.com/yuhonas/free-exercise-db)
- **Image licence pitfall:** maintainer statement (27 Jun 2023): "I actually have no idea where the images are from or if they are royalty free so usage would be at your own risk"; a later commenter (Feb 2025) wrote "It seems that the images aren't royalty free sadly", pointing to the upstream `wrkout/exercises.json` repo. — [Issue #2](https://github.com/yuhonas/free-exercise-db/issues/2)
- As of a later issue the maintainer still had not documented image licensing in the README ("I still need to add that to the README"). — [Issue #12](https://github.com/yuhonas/free-exercise-db/issues/12)
- A third-party profile counts 873 records. — [API Evangelist (secondary)](https://providers.apievangelist.com/providers/free-exercise-db/)

**wger**
- Licences: application code AGPL-3.0-or-later; exercise and ingredient data "Creative Commons (see individual entries)"; docs CC-BY-SA-4.0. So the CC licence applies per exercise, with `license` / `license_author` fields per entry. 7.3k stars. Self-hosting is "basically just a `docker compose up -d` away". — [wger GitHub README](https://github.com/wger-project/wger)
- Public REST API. Only a few endpoints are throttled: ingredient detail 300 requests/min, ingredient bulk sync 600 requests/min; other endpoints are unthrottled; HTTP 429 on exceeding. Docs warn very large pages are slow and load the server. — [wger API docs](https://wger.readthedocs.io/en/latest/api/api.html)
- A third-party scraper listing describes exercise records as CC-BY-SA 4.0 with attribution to "wger.de contributors" (and, inconsistently, calls the database LGPL - conflicts with the official AGPL statement; treat the README as authoritative). — [Apify listing (secondary)](https://apify.com/crawlerbros/wger-exercise-scraper)

**ExerciseDB**
- exercisedb.dev advertises a "V1 API (Free Version)" with 1,500 exercises with GIFs, no sign-up and no API key, plus custom pricing via contact form for the larger dataset. — [exercisedb.dev](https://exercisedb.dev/)
- A competing developer reports the RapidAPI-hosted ExerciseDB free tier at 10 requests/day with "unpredictable pricing". — [dev.to post (secondary, competitor-authored)](https://dev.to/furkanuruk/i-built-a-free-exercisedb-alternative-1300-exercises-with-gif-animations-5868)
- Open-source "exercisedb-api" repos on GitHub are MIT for the *code*; that does not establish a licence for the GIF media. — [exercisedb-api repo](https://github.com/JakobDrist/exercisedb-api)

**MuscleWiki API**
- Official API; free plan 500 API calls per month; all plans include the complete exercise database. — [api.musclewiki.com](https://api.musclewiki.com/)

**WorkoutX (new 2026 entrant)**
- Self-reported: 1,300+ exercises with GIF animations; free plan 500 requests/month; paid from $9.99/month for 3,000 requests. — [dev.to post (secondary, vendor-authored)](https://dev.to/furkanuruk/i-built-a-free-exercisedb-alternative-1300-exercises-with-gif-animations-5868)

**Others**
- `exercemus/exercises` is another open aggregation repo on GitHub. — [GitHub](https://github.com/exercemus/exercises)
- WorkoutLabs sells licences for exercise illustrations (i.e. a paid route to clean media rights). — [WorkoutLabs licensing](https://workoutlabs.com/exercise-illustrations-licensing/)
- ExRx.net offers a paid API. — [ExRx API FAQ](https://exrx.net/Store/Other/APIFAQ)

### Inferences
- For a $0 project the safest pattern is: bundle free-exercise-db *text* (Unlicense) and/or wger entries (keeping per-entry attribution and share-alike), and avoid redistributing free-exercise-db images in anything monetised. Bundling the JSON in the app removes any API dependency or rate limit.
- A 500-calls/month free tier (MuscleWiki, WorkoutX) or 10/day (ExerciseDB on RapidAPI, if still current) is only enough for development or for a one-time cached import - and caching/redistributing the media is exactly what those terms usually restrict. These cannot back a live app with users at $0.
- "Openly licensed exercise demonstration media (video/GIF) with clear provenance" looks like a genuine ecosystem gap: every open dataset found is either text plus stills of doubtful origin, or CC-BY-SA community content of uneven coverage.
- wger's AGPL only bites if you reuse or modify its *server code*; consuming the API or the CC data does not make your app AGPL, but CC-BY-SA data requires attribution and share-alike on adapted data.

### Gaps
- Exact wger exercise and image counts, and what share of wger exercises have images/videos, were not confirmed (README gives no number).
- ExerciseDB's actual terms of use for the GIFs (origin, redistribution, commercial use) were not found; the provenance of its animation set is unverified.
- MuscleWiki API paid-tier prices and whether videos may be cached/embedded were not retrieved.
- "Open Exercise datasets" named in the brief: no single authoritative dataset by that name was identified; `exercemus/exercises` and `hasaneyldrm/exercises-dataset` surfaced but their contents and licences were not inspected.

---

## 2. Nutrition data: USDA FoodData Central, Open Food Facts and others

### Takeaway
USDA FoodData Central (CC0, 1,000 requests/hour per key, downloadable in bulk) is the best free source for generic foods, and Open Food Facts (~4 million barcoded products, ODbL share-alike) is the best free barcode source, but its coverage is heavily skewed to France, the US and Western Europe. Outside those regions a food-logging app will have visibly thin data.

### Cited Findings
**USDA FoodData Central (FDC)**
- Licence: "USDA FoodData Central data are in the public domain and they are not copyrighted. They are published under CC0 1.0 Universal". — [FDC API guide](https://fdc.nal.usda.gov/api-guide)
- Rate limit: default 1,000 requests per hour per IP address; exceeding it blocks the API key for 1 hour; higher limits can be requested. — [FDC API guide](https://fdc.nal.usda.gov/api-guide)
- Requires a free api.data.gov key; the shared `DEMO_KEY` is limited to 30 requests/hour and 50/day per IP. — [api.data.gov developer manual](https://api.data.gov/docs/developer-manual)
- Full datasets are downloadable (so the API can be avoided entirely by bundling or self-hosting a subset). — [FDC download datasets](https://fdc.nal.usda.gov/download-datasets.html)
- Branded Foods = the USDA Global Branded Food Products Database, updated monthly via the API; a 2026 USDA one-pager says it is "currently expanding beyond foods consumed in the U.S." — [GBFPD documentation](https://fdc.nal.usda.gov/GBFPD_Documentation); [GBFPD 1-pager Aug 2026](https://fdc.nal.usda.gov/docs/USDA_GBFPD_1-Pager_v6_August2026.pdf)

**Open Food Facts (OFF)**
- Size/coverage claim: about 4 million products, "available in 180 countries & 40 languages" (2025 OFF webinar slide). — [OFF science webinar, May 2025](https://blog.openfoodfacts.org/wp-content/uploads/2025/05/Webinar-Open-Food-Facts-Science.pdf)
- Coverage is skewed: a country listing snapshot (date unclear) shows United States 862,412; Germany 389,622; Spain 362,527; Italy 263,794 products. — [OFF countries page](https://world.openfoodfacts.org/countries)
- A third-party data analysis found country fields "nearly complete but very inconsistent and messy" and that most products are created/sold in France and the United States, biasing the data. — [What's On My Plate analysis (secondary)](https://ahmedahres.github.io/whats-on-my-plate)
- Rate limits: 100 requests/min for product read queries; when requests come directly from end users (e.g. a mobile app) limits apply per user; global limits return HTTP 503 when exceeded. — [OFF API documentation](https://openfoodfacts.github.io/openfoodfacts-server/api)
- A custom User-Agent is required on all API calls; limits are enforced per endpoint. — [OFF support: conditions to use the API](https://support.openfoodfacts.org/help/en-gb/12-api-data-reuse/94-are-there-conditions-to-use-the-api)
- Search is throttled much harder than product lookups: a third-party source cites <=10 requests/minute for search. — [Apify OFF scraper listing (secondary)](https://apify.com/jungle_synthesizer/openfoodfacts-product-nutrition-scraper)
- Licence: database under ODbL - credit Open Food Facts and share any derived database under the same licence. — [Apify OFF scraper listing (secondary)](https://apify.com/jungle_synthesizer/openfoodfacts-product-nutrition-scraper)

**wger ingredients**
- wger also exposes an ingredient (nutrition) database under per-entry Creative Commons licences, with ingredient endpoints throttled at 300/min (detail) and 600/min (bulk sync). — [wger README](https://github.com/wger-project/wger); [wger API docs](https://wger.readthedocs.io/en/latest/api/api.html)

### Inferences
- Because OFF limits apply per end user when calls come straight from the client, a client-side barcode lookup (one call per scan) scales to any number of users at $0 with no backend. Search-as-you-type against OFF does not (search limit is low); do generic-food search against a bundled USDA subset instead.
- ODbL share-alike matters if you *merge* OFF data into your own database and distribute it; keeping user-entered data in a separate store avoids contaminating it.
- USDA covers US foods and US brands. For Asia, Africa, Latin America and much of Eastern Europe neither source is strong, so "accurate global calorie tracker" is not a realistic $0 solo project; "protein/calorie rough tracker with manual entry plus barcode where available" is.
- Crowd-sourced OFF nutrition values are user-entered and unverified; an app should let users correct values locally.

### Gaps
- No quantified OFF product counts for Asia, Africa or Latin America were found (taginfo-style country stats page was not readable in this session).
- Official ODbL wording from OFF's own terms page and the official search rate limit (the 10 req/min figure is from a secondary source) were not directly verified.
- Current record counts for FDC data types (Foundation, SR Legacy, Branded) were not retrieved.
- Other national composition tables (e.g. UK CoFID, Canada CNF, India IFCT, Australia AFCD) and commercial free tiers (Nutritionix, Edamam, FatSecret) were not researched.

---

## 3. On-device pose estimation for form feedback (MediaPipe/BlazePose, MoveNet, YOLO-pose, Apple Vision)

### Takeaway
Free pose models run in a phone browser and track squats and deadlifts on almost every frame from a clean side view, but published validation shows joint-angle errors anywhere from about 3 degrees to about 30 degrees depending on camera view, joint plane and occlusion, and no study found validates single-camera MediaPipe against motion capture specifically for loaded barbell lifts. That supports rep counting, depth/ROM checks and coarse cues - not trustworthy "your form is safe" judgements, and not frontal-plane measures such as knee valgus.

### Cited Findings
**Availability, licence, browser**
- MediaPipe Pose Landmarker runs in the browser via the `@mediapipe/tasks-vision` NPM package; the official example uses `pose_landmarker_lite.task` with the GPU delegate. — [MediaPipe Pose Landmarker web guide](https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker/web_js)
- MoveNet has two variants - Lightning (latency-critical) and Thunder (higher accuracy) - and runs fully client-side in TensorFlow.js; Google states both run "faster than real time (30+ FPS) on most modern desktops, laptops, and phones". — [TensorFlow blog, MoveNet](https://blog.tensorflow.org/2021/05/next-generation-pose-detection-with-movenet-and-tensorflowjs.html)
- BlazePose is available through TensorFlow.js / MediaPipe runtimes with published per-device benchmarks (iPhone 11, Pixel 5 columns) and a live demo for measuring FPS on your own device. — [TensorFlow blog, BlazePose](https://blog.tensorflow.org/2021/05/high-fidelity-pose-tracking-with-mediapipe-blazepose-and-tfjs.html)
- Ultralytics YOLO (pose models YOLO26n/s/m/l/x-pose; YOLO26n-pose 2.9M params, 57.2 mAP pose 50-95 on COCO-Pose) is AGPL-3.0; the repo says to "Request an Enterprise License for commercial use" to avoid AGPL obligations. — [Ultralytics GitHub](https://github.com/ultralytics/ultralytics)

**Accuracy vs. reference systems**
- MediaPipe 2D reached ICC 0.85 against OptiTrack in a comparison of MediaPipe (2D and 3D), YOLOv8 Pose and a stereo camera; the ZED 2i stereo camera was best among markerless systems (ICC 0.92 multi-camera, 0.88 single stereo). Movements tested were not confirmed as lifts. — [Reliability assessment of markerless technologies, PMC12833419](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12833419/)
- Single-camera BlazePose Heavy for knee flexion: overestimated clinical flexion by +6.17 and +6.43 degrees; for single-leg squat RMSE ranged from 2.9 to 13.6 degrees across joint angles; agreement depended on task, angle and detection quality (reference was goniometer/Kinovea, not Vicon). — [BlazePose knee validation, PMC13730411](https://pmc.ncbi.nlm.nih.gov/articles/PMC13730411)
- A three-camera MediaPipe Pose setup vs Vicon during deep squat and in-line lunge (six healthy adults) gave mean segment-orientation error 9.6 degrees and overall angle error 6.4 degrees; landmark visibility and systematic offsets affected agreement. — [Multi-view markerless evaluation, Sensors (URL attribution from a search summary; verify)](https://doi.org/10.3390/s26216773)
- Gait systematic review: BlazePose accuracy is inconsistent - one study reported joint errors around 30 degrees, another MAE under 3 degrees. — [Gait & Posture systematic review](https://www.sciencedirect.com/science/article/pii/S0966636225001791)
- Frontal-plane knee valgus is poorly measured: MediaPipe valgus was significantly higher than 3D motion analysis with an error range of 18.83-19.68 degrees in single-leg drop landing. — [Knee valgus validity study, Heliyon](https://www.sciencedirect.com/science/article/pii/S2405844024123699)
- 2D pose estimation "is suitable for joint angle predictions in planar movements, however this requires precise camera placement and limits the angles that can be analyzed". — [Exercise quantification from single-camera 3D pose, PMC10951609](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10951609/)

**Barbell-lift-specific evidence**
- BlazePose on squat, bench press and deadlift videos (2026 preprint): usable-frame rates about 99.7% (squat) and 99.0% (deadlift); squat trajectories agreed strongly with a reference repetition under sagittal viewing; camera viewpoint was "the strongest practical constraint"; 2D joint angles are highly sensitive to perspective distortion; viewpoint sensitivity and occlusion remain open limitations. Authors call it a feasibility study, not a validated biomechanical assessment system. — [Markerless Pose Estimation for Resistance Training Technique Assessment, arXiv 2608.24384](https://arxiv.org/pdf/2608.24384)
- OpenCap (multi-phone markerless) vs marker-based capture in loaded barbell squats (21 participants, 60% and 70% 1RM): author concludes markerless accuracy "needs further improvements" before replacing gold-standard systems in high-precision sport science. — [University of Vienna thesis](https://utheses-gateway.univie.ac.at/api/document/get/file/79741)
- Monocular pose estimation "remains fundamentally constrained by depth ambiguity" (markerless occupational lifting study). — [PMC12317789](https://pmc.ncbi.nlm.nih.gov/articles/PMC12317789/)
- A Stanford CS231n project attempted automated powerlifting judging through keypoint detection (student project, not peer-reviewed). — [CS231n 2024 paper](https://cs231n.stanford.edu/2024/papers/automating-powerlifting-judging-through-keypoint-detection.pdf)
- Mini-review of commercial vision sensors and AI pose frameworks for sport and exercise (overview of the field). — [PMC12378739](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12378739/)

### Inferences
- Realistic for a $0 solo build: rep counting, tempo/time-under-tension, range-of-motion and squat-depth estimation from a side-on phone, set auto-logging, and "relative to your own previous reps" comparisons. All inference can stay on-device, which also removes video upload cost and most privacy exposure.
- Not realistic to claim: injury-risk or "correct form" scoring, knee valgus/cave detection from a front view, lumbar flexion ("butt wink", rounded back) - the spine is not modelled by these 17-33 keypoint skeletons and frontal-plane errors approach 20 degrees.
- Failure cases to design around: plates occluding the hip/knee from a pure side view, rack uprights, bench press (lifter supine and partially hidden - notably the 2026 preprint reports usable-frame rates only for squat and deadlift), multiple people in frame, low gym lighting, phone placed too low or off-axis. The app must coach camera placement before it coaches the lift.
- Licence choice matters: MediaPipe and MoveNet are the commercially safe defaults; YOLO-pose weights/code under AGPL-3.0 would force open-sourcing a networked app or buying an enterprise licence.
- A 6-10 degree angle error is comparable to the difference between "parallel" and "above parallel" in a squat, so depth calls near the threshold should be reported with uncertainty rather than as pass/fail.

### Gaps
- No peer-reviewed study was found that validates **single-camera MediaPipe/BlazePose against marker-based motion capture for loaded barbell squat, bench or deadlift**. This is a real evidence gap, not just a search miss - multiple targeted searches returned only feasibility work.
- No published study quantifying error caused specifically by weight-plate occlusion was found.
- No measured mobile-browser FPS figures for MediaPipe Pose Landmarker / MoveNet on current phones were retrieved (vendor "30+ FPS" claim is from 2021).
- MoveNet and MediaPipe model licences (believed Apache 2.0) were not confirmed from a model card in this session.
- Apple Vision body-pose APIs (2D/3D body pose requests): no source retrieved; they are native-only (not usable from a PWA) and require the Apple developer path - unverified here.

---

## 4. Barbell velocity tracking (VBT) from a phone camera

### Takeaway
Camera-based VBT is technically proven and several commercial phone apps exist, but independent validation shows they are generally less accurate than a linear transducer (one app, Qwik VBT, performed best; Metric VBT showed poor-to-moderate agreement with Vicon), and the open-source implementations are small proof-of-concept desktop Python projects that need a coloured marker or ArUco tag. There is no maintained open-source, phone/browser-native VBT library.

### Cited Findings
**Validation of commercial apps**
- PLOS ONE 2024 (Renner, Mitter & Baca): 20 competitive powerlifters (14 male, 6 female), squat, bench and deadlift, three apps (Qwik VBT, Metric VBT, MyLift) and one linear transducer (RepOne) vs Vicon 3D motion capture. Metric VBT and MyLift "failed to deliver a level of validity comparable to RO" (SMB -0.28 to 0.14, RMSE 0.04-0.14 m/s), except Metric VBT in the bench press (SMB 0.07, RMSE 0.04 m/s). Qwik VBT delivered the best app results. — [Concurrent validity of novel smartphone-based apps, PMC11575817](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11575817/)
- Rep detection in the same study, per the vendor's summary: RepOne and Qwik VBT had zero missed or ghost reps; MyLift missed ~2% of squat and deadlift reps but 84% of bench press reps. — [Metric.coach summary (secondary, vendor)](https://www.metric.coach/articles/concurrent-validity-of-novel-smartphone-based-apps-monitoring-barbell-velocity-in-powerlifting-exercises)
- PeerJ 2024 (Trowell et al.): Metric VBT (v0.6.0) showed "poor to moderate agreement with the Vicon system for measuring mean velocity", with proportional bias that increased as rep velocity increased; camera angle effects on bias were tested. — [Validation of a commercially available mobile application for VBT, PeerJ](https://peerj.com/articles/17789)
- Systematic review: smartphone apps show lower validity and reliability than gold-standard devices, varying by app, exercise and load. — [Systematic review, PMC8070051](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8070051/)
- Known error sources: barbell tilt, camera distortion, movement in the coronal plane, limited resolution/FPS for plate-based scaling, and "ghost repetitions" when unracking is counted as a rep. — [PMC11575817](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11575817/)
- My Jump Lab (AI-based app): a Sheffield Hallam study supports its real-time barbell velocity measurement in the bench press. — [Thompson et al., SHU repository](https://shura.shu.ac.uk/32150/3/Thompson-TheValiditySmartphone%28AM%29.pdf)

**Free / open implementations**
- `kostecky/VBT-Barbell-Tracker`: Python 3.7 + OpenCV; detects a solid lime-green circle on the bar end, using its known diameter (author's is 50 mm, called "essential") for pixel-to-mm scale; webcam or RTSP IP camera; reports reps, displacement, concentric average velocity, a 0.5-0.75 m/s zone and 20% velocity-loss cutoff with audio cue. Licence CC0-1.0. Described as a proof of concept; 86 stars, 33 commits; author notes CNN detection was too slow on CPU and several OpenCV trackers unreliable; no accuracy figures given. — [GitHub](https://github.com/kostecky/VBT-Barbell-Tracker)
- `dw2kim/BarbellTrackingCode` ("Raise The Bar"): Python video-based bar path and velocity tracker reporting average concentric velocity, peak velocity, displacement and bar path with Dash/Plotly charts. — [GitHub](https://github.com/dw2kim/BarbellTrackingCode)
- A fork uses an ArUco tag for tracking and recommends filming at 60 FPS from the side. — [NeythonLecStreitz/BarbellTrackingCode](https://github.com/NeythonLecStreitz/BarbellTrackingCode)
- `BarTrace`: CNN with YOLO final layers trained from image-processing labels (also on MathWorks File Exchange). — [GitHub](https://github.com/DaveBergstein/BarTrace)
- `ctsc/FormCheck`: tracks the bar via proxy landmarks (wrist/shoulder) from pose estimation and scores path straightness and rep velocity. — [GitHub](https://github.com/ctsc/FormCheck)
- Roboflow Universe hosts barbell / bar-path detection datasets usable to train a detector (e.g. an Olympic weightlifting tracking dataset). — [Roboflow Universe](https://universe.roboflow.com/bar-path/olympic-weightlifting-tracking-jjni3/model/6)
- Research: a single-camera framework for snatch trajectory that corrects perspective distortion and localises the bar with a YOLO-based detector plus 2D trackers. — [Sacred Heart University repository](https://digitalcommons.sacredheart.edu/pthms_exscifac/97)
- Pilot: a Python computer-vision app vs Vicon in back squats (one subject) judged a feasible low-cost method. — [ISBS proceedings](https://commons.nmu.edu/isbs/vol40/iss1/2)

### Inferences
- The physics is favourable: a 45 cm / 450 mm bumper or standard plate is a known-size circular target for pixel-to-metre calibration, and bar motion is nearly vertical in the image plane from a side view, so a browser implementation (plate/end-cap detection with a small detector or Hough circles, plus per-frame tracking at 30-60 FPS) is plausible for a solo developer.
- But the validated commercial apps with full engineering teams still miss the accuracy of a ~$300 linear transducer, so a solo build should target "consistent within-session velocity-loss tracking" (relative change, same camera position) rather than absolute m/s accuracy or 1RM prediction.
- The white space is clear: no open-source, phone-native (PWA or app), marker-free VBT with published accuracy exists. It is also the hardest item in this document to do well - phone browser frame timing (variable frame intervals, 30 FPS cap on many devices via `getUserMedia`) directly limits velocity accuracy on fast lifts.
- Detector licences repeat the YOLO/AGPL trap from section 3.

### Gaps
- Exact per-lift bias and limits-of-agreement values for Qwik VBT from the PLOS ONE paper were not retrieved (full text not accessible in this session; doi:10.1371/journal.pone.0313919).
- Licences and maintenance status of `dw2kim/BarbellTrackingCode`, `BarTrace` and `FormCheck` were not checked.
- No accuracy validation of any *open-source* camera VBT implementation was found beyond the one-subject pilot.
- Whether any current open project runs VBT fully in a mobile browser was not established.

---

## 5. Maps and places: OpenStreetMap gyms and outdoor gyms, Overpass limits, existing datasets

### Takeaway
OSM has a dedicated, well-defined tagging scheme for outdoor gyms (`leisure=fitness_station`, optionally `sport=calisthenics`, with per-equipment `fitness_station=*` nodes) and the data is free under ODbL, but the public Overpass API is a shared courtesy service - roughly 10,000 requests and 1 GB per day per *application* (all your users combined), and "divide by 100" for regular use - so a live app must use pre-extracted, statically hosted data rather than querying Overpass from each client.

### Cited Findings
- Tag definition: `leisure=fitness_station` is an outdoor facility for fitness exercises (fitness station, outdoor gym, calisthenics park, trim trail); it is often paired with `sport=calisthenics`. — [OSM wiki, Tag:leisure=fitness_station](https://wiki.openstreetmap.org/wiki/Tag:leisure=fitness%20station?uselang=en); [OSM wiki, Tag:sport=calisthenics](https://wiki.openstreetmap.org/wiki/Tag:sport%3Dcalisthenics)
- Individual equipment should be mapped as separate nodes with `fitness_station=<equipment_type>` (e.g. bars, rings), which allows equipment-level filtering where mappers have done it. — [OSM wiki, Key:fitness_station](https://wiki.openstreetmap.org/wiki/Key:fitness_station)
- A legacy/alternative tag `amenity=exercise_point` also exists, so queries should include it. — [OSM wiki, Tag:amenity=exercise_point](https://wiki.openstreetmap.org/wiki/Tag:amenity=exercise_point)
- Overpass public instance: users are expected to send at most about 10,000 requests per day and keep download volume below about 1 GB per day. — [Overpass API manual](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html)
- For something that uses Overpass regularly, the wiki says to divide those numbers by 100 (i.e. fewer than ~100 queries and ~10 MB per day is fine); limits count toward the application as a whole. — [OSM wiki, Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- Usage counts toward the sum of requests made by all of an app's users; the public instance has had prolonged performance problems discussed in a long 2025-2026 community thread. — [OSM community: Overpass API performance issues](https://community.openstreetmap.org/t/overpass-api-performance-issues/140598)
- For higher demand the manual directs you to run your own instance. — [Overpass API manual](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html)
- An older wiki copy lists under 5 GB/day, conflicting with the current 1 GB figure. — [OSM wiki, Overpass API (alt copy)](https://www.openstreetmap.org/wiki/Overpass_API)
- Existing dedicated dataset: calibase.org describes itself as a community-verified database of outdoor calisthenics / street workout parks and lists 7,841 parks. — [calibase.org](https://calibase.org/parks/?page=125)
- Some governments publish outdoor-gym open data (example: a UK "Outdoor Gyms in parks" dataset). — [data.gov.uk CKAN](https://ckan.publishing.service.gov.uk/dataset/outdoor-gyms2/resource/df90f480-48b6-4851-baef-5d32bf01b06a)
- Competing consumer apps already exist (e.g. "Calisthenics Park Finder" on the App Store; "Outdoor Gyms" on Product Hunt). — [App Store](https://apps.apple.com/app/id6758697732); [Product Hunt](https://www.producthunt.com/p/outdoorgyms/outdoor-gyms)

### Inferences
- $0 architecture for a gym/outdoor-gym finder: run one Overpass (or planet-extract) job on a schedule in a free CI runner, write the result as static GeoJSON/PMTiles, and serve it from a static host. Clients never touch Overpass. A global set of fitness stations is small enough for this.
- OSM's weakness for *indoor* gyms is attributes, not locations: `leisure=fitness_centre` points exist, but equipment lists, opening hours, prices and day-pass availability are rarely tagged - which is the data lifters actually want, and what would need user contribution.
- ODbL applies: attribution is required, and a derived database you publish (e.g. OSM merged with user edits) must be shared alike. Writing user corrections back to OSM is the cleanest route.
- Coverage of outdoor gyms in OSM is strongest where mapping communities are densest (Europe); it will be patchy in much of Asia, Africa and Latin America.

### Gaps
- Global object counts for `leisure=fitness_station` and `leisure=fitness_centre` could not be retrieved (taginfo.openstreetmap.org was not reachable from this session).
- calisthenics-parks.com (named in the brief): no API, dataset size or licence information was found; whether its data may be reused is unknown. The same is true of calibase.org's licence/API.
- No measured completeness study of OSM gym / outdoor-gym coverage by region was found.
- Free map-tile options and their limits (OSM tile usage policy, Protomaps/PMTiles, MapLibre, MapTiler/Stadia free tiers) were not researched.

---

## 6. Wearable and health data access for a free indie app

### Takeaway
Apple HealthKit and Android Health Connect are free but native-only (no web/PWA access), and cloud wearable APIs are either gated behind business approval (Garmin), capped at 10 users until an approval that developers report can take months (Whoop, Oura), or being shut down (Google Fit REST API with no replacement; legacy Fitbit Web API being turned off around late 2026). A PWA-only strength app realistically gets no wearable data.

### Cited Findings
- Google Fit: Google states the Fit APIs will be shut down in 2026; "There is no alternative to the Fit REST API"; developers are told to migrate to the Android Health APIs (Health Connect), which are on-device Android APIs. — [Google Fit migration FAQ](https://developer.android.com/health-and-fitness/guides/health-connect/migrate/migration-faq); [Fit migration guide](https://developer.android.com/health-and-fitness/health-connect/migration/fit)
- Fitbit: "Support for the legacy Fitbit Web API ends on September 30, 2026"; Google pages give conflicting turn-off dates for the API and OAuth endpoints (30 October 2026 vs 2 November 2026). A new "Google Health API" is the successor. — [Fitbit developer site](https://dev.fitbit.com/build/); [About the Google Health API](https://developers.google.com/health/about)
- Garmin: the Connect Developer Program has a Starter tier (push-only delivery, no historical data, up to 1,000 connected users) and Enterprise (ping/pull, historical data, unlimited users) by request. — [Garmin Connect Developer API](https://developerportal.garmin.com/developer-programs/connect-developer-api)
- Garmin Health API requires a legal entity and programme approval; it is not self-serve. — [Open Wearables Garmin guide (secondary)](https://openwearables.io/docs/providers/garmin-api-integration)
- Garmin cost is disputed: one blog claims a one-time $5,000 administrative fee for production Health API access; another says no licence fees today. — [techdepot.blog (secondary, unverified)](https://techdepot.blog/garmin-api-access-guide); contradicted by [nirmitee.io guide (secondary)](https://nirmitee.io/blog/garmin-api-integration-guide/)
- Whoop: development access is limited to 10 WHOOP members until the app is approved; many developers report submissions unanswered for 60+ days or longer. — [Whoop community thread](https://www.community.whoop.com/t/no-response-on-api-app-approval-to-raise-the-10-user-limit/15246); [another thread](https://www.community.whoop.com/t/app-approval-10-user-limit-submitted-jun-22-and-again-jul-29-no-response-in-64-days-soluno/16008)
- Whoop API access is currently provided without a usage charge, though WHOOP reserves the right to introduce charges. — [Whoop API terms of use](https://developer.whoop.com/api-terms-of-use/)
- Oura: applications are limited to ten users before requiring Oura approval; API access is described as free for personal and commercial apps; an agreement effective 8 June 2026 restricts AI processing, downstream access and monetisation. — [Terra blog on Oura API (secondary)](https://tryterra.co/blog/oura-api-ai-apps-access-permissions-commercial-restrictions)

### Inferences
- Reading HealthKit requires a native iOS app, hence the Apple Developer Program fee, App Store review and Apple's health-data rules; Health Connect requires a native Android app plus Google Play's health-permissions declaration. Neither is reachable from a browser, so "PWA + wearable sync" is a contradiction for anything except OAuth cloud APIs.
- OAuth cloud APIs (Whoop, Oura, Garmin, Google Health) need a server-side token exchange with a client secret, so they also force a backend - small enough for a free serverless tier, but it moves health data through your server and triggers the privacy obligations in section 9.
- The 10-user cap makes Whoop/Oura integrations fine for a personal tool and effectively blocked for a public launch until approval. Aggregators (Terra, Thryve, etc.) exist precisely because of this friction and are paid.
- Oura's 2026 AI-processing restriction means "pipe recovery scores into an LLM coach" may breach terms even if technically possible.
- The practical $0 substitutes: manual entry, file import (user-exported Apple Health XML, Garmin/Strava FIT/GPX/CSV), and Web Bluetooth heart-rate straps on Android/desktop Chrome (not available in iOS Safari) - none verified in this session.

### Gaps
- No primary source was retrieved confirming HealthKit and Health Connect are native-only, the data types each exposes (workouts, heart rate, HRV, sleep), or Apple/Google review requirements for health permissions. Treated as established developer knowledge but unsourced here.
- Official Oura developer documentation and its user cap were not read directly (Terra is a vendor with an interest).
- Garmin's actual current fee policy is unresolved between conflicting secondary sources.
- Strava API (limits, the 2024-2025 API agreement changes restricting AI/third-party display), Polar, Suunto, Samsung Health and Apple Watch workout APIs were not researched.
- The scope and access model of the new Google Health API (free? approval? data types?) were not retrieved.

---

## 7. Free hosting and backend tiers in 2026; app-store cost versus PWA; PWA limits on iOS

### Takeaway
A local-first PWA can run at $0 indefinitely on static hosting (Cloudflare Pages / GitHub Pages) with an optional free serverless backend (Cloudflare Workers 100,000 requests/day; Supabase 500 MB / 50,000 MAU; Firebase Spark 50,000 reads/day). The real costs are distribution friction - Google Play's 12-testers-for-14-days rule for new personal accounts and Apple's annual fee - and iOS PWA limits (install-to-home-screen required for push, no background sync, storage eviction risk).

### Cited Findings
**Static hosting**
- GitHub Pages: published sites may be no larger than 1 GB; soft bandwidth limit 100 GB/month; soft limit 10 builds/hour (not applied with a custom GitHub Actions workflow); 10-minute deployment timeout. It "is not intended for or allowed to be used as a free web-hosting service to run your online business, e-commerce site, or any other website that is primarily directed at either facilitating commercial transactions or providing commercial software as a service (SaaS)". — [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- Cloudflare Pages Free: 500 builds/month, 20-minute build timeout, up to 20,000 files per site, 25 MiB max single asset, 100 projects per account. — [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits)
- Cloudflare: requests to static assets are free and unlimited; pricing page states no additional charges for egress/bandwidth. — [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/index.md)
- Vercel Hobby is restricted to non-commercial, personal use; all commercial usage requires Pro or Enterprise; when Hobby limits are exceeded you wait until 30 days have passed. — [Vercel Hobby plan docs](https://vercel.com/docs/plans/hobby); [Vercel fair use guidelines](https://vercel.com/docs/limits/fair-use-guidelines)
- Vercel staff guidance in the community forum: once you charge or intend to charge users, move to Pro. — [Vercel community thread](https://community.vercel.com/t/can-i-use-vercel-hobby-for-private-saas-development-before-launch/51006)

**Backend / serverless**
- Cloudflare Workers Free: 100,000 requests/day (resets midnight UTC; Error 1027 when exceeded), 10 ms CPU time per request, 128 MB memory, 50 subrequests per request. — [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/index.md)
- Workers KV Free: 100,000 reads/day and 1,000 writes/day; Workers Builds Free: 3,000 build minutes/month; Hyperdrive Free: 100,000 queries/day. — [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/index.md)
- Supabase Free (checked 10 Sept 2026 per search extract of the pricing page): 0.5 GB database, 1 GB file storage, 5 GB egress, 50,000 monthly active users, two active projects. — [Supabase pricing](https://supabase.com/docs/pricing)
- Supabase free projects pause after 7 days of inactivity. — [dev.to: Supabase free tier limits in 2026 (secondary)](https://dev.to/mahdi_benrhouma_fe1c6005/supabase-free-tier-limits-in-2026-what-you-actually-get-and-when-you-will-hit-them-4mhe)
- Supabase change: projects created after 30 May 2026 must add explicit Postgres grants for PostgREST access; existing free projects affected from 30 October 2026. — [Supabase free tier 2026 summary (secondary)](https://automationatlas.io/answers/supabase-free-tier-limits-2026/)
- An older 2025 article gives 10k MAU for Supabase free - outdated versus the 50,000 figure. — [UI Bakery (secondary, outdated)](https://uibakery.io/blog/supabase-pricing)
- Firebase Spark (no-cost): Firestore 50K reads/day, 20K writes/day, 1 GiB stored; Hosting storage 10 GB; Hosting outgoing bandwidth no-cost up to 10 GiB/month from 1 August 2025; Cloud Storage transfer 360 MB/day. Limits are per project. — [Firebase pricing](https://firebase.google.com/pricing)

**App-store distribution**
- Google Play: personal developer accounts created after 13 November 2023 must run a closed test with at least 12 testers opted in continuously for 14 days before applying for production access. — [Google Play Console help](https://support.google.com/googleplay/android-developer/answer/14151465)
- Organisation accounts are exempt from the 14-day testing requirement but need a D-U-N-S number (can take up to ~30 days). — [Choicely blog (secondary)](https://www.choicely.com/blog/google-play-12-tester-rule)
- Google Play Console registration is a one-time $25 fee. — [dev.to post on the 12-tester rule (secondary)](https://dev.to/theionproject/the-12-tester-rule-that-quietly-adds-two-weeks-to-your-first-google-play-launch-4bp3)

**PWA on iOS**
- Web push arrived in iOS 16.4 but only for web apps added to the Home Screen; it does not work from a Safari tab. — [MagicBell PWA iOS guide (secondary)](https://www.magicbell.com/blog/pwa-ios-limitations-safari-support-complete-guide)
- Background Sync and Periodic Background Sync are not available in iOS Safari. — [swoff docs: iOS Safari limitations (secondary)](https://swoff.netlify.app/docs/concepts/ios-safari-limitations)
- A seven-day cap on script-writable storage has applied in Safari since iOS 13.4, with least-recently-used eviction under storage pressure; some sources say installed Home Screen web apps are exempt, but a developer report describes storage cleared after 7 days. — [bswen: Safari PWA limitations on iOS, Mar 2026 (secondary)](https://docs.bswen.com/blog/2026-03-12-safari-pwa-limitations-ios); [Habr article (secondary)](https://habr.com/en/articles/989862)
- Storage quota claims conflict: one vendor guide says 50 MB; another says Safari 17 raised origin limits to around 60% of disk for Home Screen web apps and added the Persistent Storage API (reportedly tied to notification permission). — [MagicBell (secondary)](https://www.magicbell.com/blog/pwa-ios-limitations-safari-support-complete-guide); contradicted by [Monterail (secondary)](https://monterail.com/blog/pwa-for-apple-ios)
- EU: Apple planned to remove Home Screen web apps in the EU in iOS 17.4, then reversed on 1 March 2024 - Home Screen web apps "will continue to function as expected", but must use WebKit. A secondary source in 2026 still claims EU PWAs lost standalone/push support, which contradicts the reversal. — [MacRumors, 1 Mar 2024](https://www.macrumors.com/2024/03/01/apple-walks-back-decision-to-disable-eu-web-apps/); contradicted by [MagicBell (secondary)](https://www.magicbell.com/blog/pwa-ios-limitations-safari-support-complete-guide)

### Inferences
- **$0/month reference stack:** static PWA on Cloudflare Pages (commercial use allowed, effectively unmetered static bandwidth) + IndexedDB/OPFS local storage + optional Cloudflare Worker for the few things that need a secret (LLM key, OAuth exchange). GitHub Pages is fine for a free/open-source tool but its terms exclude running a SaaS business; Vercel Hobby excludes any commercial use.
- A workout logger is the ideal PWA workload: all core interaction is foreground, on-device and offline. The parts that suffer on iOS are exactly the gym-specific niceties - a rest timer that fires while the screen is locked or the app is backgrounded (JS timers are suspended; a local notification cannot be scheduled without push infrastructure), and keeping the screen awake.
- Storage eviction is the main data-loss risk for a local-only iOS PWA. Mitigations: require "Add to Home Screen", request persistent storage, and ship a one-tap export/import (JSON file) or optional sync. A logger with no export is not safe to rely on.
- Supabase's 7-day pause makes its free tier unsuitable for a low-traffic hobby app without a keep-alive ping; Cloudflare D1/KV or Firebase do not pause. Firebase's 50K reads/day is easy to burn through with chatty listeners - a local-first design that syncs deltas avoids that.
- Google Play's 12-tester rule is a real launch tax for a solo developer with no audience (two extra weeks plus recruiting testers); a PWA (optionally wrapped as a Trusted Web Activity later) avoids both store fees and that gate.
- Free-tier Worker CPU (10 ms) is enough for proxying and JSON work but not for server-side ML; pose/VBT must stay on-device.

### Gaps
- Apple Developer Program price ($99/year per the brief) and fee-waiver rules were not verified against an Apple source in this session.
- Cloudflare D1, R2 and Durable Objects free allowances were not retrieved; Cloudflare Pages free-plan bandwidth wording ("unlimited") was not confirmed on a limits page.
- Vercel Hobby numeric limits (bandwidth, function invocations) were not retrieved.
- No Apple/WebKit primary source was read for: the 7-day storage rule and whether installed web apps are exempt, current quotas, Wake Lock support, or background timer behaviour. All iOS PWA findings above are from secondary blogs and partly conflict.
- Current (2026) EU status of iOS Home Screen web apps was not confirmed beyond the March 2024 reversal.
- Hacker News / developer post-mortems of fitness apps shipped as PWAs were not located.

---

## 8. Cost of LLM features; on-device / in-browser options

### Takeaway
Small hosted models now cost on the order of $0.0003-$0.0005 per typical coaching request (about 1,500 tokens in, 500 out), so an LLM feature is "nearly free" at hobby scale but needs a server-side key proxy and a per-user cap; fully free in-browser options exist (Chrome's built-in Gemini Nano, WebLLM) but are effectively desktop-only today and cannot be the only path for a phone-first gym app.

### Cited Findings
- Anthropic first-party API prices per million tokens (reference table cached 3 Nov 2026): Claude Haiku 5.5 $0.10 input / $0.50 output for prompts up to 100K tokens ($0.50 / $2.50 beyond); Claude Haiku 4.5 $1.00 / $5.00; Claude Sonnet 5.5 $2.00 / $10.00. — [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing.md)
- Batch processing runs asynchronously at 50% cost. — [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing.md)
- GPT-5 nano is reported at about $0.05 input / $0.40 output per million tokens; Gemini 2.5 Flash-Lite at $0.10 / $0.40; Gemini 2.0 Flash-Lite at $0.075 / $0.30. — [the-rogue-marketing cheap LLM guide (secondary)](https://the-rogue-marketing.github.io/the-0-10-ai-models-guide-to-cheap-llm-apis/); [benchlm.ai pricing 2026 (secondary)](https://www.benchlm.ai/blog/posts/llm-pricing-2026)
- Google Gemini has a free API tier on most models, used for prototyping; limits change often and vary by region. — [tldl.io LLM pricing 2026 (secondary)](https://tldl.io/resources/llm-api-pricing-2026)
- Chrome built-in Prompt API (Gemini Nano): not supported on Chrome for Android, iOS, or non-Chromebook-Plus ChromeOS; desktop needs a GPU with more than 4 GB VRAM, or 16 GB RAM and 4+ CPU cores; at least 22 GB free disk on the Chrome profile volume; the model downloads on first use; readiness is checked with `LanguageModel.availability()`. — [Chrome Prompt API docs](https://developer.chrome.com/docs/ai/prompt-api)
- A third-party guide says the Prompt API is available on desktop Chrome as of version 148 (Windows, macOS, Linux, Chromebook Plus) and from Chrome 149 supports English, Spanish, Japanese, German and French. — [Chrome language model guide](https://developer.chrome.com/docs/modern-web-guidance/guides/built-in-ai/language-model)
- WebLLM: Apache-2.0, WebGPU-accelerated in-browser inference; supported small models include Llama-3.2-1B, Qwen2 0.5B/1.5B, Gemma-2B, Phi 1.5/2/3. — [WebLLM GitHub](https://github.com/mlc-ai/web-llm); [WebLLM paper, arXiv 2412.15803](https://arxiv.org/abs/2412.15803v1)
- Mobile WebGPU support claims conflict (one guide says WebGPU works in Chrome on Android 121+ but also that there is "no Android or iOS support"); a 2026 arXiv paper notes mobile WebGPU LLM benchmarking is still scarce. — [Pinggy guide (secondary, internally inconsistent)](https://pinggy.io/blog/run_llm_in_browser_webgpu/); [Llamas on the Web, arXiv 2605.20706](https://arxiv.org/html/2605.20706)

### Inferences
- Worked example (arithmetic on the prices above): one request of 1,500 input + 500 output tokens costs about $0.0004 on Claude Haiku 5.5, about $0.00035 on Gemini 2.5 Flash-Lite, about $0.00028 on GPT-5 nano, and about $0.004 on Claude Haiku 4.5. 1,000 active users making 30 requests a month is roughly $8-$12/month on the cheapest tier - close to, but not, $0. Prices for non-Anthropic models are from secondary roundups and must be re-checked.
- Most valuable strength-app "AI" features do not need an LLM at all: progression rules, plate maths, 1RM estimates, deload logic and plan generation from templates are deterministic. Reserve the LLM for natural-language log entry ("3x5 squat 100kg felt heavy"), plan explanation and Q&A - short, low-token calls.
- A hosted model requires a key that cannot ship in client code, so even a "static" app needs a Worker proxy with per-user rate limiting; alternatively use a bring-your-own-key setting for power users, which keeps the developer's cost at exactly $0.
- In-browser LLMs suit desktop progressive enhancement only: Gemini Nano excludes phones outright, and a 0.5-2B-parameter WebLLM download (hundreds of MB to >1 GB) on gym mobile data is a poor experience even where WebGPU works.
- Sending workout or body data to a hosted LLM makes the developer a controller/processor of that data (see section 9); on-device inference or BYO-key keeps it out of the developer's hands.

### Gaps
- OpenAI and Google official price pages were not read; non-Anthropic prices are from secondary aggregators that disagree with each other and mention model names that could not be verified.
- Gemini free-tier request limits (RPM/RPD) for 2026 were not retrieved.
- Apple on-device models (Foundation Models framework / Apple Intelligence) - availability, device requirements, native-only status - were not researched; no source.
- WebLLM model download sizes/VRAM needs and verified iOS Safari / Android Chrome WebGPU status were not obtained.
- Free inference tiers from other providers (Groq, Cloudflare Workers AI, OpenRouter free models) were not researched.

---

## 9. Privacy law basics for health/fitness data, and how local-only storage avoids most of it

### Takeaway
Fitness and workout data can be "data concerning health" (GDPR special category, usually needing explicit consent) and is squarely "consumer health data" under Washington's My Health My Data Act, which has no small-business exemption and a private right of action. A local-only app in which the developer never receives the data sidesteps most of these duties - but only as long as there is truly no sync, analytics, crash reporting or LLM call carrying that data.

### Cited Findings
**GDPR**
- Data concerning health is a special category; processing is prohibited unless an Article 9(2) condition applies. Classification does not depend on source: "whether it comes from a physician, a hospital, a medical device, or a fitness app makes no difference". — [Thomas Helbing GDPR hub: Data concerning health, Art. 4(15)](https://www.thomashelbing.com/en/wissen/dsgvo-hub/begriffe-und-definitionen/1.2.15-gesundheitsdaten)
- Fitness/wearable data processed in a health-relevant context can qualify as health data even without a medical purpose. — [Thryve: Is wearable data special category data under GDPR? (secondary, vendor)](https://www.thryve.health/blog/wearable-data-special-category-gdpr)
- Most digital health apps rely on explicit consent under Article 9(2)(a). — [Mason Hayes & Curran: GDPR and digital health](https://mhc.ie/latest/insights/gdpr-and-digital-health-is-your-software-fit-for-purpose)
- Law-firm discussion of how "health data" is defined and used. — [Taylor Wessing: Defining and using health data](https://www.taylorwessing.com/en/insights-and-events/insights/2022/01/defining-and-using-health-data)

**Washington My Health My Data Act (MHMDA) and other US state law**
- Applies to entities that conduct business in Washington or target products/services to Washington consumers and determine the purpose and means of collecting consumer health data. — [Orrick: First lawsuit filed under MHMDA](https://www.orrick.com/en/Insights/2025/02/First-Lawsuit-Filed-Under-Washingtons-My-Health-My-Data-Act)
- No size exemption: "small business" (a regulated entity handling consumer health data of fewer than 100,000 consumers a year) is only a later compliance date - 30 June 2024 versus 31 March 2024 - and all regulated-entity obligations apply. The law "will impact companies of all sizes ... from startups to technology giants". — [Ballard Spahr alert](https://www.ballardspahr.com/insights/alerts-and-articles/2024/lp/navigating-privacy-compliance-will-your-business-be-subject-to-washingtons-my-health-my-data-act); [WA House bill report](https://lawfilesext.leg.wa.gov/Biennium/2023-24/Htm/Bill%20Reports/House/1155-S.E%20HBR%20PL%2023.htm)
- "Consumer health data" can include data on nutrition, personal habits, wellness, fitness and general activity level; examples of covered businesses include a seller of a wearable fitness product and a fitness studio that tracks individuals' fitness progress. — [Kelley Drye: MHMDA overview](https://s3.amazonaws.com/cdn.kelleydrye.com/content/uploads/pdf-snapshots/my-health-my-data-washingtons-health-data-privacy-revolution-20230914223318.pdf); [Holland & Knight](https://hklaw.com/en/insights/publications/2023/05/washington-state-imposes-far-reaching-privacy-obligations)
- Private right of action: a violation is an unfair or deceptive act under the Washington Consumer Protection Act; consumers can sue for actual damages and attorney's fees; it reaches any violation, not only data breaches (unlike the CCPA); no statutory damages. — [BakerHostetler: Examining the private right of action](https://www.bakerlaw.com/insights/examining-the-private-right-of-action-in-washingtons-my-health-my-data-act)
- First suit under the Act was filed 10 February 2025 (a class action against Amazon). — [Orrick](https://www.orrick.com/en/Insights/2025/02/First-Lawsuit-Filed-Under-Washingtons-My-Health-My-Data-Act)
- Similar state activity: Nevada passed SB 370; New York's Health Information Privacy Act (S. 929) was vetoed on 19 December 2025; Vermont introduced a comparable bill in 2026. — [Epstein Becker Green](https://www.ebglaw.com/health-law-advisor/new-yorks-health-information-privacy-act-poised-to-become-the-latest-in-a-growing-trend-of-state-data-privacy-laws); [Vermont S.74 as introduced](https://legislature.vermont.gov/Documents/2026/Docs/BILLS/S-0074/S-0074%20As%20Introduced.pdf)
- EFF commentary on building on MHMDA (advocacy perspective). — [EFF, June 2025](https://www.eff.org/deeplinks/2025/06/how-build-washingtons-my-health-my-data-act)

### Inferences
- Local-only logic (not sourced to a regulator in this session): GDPR obligations attach to a *controller* that determines purposes and means of processing, and MHMDA to an entity that "collects" consumer health data. If workout, body-weight and nutrition data never leave the user's device, the developer neither processes nor collects it, so consent flows, DPIAs, data-subject-request handling, a separate consumer-health-data privacy policy and breach notification largely fall away. This is the single biggest compliance saving available to a solo developer and it aligns with the $0 architecture.
- The exemption is fragile. Any of these re-creates the obligations: cloud sync or accounts, third-party analytics/crash SDKs that capture event payloads, sending logs or video frames to a hosted LLM, server-side pose analysis, wearable OAuth integrations (data transits your server), or web push tied to identifiable health events. Each should be opt-in, minimal and clearly disclosed - or left out.
- MHMDA's reach by "targeting" Washington consumers plus its private right of action means a free global app with a backend is exposed even with zero revenue; a US state-by-state patchwork is growing, so "collect nothing" scales better than per-jurisdiction compliance.
- Even a local-only app still needs: an honest privacy notice saying data stays on-device, store privacy labels if distributed through app stores, and attention to hosting logs (IP addresses are personal data under GDPR).
- Camera-based features (form check, VBT) are best kept strictly on-device; uploading gym video adds bystander-privacy and biometric-adjacent concerns on top of health data.

### Gaps
- No regulator or EDPB source was retrieved confirming that a developer of a purely local app is not a controller, or how the GDPR household exemption (Art. 2(2)(c)) applies; the local-only reasoning above is an inference and should be checked with a lawyer or against EDPB guidance.
- Whether plain strength-training logs (sets, reps, weights) always count as "data concerning health" under GDPR is contested and context-dependent; no authoritative ruling specific to workout logs was found.
- FTC Health Breach Notification Rule (its 2024 amendments explicitly cover health apps) and Nevada SB 370 details were not retrieved.
- Non-US/EU regimes (UK GDPR, Brazil LGPD, India DPDP Act, Australia Privacy Act, Canada PIPEDA) and children's-data rules (COPPA, GDPR Art. 8) were not researched despite the global scope.
- Apple App Store and Google Play health-data policies (required disclosures, restrictions on health data use for advertising) were not retrieved.
