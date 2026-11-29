# Free, open-source, offline-first and self-built fitness trackers (calories + weekly plan + strength logging), as of 29 November 2026

Reading notes for the report writer:

- Everything below was retrieved on 2026-11-29. Star counts and versions are as shown that day.
- "(page)" means the fact was read from the page itself. "(search summary)" means the page could not be fetched in this session and the fact comes from a search-result extract only; treat those as less certain.
- These hosts were not reachable in this session, so nothing from them was read directly: codeberg.org, gov.uk, caniuse.com, developer.mozilla.org, openfoodfacts.org (all subdomains), news.ycombinator.com, dev.to, yougov.com, platelens.app. github.com and raw.githubusercontent.com worked.
- GitHub release pages show day and month only. Where a year is given below it is an inference and is marked as such.
- "The user's app" means the app in the brief: a no-backend PWA, data in the browser, file export, calories and protein against daily targets, a weekly plan of routines, and per-set weight and reps logging with last-session numbers, rest timer, PRs and charts.
- Earlier notes already cover wger licensing and API limits, USDA FoodData Central terms, Open Food Facts global size and rate limits, free hosting tiers and iOS PWA limits: `/home/user/-/research_notes/Gym fitness project gaps/build_feasibility.md` (sections 2 and the PWA/hosting section) and `competitive_landscape.md` (open-source section). They are not repeated here except where a newer figure conflicts.

## 1. Which free or open-source projects cover nutrition and strength logging?

### Takeaway
The named projects split cleanly into nutrition-only (OpenNutriTracker, Energize, Waistline), strength-only (Liftosaur, LiftLog, Flex/Flexify, Massive, GymRoutines, FitNotes, openGym, workout.cool) and body-weight-only (openScale); only server-based projects cover both sides (wger, Lyftr, and the source-available SparkyFitness). None of the named Android or iOS apps is a browser PWA except Liftosaur and openGym.

### Cited Findings

**Projects that cover both nutrition and strength**

| Project | Covers | Platforms | Licence | Activity (29 Nov 2026) | What it lacks against the user's app |
|---|---|---|---|---|---|
| wger | Routines with automatic progression rules, calorie logging from Open Food Facts, body weight and measurements, photo gallery, exercise wiki, REST API, multi-user | Self-hosted server (Docker) or hosted at wger.de; Android, iOS, F-Droid, Flathub apps | AGPL-3.0-or-later (code) | 7.3k stars, 1.1k forks; latest release 2.7 dated 3 Sep, 2.6 dated 17 Jun, 2.5 dated 15 Apr (year not shown on page; 2026 inferred) | Needs a server and an account; the mobile app "will need a backend". Not a no-backend PWA |
| Lyftr | 800+ exercise library, programme builder, set-by-set logging with rest timer, "Gym Mode", personal bests and per-exercise weight chart, calories and macros against own targets, food search and barcode scan (Open Food Facts), bodyweight log | Self-hosted web app (Docker; Go + SQLite API, Expo/React Native web front end); Android APK; iOS "blocked on an Apple Developer account" | MIT | 379 stars, 37 forks; only prereleases, v0.1.0-beta.9 named as the tag to pin | Needs your own server and a local login. README: "Beta... expect rough edges and frequent updates". Weekly plan, offline use and export are not mentioned; README says data is one SQLite file so there is "nothing to export" |
| SparkyFitness | Nutrition (Open Food Facts, USDA FoodData Central, Nutritionix, FatSecret), exercise tracking, charts and reports, sync with Apple Health, Health Connect, Garmin, Fitbit, Oura, Withings; optional AI chat | Self-hosted server + web front end; native iOS and Android apps; Apple Watch and Wear OS companions | "source-available, not open source"; commercial use needs permission | 6.9k stars, 494 forks | Not open source. Needs Docker, a database and login. README does not mention sets/reps logging, weekly plans, rest timer, PRs or offline mode. README warns "Breaking changes may occur between releases" |

Sources: wger — [GitHub README](https://github.com/wger-project/wger) (page), [releases](https://github.com/wger-project/wger/releases) (page), [mobile app repo](https://github.com/wger-project/flutter) (page). Lyftr — [GitHub README](https://github.com/cawlumm/lyftr) (page). SparkyFitness — [GitHub README](https://github.com/CodeWithCJ/SparkyFitness) (page).

- wger 2.6 added "offline mode to the mobile app, with local storage that syncs when the connection returns"; 2.7 added Apple Health and Health Connect body-metric sync and one-rep-max as a calculated measurement, with breaking API changes for self-hosters. — [wger releases](https://github.com/wger-project/wger/releases) (page)
- The wger mobile app repo has 1.0k stars, is AGPL-3.0-or-later "with an app store exception", and its README says "You will need a backend for this". — [wger-project/flutter](https://github.com/wger-project/flutter) (page)
- F-Droid lists the wger Android app at version 2.1.1 dated 2026-10-05. — [F-Droid: de.wger.flutter](https://f-droid.org/en/packages/de.wger.flutter/) (search summary)

**Nutrition-only projects**

| Project | Covers | Platforms | Licence | Activity (29 Nov 2026) | What it lacks |
|---|---|---|---|---|---|
| OpenNutriTracker | Calorie, macro and micronutrient diary; barcode scan plus manual barcode entry; meals and recipes; weight trend; water and fasting timers; activities from a catalogue with kcal; JSON and CSV export, JSON import, QR sharing | Android, iOS (no web) | GPL-3.0 | 3.1k stars, 434 forks; v2.7.0 dated 9 Nov, v2.6.0 30 Oct, v2.5.0 23 Oct (year not shown; 2026 inferred) | No sets, reps or weights. Food search goes through a Supabase backend, so it is not fully offline |
| Waistline | Food diary, local food list, barcode scan, Open Food Facts and USDA search, statistics, import/export backup | Android 5.0+ (Cordova + Framework7) | GPLv3 | 762 stars, 95 forks; 3.11.1 and 3.11.0 dated 15 Aug, 3.10.1 dated 23 Feb (year not shown) | No workout logging; Android only |
| Energize | Calories, macro- and micronutrients; search by name or barcode scan; Open Food Facts, Swiss Food Composition Database, USDA FoodData Central; encrypted backups, local or WebDAV | Android (F-Droid, IzzyOnDroid, Obtainium) | AGPL-3.0-only per IzzyOnDroid | Version 0.13.6 dated 2026-07-31 on one F-Droid locale page (English page shows 0.13.4, Oct 2025). Stars: not found (Codeberg unreachable) | No workout logging; Android only |

Sources: OpenNutriTracker — [GitHub README](https://github.com/simonoppowa/OpenNutriTracker) (page), [releases](https://github.com/simonoppowa/OpenNutriTracker/releases) (page). Waistline — [GitHub README](https://github.com/davidhealey/waistline) (page), [releases](https://github.com/davidhealey/waistline/releases) (page). Energize — [F-Droid listing](https://f-droid.org/en/packages/com.flasskamp.energize) and [Codeberg repo](https://codeberg.org/epinez/energize) (both search summary).

- OpenNutriTracker states "No account, no sign-in, no analytics, no ads", stores the diary in local AES-256-encrypted Hive boxes, and uses Open Food Facts, USDA FoodData Central (CC0) and the German BLS (CC BY 4.0). — [OpenNutriTracker README](https://github.com/simonoppowa/OpenNutriTracker) (page)
- Waistline's 3.11.0 release added a dietary filter for Open Food Facts search, arbitrary date ranges and a moving average on the statistics chart, and sync with intervals.icu. — [Waistline releases](https://github.com/davidhealey/waistline/releases) (page)

**Strength-only projects**

| Project | Covers | Platforms | Licence | Activity (29 Nov 2026) | What it lacks |
|---|---|---|---|---|---|
| Liftosaur | Built-in programmes (5/3/1, GZCLP), custom programmes in its Liftoscript language, history, plate calculator, rest timers, graphs, muscle map, bodyweight and measurements | PWA; Android and iOS as thin wrappers around the PWA | AGPL-3.0 | 792 stars, 134 forks, 3,735 commits | No nutrition. Cloud save needs an account. Some features are paid (below) |
| LiftLog | Plans, set logging, deload workouts, `.liftlogplan` plan files, optional AI planner, end-to-end-encrypted social feeds | Android, iOS ("There is no web build") | AGPL-3.0 | 617 stars, 107 forks; v4.27.2 and v4.27.1 dated 23 Nov, v4.27.0 16 Nov (year not shown) | No nutrition; no web or PWA. AI planner "requires running your own server, or purchasing pro" |
| Flex (repo formerly Flexify) | Custom workout plans, exercise history and graphs, rest timers, cardio, themes; "Flex works without an internet connection" | Android (F-Droid, Google Play), Windows (Microsoft Store); Flutter | MIT | 461 stars, 52 forks | No nutrition. Backup, export and sync are not mentioned on the page |
| Massive | "Track weight, reps and sets", rest timers, progress graphs, day planner | Android (React Native) | GPL-3.0 | 30 stars; "archived by the owner on Sep 24, 2026"; "This app is now deprecated... install Flexify instead" | Dead project |
| openGym | A routine per weekday (or rotation) over 5,600+ exercises; guided workout with weights pre-filled from last time; drop sets, supersets, per-side reps; rest timer; PRs detected as you go; estimated 1RM curves; year heatmap; body weight against a goal line; progress photos; JSON and CSV export; Hevy, Strong and FitNotes import | Self-hosted web app installable as a PWA (Docker); iPhone/iPad, Apple Watch; Android APK (Google Play in closed testing); Wear OS beta | AGPL-3.0 (exercise media licensed separately, "for use in openGym only") | Stars: not found (README read from raw file) | No nutrition ("calories" appears only in a watch roadmap item). The no-server mode is in the phone apps; the web/PWA build is served from your own server |
| workout.cool | Workout plan builder, progress tracking, exercise database with videos | Hosted web app; self-hostable (Next.js + PostgreSQL) | MIT | 8.7k stars, 772 forks | No nutrition; needs Postgres. README does not describe set/rep logging or offline use |
| GymRoutines ("Gym Routine Tracker") | "creating training plans and tracking progress" | Android (F-Droid, Google Play) | GPL-3.0 | 16 stars on the GitHub mirror; main repo is on Codeberg (unreachable) | No nutrition. Feature detail not on the page |
| FitNotes | Gym workout log | Android | Proprietary (not open source) | Not applicable | Closed source; no nutrition found |

Sources: Liftosaur — [GitHub README](https://github.com/astashov/liftosaur) (page). LiftLog — [GitHub README](https://github.com/LiamMorrow/LiftLog) (page), [releases](https://github.com/LiamMorrow/LiftLog/releases) (page). Flex — [GitHub](https://github.com/brandonp2412/Flexify) (page; the URL now shows the repo as brandonp2412/Flex). Massive — [GitHub](https://github.com/brandonp2412/Massive) (page). openGym — [README](https://raw.githubusercontent.com/DuarteSantos8/openGym/main/README.md) (page), [import detail](https://www.opensourcealternatives.to/item/opengym) (search summary). workout.cool — [GitHub](https://github.com/Snouzy/workout-cool) (page). GymRoutines — [GitHub mirror](https://github.com/noahjutz/GymRoutines) (page), [IzzyOnDroid licence entry](https://apt.izzysoft.de/fdroid/index/apk/com.noahjutz.gymroutines?repo=main) (search summary). FitNotes — [AlternativeTo](https://alternativeto.net/software/fitnotes/about) (search summary).

- Liftosaur is offline-capable with an optional account: "Offline mode, it doesn't need Internet to work (still needs though if you have an account and want to save progress)" and "Cloud storage - if you create an account, your progress will be saved on the server". Backend is AWS Lambda, DynamoDB and S3. — [Liftosaur README](https://github.com/astashov/liftosaur) (page)
- Liftosaur Premium is reported at $4.99 a month, $39.99 a year or $99.99 lifetime in the US App Store. One review says Premium unlocks graphs, the plates-per-side calculator, muscle views, rest-timer notifications, Week Insights, the Apple Watch app and API/MCP access; a September 2026 comparison says only graphs, Week Insights, the plate calculator and push notifications are paid. Both are third-party review pages, not the developer's pricing page. — [sensai.fit Liftosaur review](https://www.sensai.fit/blog/liftosaur-review); [sensai.fit comparison](https://www.sensai.fit/blog/boostcamp-vs-hevy-vs-liftosaur-2026) (both search summary)
- LiftLog: "Everything you log is stored locally on your device, no sign up required." Release v4.27.1 fixed "Cloudflare uploads... for self-hosted backups"; v4.27.0 added deload workouts that apply "without overwriting your progression". — [LiftLog README](https://github.com/LiamMorrow/LiftLog); [LiftLog releases](https://github.com/LiamMorrow/LiftLog/releases) (both page)
- openGym's README says the project is "developed with Claude Code", with a person making the decisions and merging. — [openGym README](https://raw.githubusercontent.com/DuarteSantos8/openGym/main/README.md) (page)
- FitNotes pricing is reported inconsistently: AlternativeTo lists it as proprietary, "Freemium (Pay once)", $5 with a limited free version; an Android Authority review describes the Android app as entirely free with no ads and no subscription tier. — [AlternativeTo](https://alternativeto.net/software/fitnotes/about); contradicted by [Android Authority review](https://cellphoneplans.androidauthority.com/CellPhones/Guides/fitnotes-app-review) (both search summary)
- Open-source Android apps that copy or import from FitNotes exist: Verifit (UI "heavily inspired by FitNotes"), GymMane (GPL-3.0, imports FitNotes backups and Hevy and Strong CSV exports), GymLog (MIT, offline, on F-Droid), LibreFit (Kotlin workout tracker on F-Droid). — [Verifit](https://github.com/MakisChristou/verifit); [GymMane README](https://raw.githubusercontent.com/InlitX/GymMane/master/README.md); [GymLog on F-Droid](https://f-droid.org/en/packages/io.github.dcmcand.gymlog/); [LibreFit](https://github.com/odweta/LibreFit) (all search summary)

**Body-metrics and cardio projects**

- openScale: 2.7k stars, 600 forks, GPL-3.0, Android only. Tracks weight, BMI, body fat, water, muscle and custom metrics, reads Bluetooth scales (Beurer, Sanitas, Xiaomi, Yunmai), charts and tables, CSV import/export. "Calories" exists only as a body metric alongside BMR and TDEE; there is no food or workout logging. — [openScale README](https://github.com/oliexdev/openScale) (page)
- FitoTrack: "A privacy oriented fitness tracker" for Android, GPL-3.0-or-later, version 16.3 dated 2026-08-26 on IzzyOnDroid (F-Droid page shows 16.2 added 30 Jun 2026). No strength or nutrition features surfaced. — [IzzyOnDroid: de.tadris.fitness](https://apt.izzysoft.de/fdroid/index/apk/de.tadris.fitness?repo=main); [F-Droid](https://f-droid.org/packages/de.tadris.fitness) (both search summary)

**Other "all-in-one" candidates seen but not verified**

- OneRep Fitness is listed as a "self-hosted fitness OS with training, nutrition, recovery, and progress tracking" with calorie counting, workout log, barcode food logging, REST API and Docker support; the same listing also tags it as SaaS. Licence and repo: not found. — [AlternativeTo](https://alternativeto.net/software/onerep-fitness/about/) (search summary)
- A separate server-based project also called LibreFit (librefitness) is described as "calorie counter, diet plan and exercise tracker", written in Go and NuxtJS. It is a different project from the Android LibreFit workout tracker. Status: not found. — [pkg.go.dev listing](https://beta.pkg.go.dev/github.com/librefitness/librefitness) (search summary)
- FitTrackee is self-hostable but oriented to activity and endurance tracking; no calorie features surfaced. — [SourceForge mirror](https://sourceforge.net/mirror/fittrackee) (search summary)

### Inferences
- The open-source field is organised by platform and by half of the problem. Nutrition apps are Android-first native apps (Flutter, Cordova); strength apps are native or PWA; the only projects joining the two are client-server systems. A no-backend PWA that joins them has no established open-source equivalent among the named projects.
- Release cadence in November 2026 shows OpenNutriTracker and LiftLog shipping weekly, wger shipping roughly every two to three months, and Waistline shipping a few times a year. Massive is dead; its successor was renamed from Flexify to Flex.
- FitoTrack and openScale are not competitors to the user's app: one is a cardio/activity tracker and the other is a body-composition logger. openScale is relevant only as a model for weight-trend charts and CSV export.
- SparkyFitness has the most GitHub stars of the combined trackers (6.9k) but is explicitly not open source, so its code cannot be borrowed freely.

### Gaps
- "Simple Workout Log": no app with exactly this name was found on Google Play or F-Droid in search results; several similarly named apps exist (for example "Simple Workout Log - Ironotes" on iOS). Licence, features and status: not found.
- Energize star count and the exact licence text were not read from Codeberg (host unreachable); AGPL-3.0-only comes from the IzzyOnDroid listing via search.
- GymRoutines' feature list (rest timer, charts, export) and latest version: not found.
- FitNotes' current Android price and feature set were not read from the Play Store; sources conflict.
- openGym star count and latest release date: not found.
- wger: whether the mobile app has a barcode scanner, a per-day weekly routine view and a rest timer was not confirmed from documentation (search returned only a table of contents). The earlier notes record an open wger issue (#719, 2021) asking to "show previous weight when logging".
- Years on GitHub release dates were not shown on any release page.

## 2. Does any single free project do calories + weekly plan + per-set logging well, offline, with no account?

### Takeaway
No mature free project was found that does all three offline in a browser with no account. The closest are Lyftr (all three, but self-hosted server, login and beta), wger (all three, but server and account), a "Kilo" app announced on Hacker News in about July 2026 (claims all three with local SQLite and no account, but could not be verified), and a one-star hobby PWA (du0ks/fitness) that pairs routines with calorie and protein totals but has no per-set weight logging and no export.

### Cited Findings

**Feature comparison with the user's app** (Y = stated on the project's page; N = page says no or the feature is absent from an otherwise detailed feature list; ? = not mentioned / not found)

| Feature in the user's app | wger | Lyftr | SparkyFitness | openGym | Liftosaur | OpenNutriTracker | du0ks/fitness |
|---|---|---|---|---|---|---|---|
| Calories against a daily target | Y | Y | Y | N | N | Y | Y |
| Protein / macros against targets | Y | Y | Y | N | N | Y | Y (protein) |
| Weekly plan of routines | ? (routines Y) | ? (programmes Y) | ? | Y (routine per weekday) | Y (programmes) | N | Partly (calendar with weekday or every-N-days recurrence) |
| Per-set weight and reps | ? on README | Y | ? | Y | Y | N | N (not mentioned) |
| Last-session numbers shown | ? (open request in 2021) | ? | ? | Y (pre-filled from last time) | ? | N | N |
| Rest timer | ? | Y | ? | Y | Y | N | Y |
| Personal records | ? | Y | ? | Y | ? | N | N |
| Progress charts | Y (measurements) | Y | Y | Y | Y (paid tier per reviews) | Y (nutrition, weight) | N |
| Works offline | Mobile app since 2.6, syncs to server | ? | ? | Y | Y | Partly (food search needs network) | Service worker present |
| No account | N | N (local user on own server) | N | Y in phone apps and guest mode | Y (account optional) | Y | Y |
| No server to run | N | N | N | N for web/PWA; Y for phone apps | Y (hosted PWA) | Y | Y |
| File export | ? | N ("nothing to export") | ? | Y (JSON, CSV) | ? | Y (JSON, CSV) | N |
| Barcode scan | ? | Y | ? | N | N | Y | N |

Sources for the table: [wger README](https://github.com/wger-project/wger), [wger releases](https://github.com/wger-project/wger/releases), [Lyftr README](https://github.com/cawlumm/lyftr), [SparkyFitness README](https://github.com/CodeWithCJ/SparkyFitness), [openGym README](https://raw.githubusercontent.com/DuarteSantos8/openGym/main/README.md), [Liftosaur README](https://github.com/astashov/liftosaur), [OpenNutriTracker README](https://github.com/simonoppowa/OpenNutriTracker), [du0ks/fitness README](https://github.com/du0ks/fitness) (all page). The wger "last weight" row draws on the earlier notes' record of wger issue #719.

- Lyftr's README lists set-by-set logging with a rest timer, personal bests, a weight-progression chart per exercise, a 12-week consistency heatmap, and "calories and macros against your own targets" with barcode scanning from Open Food Facts. It needs Docker and a `JWT_SECRET`, and the first signup claims the instance. — [Lyftr README](https://github.com/cawlumm/lyftr) (page)
- du0ks/fitness is the only no-backend PWA found that pairs workouts with nutrition: routines, a timed exercise mode with rest countdowns, and "calorie and protein totals for the day with progress bars against targets I can change". It stores everything in `localStorage`; "There is no sync or export, and clearing browser data removes it." It has 1 star, 16 commits and an MIT licence. — [du0ks/fitness](https://github.com/du0ks/fitness) (page)
- "Show HN: Kilo" (posted roughly 128 days before 29 Nov 2026, so about late July 2026) is described as an open-source workout, weight and calorie tracker that "requires no account, no servers online and stores everything locally on sqlite", built because "The apps that do it like strong/hevy are heavily paywalled", with import from Strong and Hevy CSV exports. — [Hacker News item 49036332](https://news.ycombinator.com/item?id=49036332) (search summary)
- A search for combined no-backend PWAs found single-purpose repos instead: workout-only PWAs (Umohammad/workout-tracker, naufalfalah/workout-log, lift-log, myonegym, IronTrack) and calorie-only PWAs (calorie-tracker-pwa, Calorco, macrokcal). — [Umohammad/workout-tracker](https://github.com/Umohammad/workout-tracker); [naufalfalah/workout-log](https://github.com/naufalfalah/workout-log) (both page); [macrokcal](https://codeberg.org/Lasecki/macrokcal); [Calorco](https://www.producthunt.com/p/workers-dev/calorco) (both search summary)
- Free no-account lifting PWAs outside open source: GoalLift ("free, offline-first PWA... no signup, no ads, and no account"), ttrening (offline PWA with 21 built-in programmes, no signup), MTOR (free local-first PWA that automates progressive overload, works offline, syncs encrypted between devices with passkeys). Rakoon is offline and account-free but a $19.99 one-time purchase. — [GoalLift](https://www.producthunt.com/products/goallift); [ttrening](https://www.producthunt.com/posts/ttrening); [Show HN: MTOR](https://news.ycombinator.com/item?id=45659744); [Rakoon](https://www.producthunt.com/posts/rakoon) (all search summary)
- Nawtch is a free browser-only calorie, macro, cost and weight tracker in vanilla JavaScript with IndexedDB storage, no backend and no sign-up; it has no workout logging per its listings. — [AlternativeTo: Nawtch](https://alternativeto.net/software/nawtch/about/); [dev.to write-up](https://dev.to/uhdallas/i-built-a-free-fitness-tracker-with-no-backend-and-no-account-heres-what-i-learned-58pb) (both search summary)

### Inferences
- The specific combination in the user's app (calories and protein targets + weekly plan + per-set log with last-session numbers, rest timer, PRs and charts, all in a no-backend PWA with file export) was not found in any established open-source project. The gap is real but narrow: Lyftr does the same feature set with a server, and openGym does the strength half to a higher standard than the brief describes.
- On the strength half, openGym is the best reference: weekday routines, weights pre-filled from last time, PRs detected during the session, estimated 1RM curves, single-file JSON export. On the nutrition half, OpenNutriTracker and Waistline are the references. A personal app is competing with the pair "openGym or Liftosaur + OpenNutriTracker or Waistline", and its one clear advantage is having both in one place with one export file.
- What the user's app lacks compared with the references, based on the brief: a food database and barcode scanning (all three nutrition apps and Lyftr have them), import from Strong/Hevy/FitNotes exports (openGym, GymMane, Kilo), automatic progression rules (wger, Liftosaur, MTOR), deloads (LiftLog), plate calculator (Liftosaur, Umohammad/workout-tracker), and any multi-device sync.
- What the user's app has that some references lack: no account and no server (wger, Lyftr and SparkyFitness need both), a file export (Lyftr has none; du0ks/fitness has none), and last-session numbers at the point of logging (requested on wger since 2021 per the earlier notes).
- Kilo is the one project that could overturn the "nothing does all three with no account" finding. It should be checked directly before the report states the gap as fact.

### Gaps
- Kilo's repository URL, licence, platform (web, desktop or mobile), star count and whether it has a weekly plan or per-set logging could not be verified: Hacker News was unreachable and a follow-up search did not find the repo. Two unrelated commercial apps also use the name "Kilo".
- Whether Lyftr's web app works offline (service worker) was not stated in its README.
- OneRep Fitness's self-hosted feature set and licence were not verified.
- No download or active-user figures were found for any of these projects; GitHub stars are the only activity measure used.

## 3. What do people who built their own tracker say they wanted, and what did they find hard?

### Takeaway
Self-builders consistently cite paywalled basics (progress charts, history), forced accounts, apps that need a connection to log a set, and rigid set/rep formats as their reasons; the difficulties they report are sync (not storage), timers on a locked iPhone, losing an in-progress session, data loss when browser storage is cleared, and unreliable crowd-sourced food data. Most of this evidence comes from search extracts because Hacker News and dev.to could not be opened.

### Cited Findings

**What they wanted that commercial apps did not give them**
- Kilo's author: Strong and Hevy "are heavily paywalled"; the app is open source, needs no account and keeps everything in local SQLite. — [Show HN: Kilo](https://news.ycombinator.com/item?id=49036332) (search summary)
- GymBenchmark's author was frustrated that rival apps "hid basic progress charts behind subscriptions"; "No account is required to start logging." — [Show HN: GymBenchmark](https://news.ycombinator.com/item?id=46307557) (search summary)
- Rakoon's maker built it "after getting frustrated with apps that need internet to log a set"; sold as a one-time purchase with no premium tiers. — [Product Hunt: Rakoon](https://www.producthunt.com/posts/rakoon) (search summary)
- The workout-log author says most workout apps "assume constant connectivity" or force a "3 sets of 10" format that does not suit AMRAP/EMOM work; the app makes "no network calls after install". — [naufalfalah/workout-log README](https://github.com/naufalfalah/workout-log) (page)
- An "Ask HN" thread asks for "Any calory-tracking app without the need for an account?", and a 2022 thread covers MyFitnessPal moving its barcode scanner to Premium. — [Ask HN, item 40120488](https://news.ycombinator.com/item?id=40120488); [HN item 32593833](https://news.ycombinator.com/item?id=32593833) (both search summary)
- Liftosaur describes itself as a tracker "for coders": programmes are scripts the user can edit. — [Liftosaur README](https://github.com/astashov/liftosaur) (page)

**What they found hard: sync and backup**
- A note-app builder: "local-first is harder than it sounds — not the storage, but the sync". A React Native fitness builder reports sync firing from too many triggers, causing concurrent runs, duplicated pushes and "database is locked" errors. — [dev.to: 5 months building a note app](https://dev.to/dean0224/i-spent-5-months-building-a-note-app-nobody-asked-me-to-build-3b6); [dev.to: sync on top of SQLite](https://dev.to/superoskin/i-didnt-need-powersync-so-i-built-sync-on-top-of-sqlite-in-react-native-p95) (both search summary)
- Umohammad/workout-tracker settled for the simplest possible sync and documents its limits: "Sync is one-way (phone → server), and the last device to upload wins"; installing on two phones creates two independent copies; and "Importing replaces all current data". — [Umohammad/workout-tracker README](https://github.com/Umohammad/workout-tracker) (page)
- du0ks/fitness ships with no export at all and says so: "clearing browser data removes it." — [du0ks/fitness README](https://github.com/du0ks/fitness) (page)
- Milan Vlaski's workout logger treats IndexedDB as the default but calls the data "fundamentally transient", with backup as a separate optional feature. — [Workout Logger project page](https://milanvlaski.github.io/en/projects/workout_logger/) (search summary)
- A Hacker News commenter argues that using Supabase or Firebase instead of self-hosting does not make an app local-first, because those are still servers. — [HN item 43034329](https://news.ycombinator.com/item?id=43034329) (search summary)

**What they found hard: timers, sessions and storage on phones**
- "iOS Safari freezes JavaScript execution when the screen locks", so the workout-log author recomputes timers from a stored start timestamp and resyncs on `visibilitychange`/`pageshow`. — [naufalfalah/workout-log README](https://github.com/naufalfalah/workout-log) (page)
- Umohammad/workout-tracker's rest timer "survives reloads" and fires "beep/vibration/notification on every expiry", but "Timer banner notifications need iOS 16.4+ and the installed app". — [Umohammad/workout-tracker README](https://github.com/Umohammad/workout-tracker) (page)
- OpenTrainer's author: "Users would start a workout, log 10 sets, phone dies, come back and... everything's gone", fixed with a recovery check on app load. — [dev.to: Building OpenTrainer](https://dev.to/magnificode/building-opentrainer-real-time-workout-tracking-with-convex-and-nextjs-59h4) (search summary)
- workout-log chose Dexie over IndexedDB instead of `localStorage` because "workout history can exceed the 5 MB localStorage cap" and needs indexed queries; it validates imports with Zod because "a malformed backup file must never be allowed to touch the database". — [naufalfalah/workout-log README](https://github.com/naufalfalah/workout-log) (page)
- A dev.to write-up warns that iOS Safari can evict IndexedDB and PWA storage for apps that go unused, so export/import backups matter. — [dev.to: pet health PWA with zero backend](https://dev.to/kunstudio/i-built-a-pet-health-pwa-with-zero-backend-heres-the-tradeoff-2mj9) (search summary)

**What they found hard: food data and barcodes**
- OpenNutrition's creator says free public databases are "often out-of-date, hard to navigate, and missing critical coverage" and used LLMs to fill gaps; commenters objected that often there is no non-AI source to check against. — [Show HN: OpenNutrition](https://news.ycombinator.com/item?id=43569190) (search summary)
- Joy's developer chose a curated source because "most community entered-food in other apps is flat out wrong"; another author calls Open Food Facts "great, but can be messy and sometimes wrong as it's mostly crowdsourced". — [Show HN: Joy](https://news.ycombinator.com/item?id=21929503); [HN food-tracker threads](https://news.ycombinator.com/item?id=35350855) (both search summary)
- A developer adding UK barcode lookup to a recipe app in October 2026 notes "Data quality varies: some records have no kcal, and some records disagree." — [m-lyon/recipe issue #122](https://github.com/m-lyon/recipe/issues/122) (page)
- The workout-log README, written before the features exist, lists progress charts and the derived-PR system as "not built"; charts and PR logic were deferred behind basic logging. — [naufalfalah/workout-log README](https://github.com/naufalfalah/workout-log) (page)

### Inferences
- The motives line up with the user's app as described: no account, no subscription, works with no signal in a gym, charts not paywalled. The user is building what this group keeps building.
- The repeated failure mode in small personal PWAs is not a missing feature but data safety: no export (du0ks/fitness), export that overwrites on import (Umohammad/workout-tracker), or last-write-wins sync. The user's app already exports a file; the lessons to borrow are a versioned, documented JSON schema, validation before import, and a merge rather than replace option.
- Timer behaviour is a known trap: compute rest time from a stored start timestamp, not from a running interval, and expect that a locked iPhone will not fire a notification unless the app is installed to the Home Screen (iOS 16.4+).
- Persist the in-progress session on every set, so a dead phone or a reload does not lose the workout.
- For food data, builders who rely only on crowd-sourced barcode data complain about accuracy; builders who use curated generic data complain about coverage. Using both, with user-editable saved foods, is the pattern the open-source nutrition apps follow (OpenNutriTracker, Waistline and Energize each combine Open Food Facts with at least one official dataset).

### Gaps
- No Show HN thread, comment thread or blog post was read in full; Hacker News and dev.to were unreachable. Points, comment counts and the detail of commenters' requests are not available.
- No write-up was found that describes chart building as a specific difficulty; the only evidence is that hobby projects defer charts.
- Nawtch's "what I learned" content was cut off in the search extract.
- No spreadsheet-to-app or Notion-to-app migration write-up was found.

## 4. Food data for a personal UK app, and barcode scanning in a browser

### Takeaway
Open Food Facts is the only free barcode source with meaningful UK coverage, but no UK product total could be retrieved and roughly a fifth of all its records have no usable nutrition data, so a personal app needs manual entry and saved foods as the main path; CoFID is the right free source for generic UK foods and is reported to be under the Open Government Licence. The native BarcodeDetector API works in Chrome on Android but is still disabled by default in Safari on iOS, so an iPhone PWA needs a WebAssembly ZXing polyfill.

### Cited Findings

**Open Food Facts and the UK**
- A third-party audit of the July 2026 Open Food Facts snapshot counted 4,643,670 products under the ODbL, of which 1,063,626 (22.9%) "carry no usable nutrition data at all". This is PlateLens's audit, not an Open Food Facts figure, and it covers all countries. — [PlateLens: Inside Open Food Facts](https://platelens.app/blog/inside-open-food-facts) (search summary)
- UK brand-tag counts seen in search snippets of the UK site: Tesco 3,728; Asda 3,420; Morrisons 2,920; Waitrose 2,704; Sainsbury's 2,344 (with further variant spellings). These are entries per brand tag from pages that may reflect different snapshots, not a UK total. — [uk.openfoodfacts.org/brands](https://uk.openfoodfacts.org/brands) (search summary)
- The UK last-edit-dates page lists about 15,400 products last edited in 2026 so far and about 66,800 last edited in 2025. — [uk.openfoodfacts.org/last-edit-dates](https://uk.openfoodfacts.org/last-edit-dates) (search summary)
- UK records are mostly contributed through apps, with Yuka the largest single contributor; only a few hundred UK products come from manufacturers or databases. — [UK data sources page](https://uk.openfoodfacts.org/category/waffles/data-sources) (search summary)
- The Open Food Facts wiki's UK dashboard (dated summer 2024 in the search extract) says 41% of UK products have a Nutri-Score and that few top products are complete. — [OFF wiki: Dashboard/United Kingdom](https://wiki.openfoodfacts.org/Dashboard/United_Kingdom) (search summary)
- A developer's test on 20 October 2026 looked up four UK-sold products by barcode (Al'fez Pearl Couscous, Suma Pearl Couscous, Marigold Engevita, Tajín Clásico) and all four returned per-100 g kcal, protein, carbohydrate and fat. The issue calls Open Food Facts "an open, volunteer-maintained product database with good UK coverage" and notes USDA "branded data is US-only". — [m-lyon/recipe issue #122](https://github.com/m-lyon/recipe/issues/122) (page)
- Same issue, practical API notes: use `GET /api/v3/product/{barcode}` ("The v2 API is deprecated"); fields `energy-kcal_100g`, `proteins_100g`, `carbohydrates_100g`, `fat_100g` plus `serving_size` and `quantity`; the old `cgi/search.pl` "returned HTTP 503 in testing"; search results need the filter `countries_tags = en:united-kingdom`; a custom User-Agent of the form `AppName/Version (ContactEmail)` is required; "Licence: ODbL. Attribution is required. Share-alike applies only if a derived database is published." — [m-lyon/recipe issue #122](https://github.com/m-lyon/recipe/issues/122) (page)
- Rate limits are reported inconsistently: this issue gives "15 product reads/min and 10 searches/min per IP"; the earlier project notes recorded 100 requests/min for product reads from the Open Food Facts API documentation. — [m-lyon/recipe issue #122](https://github.com/m-lyon/recipe/issues/122) (page); contradicted by [OFF API documentation](https://openfoodfacts.github.io/openfoodfacts-server/api) (as recorded in the earlier notes)
- A 2026 developer guide reports the main product endpoint returned HTTP 200 for a product that was not found, so the response body must be checked. — [dev.to: 8 free food and nutrition APIs](https://dev.to/0012303/8-free-food-nutrition-apis-no-key-tested-2026-3doh) (search summary)
- Open Food Facts' terms say it does not guarantee "accuracy, completeness, comprehensiveness and conformity to any particular use"; its FAQ says a product whose nutrition facts differ sharply from its category "may be an error" and points to official national nutrition databases for average values of produce. — [OFF terms of use](https://uk.openproductsfacts.org/terms-of-use); [OFF FAQ](https://uk.openfoodfacts.org/faq) (both search summary)

**UK CoFID (McCance and Widdowson)**
- CoFID is the official UK national food composition dataset, the 2021 edition published by Public Health England and hosted on GOV.UK. — [GOV.UK: CoFID](https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid) (search summary)
- Quadram Institute's FAQ says the CoFID files are free to download from the government site and "subject to use under the Open Government Licence for Public Sector Information". — [Quadram FNNBRI FAQ](https://fnnbri.quadram.ac.uk/?p=34) (search summary)
- Food counts differ between Quadram pages: 2,898 foods plus 303 in an "old foods" file on one page; 2,887 foods plus 393 "old foods" on another. — [Quadram FNNBRI FAQ](https://fnnbri.quadram.ac.uk/?p=34); contradicted by [Quadram tools page](https://fnnbri.quadram.ac.uk/tools/) (both search summary)
- Quadram's derived products carry a more restrictive licence: its Food Labelling Dataset 2021 and its CoFID API documentation (June 2026) are listed as CC BY-NC-SA 4.0. — [Quadram labelling dataset](https://fnnbri.quadram.ac.uk/labelling/); [CoFID API technical documentation](https://fnnbri.quadram.ac.uk/wp-content/uploads/2026/06/CoFID_API_Technical_Documentation.pdf) (both search summary)

**USDA and other sources**
- USDA FoodData Central is CC0 and bulk-downloadable (details in the earlier notes). Open-source trackers pair it with Open Food Facts: Waistline (plus a community French CIQUAL database), Energize (plus the Swiss Food Composition Database, updated to 7.0), OpenNutriTracker (plus the German BLS, CC BY 4.0), SparkyFitness (plus Nutritionix and FatSecret). — [Waistline README](https://github.com/davidhealey/waistline); [OpenNutriTracker README](https://github.com/simonoppowa/OpenNutriTracker); [SparkyFitness README](https://github.com/CodeWithCJ/SparkyFitness) (all page); [Energize on F-Droid](https://f-droid.org/en/packages/com.flasskamp.energize) (search summary)
- Waistline 3.11.0 added "Clearer distinction between rate limit/network errors and invalid USDA keys", which shows USDA lookups there depend on a user-supplied API key. — [Waistline releases](https://github.com/davidhealey/waistline/releases) (page)
- wger 2.5 sped up ingredient sync "with a pre-generated database dump", i.e. it ships food data in bulk instead of querying per item. — [wger releases](https://github.com/wger-project/wger/releases) (page)

**BarcodeDetector API support**
- MDN browser-compat-data for `BarcodeDetector` (status: experimental, standards track): Chrome for Android supported since version 83 with no notes; desktop Chrome since 88 as a partial implementation, "Supported on ChromeOS and macOS only"; Firefox not supported; Safari 17 only with the preference "Shape Detection API" set to true; Safari on iOS mirrors Safari. — [mdn/browser-compat-data: api/BarcodeDetector.json](https://raw.githubusercontent.com/mdn/browser-compat-data/main/api/BarcodeDetector.json) (page)
- caniuse lists Safari on iOS as not supported through 16.7 and "17.0 - 26.6: Disabled by default". — [caniuse: BarcodeDetector constructor](https://caniuse.com/mdn-api_barcodedetector_barcodedetector) (search summary)
- Even with the Safari flag on, a WebKit bug and an Apple developer-forum thread report the Shape Detection API stopped working after Safari 17.6 / iOS 18. — [WebKit bug 281848](https://bugs.webkit.org/show_bug.cgi?id=281848); [Apple developer forums](https://developer.apple.com/forums/thread/767761) (both search summary)

**Browser barcode libraries**
- `barcode-detector` (Sec-ant): "A Barcode Detection API ponyfill/polyfill that uses ZXing-C++ WebAssembly under the hood" via zxing-wasm; MIT; 246 stars; supports `ean_13`, `ean_8`, `upc_a`, `upc_e`; the polyfill only registers itself when no native implementation exists. "By default, the `.wasm` serving path is initialized with a jsDelivr CDN URL"; it can be overridden with `prepareZXingModule` for offline or CSP-restricted use. — [Sec-ant/barcode-detector](https://github.com/Sec-ant/barcode-detector) (page)
- `html5-qrcode`: 6.3k stars, Apache-2.0, decodes with ZXing-js and has experimental BarcodeDetector support; supports EAN-13, EAN-8, UPC-A, UPC-E. "The project is in maintenance mode until further notice"; pull requests are not being merged and the owner is looking for maintainers. — [mebjas/html5-qrcode](https://github.com/mebjas/html5-qrcode) (page)
- Quagga2: 912 stars, MIT, "a fork of the original QuaggaJS library" that says it will be maintained until the original author returns or browser built-ins replace it; reads EAN, EAN-8, UPC and other 1D formats; camera access needs a secure origin; torch control does not work on iOS. — [ericblade/quagga2](https://github.com/ericblade/quagga2) (page)
- A dev.to article on iOS barcode scanning concludes that until Apple ships the Barcode Detection API, WebAssembly is the best route to performant scanning on iOS. — [dev.to: Barcode scanning on iOS](https://dev.to/ilhannegis/barcode-scanning-on-ios-the-missing-web-api-and-a-webassembly-solution-2in2) (search summary)
- The open-source nutrition trackers checked are native apps and scan through native camera plugins, not in a browser: Waistline's 3.11.1 release "updated the camera plugin to meet Google's permission policy change"; OpenNutriTracker offers scan plus "manual barcode entry when the camera struggles". — [Waistline releases](https://github.com/davidhealey/waistline/releases); [OpenNutriTracker README](https://github.com/simonoppowa/OpenNutriTracker) (both page)

### Inferences
- For a UK gym-goer the practical design is three layers: (1) saved "my foods" and recent items, entered once from the label, as the main path; (2) a bundled CoFID subset for generic foods such as chicken breast, rice and eggs, with the OGL attribution statement; (3) an optional online Open Food Facts lookup by barcode for packaged supermarket products, cached locally after the first hit. This keeps the app working offline and limits exposure to bad crowd-sourced values.
- Supermarket own-brand coverage is the weak point. Brand-tag counts of roughly 2,300 to 3,700 per major UK supermarket are small against the tens of thousands of lines a large supermarket stocks, so barcode misses on own-brand items should be expected. That comparison rests on general knowledge of supermarket range sizes, not on a sourced figure.
- Because UK Open Food Facts data is mostly app-contributed (largely via Yuka), nutrition fields can be missing or wrong even when the barcode is found. The app should show the returned values for confirmation, let the user edit them, and flag records where kcal is far from 4×protein + 4×carbohydrate + 9×fat. One of the four products in the developer test (Marigold Engevita: 349 kcal listed against about 309 calculated) would trip such a check.
- Use the plain CoFID spreadsheet from GOV.UK, not Quadram's API or labelling dataset, if the app might ever be shared commercially: the derived Quadram products are CC BY-NC-SA.
- Barcode scanning for a PWA used on both phones: feature-detect `BarcodeDetector`, use it natively on Android Chrome, and fall back to the zxing-wasm polyfill on iPhone. Self-host the `.wasm` file and precache it in the service worker, because the polyfill's default is to fetch it from a CDN, which breaks offline use. Avoid building on html5-qrcode, which is unmaintained.
- USDA FoodData Central is of limited use for UK branded products (US-only branded data) but remains usable for generic foods if CoFID is not bundled.

### Gaps
- The number of Open Food Facts products tagged United Kingdom was not found; the site was unreachable and search extracts gave only brand-tag and edit-date counts.
- No measured UK barcode hit rate was found (for example, share of a typical Tesco or Aldi basket that resolves with complete macros). The four-product developer test is anecdotal.
- CoFID's licence, food count and file format were not read from GOV.UK directly; the OGL statement comes from Quadram's FAQ via search, and the two Quadram counts conflict.
- Whether CoFID has been revised since the 2021 edition was not established. The June 2026 CoFID API document suggests active work at Quadram, but its content was not read.
- Open Food Facts' official current rate limits were not re-read; the two figures above conflict.
- The current caniuse global-support percentage for BarcodeDetector, and whether any Safari release after 26.6 enables it by default, were not found. On Android, whether BarcodeDetector works in non-Chrome browsers and without Google Play Services was not checked.
- No open-source tracker that scans barcodes in the browser was inspected at code level (macrokcal on Codeberg was unreachable), so "how open-source trackers implement in-browser scanning" is answered from library documentation, not from tracker source code.
- Bundle size of the zxing-wasm polyfill: not found.

## 5. Sync and backup patterns used by local-first trackers without a paid server

### Takeaway
File export/import is the baseline in almost every local-first tracker checked, and the common step up is user-supplied storage (WebDAV, a self-hosted backup server, or the user's own Dropbox/Google Drive through browser OAuth with PKCE) rather than a developer-run server. CRDT libraries exist but none of the trackers reviewed says it uses one; hobby projects that add sync usually choose last-write-wins and document its limits.

### Cited Findings

**What the trackers actually do**

| Pattern | Who uses it | Detail |
|---|---|---|
| Manual file export/import | OpenNutriTracker, Waistline, openScale, openGym, Umohammad/workout-tracker, naufalfalah/workout-log | JSON and CSV export, JSON import, QR sharing (OpenNutriTracker); "Import and export functionality to backup and restore app data" (Waistline); CSV (openScale); "Export everything as one JSON file" plus CSV (openGym) |
| Encrypted backup to user-chosen storage | Energize | "Create and restore encrypted backups (Local or WebDAV)" |
| User-run backup server | LiftLog, openGym, Lyftr, wger | LiftLog documents connecting to "a remote backup server" and plaintext export; openGym syncs per profile to the self-hosted server with a merge on conflicts and says "Back up `./data` and you've backed up everything"; Lyftr is one SQLite file on the server |
| Optional developer-hosted account | Liftosaur | "if you create an account, your progress will be saved on the server" |
| Local cache that syncs to a server later | wger mobile app (since 2.6) | "local storage that syncs when the connection returns" |
| One-way upload to a free serverless store | Umohammad/workout-tracker | One Vercel function writing to Vercel Blob; "Sync is one-way (phone → server), and the last device to upload wins"; reads are public to anyone with the URL |
| End-to-end-encrypted device sync with passkeys | MTOR | "syncs encrypted between your devices using passwordless passkeys" |
| Optional self-hosted sync | macrokcal | Runs in the browser with no accounts; sync is optional and self-hosted |
| No backup at all | du0ks/fitness | "There is no sync or export, and clearing browser data removes it." |

Sources: [OpenNutriTracker README](https://github.com/simonoppowa/OpenNutriTracker), [Waistline README](https://github.com/davidhealey/waistline), [openScale README](https://github.com/oliexdev/openScale), [openGym README](https://raw.githubusercontent.com/DuarteSantos8/openGym/main/README.md), [LiftLog README](https://github.com/LiamMorrow/LiftLog), [Lyftr README](https://github.com/cawlumm/lyftr), [Liftosaur README](https://github.com/astashov/liftosaur), [wger releases](https://github.com/wger-project/wger/releases), [Umohammad/workout-tracker README](https://github.com/Umohammad/workout-tracker), [naufalfalah/workout-log README](https://github.com/naufalfalah/workout-log), [du0ks/fitness README](https://github.com/du0ks/fitness) (all page); [Energize on F-Droid](https://f-droid.org/en/packages/com.flasskamp.energize), [Show HN: MTOR](https://news.ycombinator.com/item?id=45659744), [macrokcal](https://codeberg.org/Lasecki/macrokcal) (search summary).

- Umohammad/workout-tracker documents its full JSON schema in the README so that users or AI tools can generate import files, and warns before import because import replaces all data. — [Umohammad/workout-tracker README](https://github.com/Umohammad/workout-tracker) (page)
- LiftLog's November release notes mention fixing "Cloudflare uploads by disabling chunked signing for self-hosted backups" and raising "encrypted payload limits". — [LiftLog releases](https://github.com/LiamMorrow/LiftLog/releases) (page)

**User's own cloud drive from a browser app**
- RFC 10017 (BCP 212, August 2026), "OAuth 2.0 for Browser-Based Applications", treats the authorisation code flow with PKCE as the requirement for browser clients and lists "a JavaScript application with no backend, accessing resource servers directly" as a valid architecture. — [RFC 10017](https://www.rfc-editor.org/rfc/rfc10017.html) (search summary)
- Google recommends its Identity Services code model for client-side web apps. — [Google: OAuth 2.0 for client-side web applications](https://developers.google.com/accounts/docs/OAuth2UserAgent) (search summary)
- An open PWA template implements optional cloud sync with no server of its own, using PKCE for Dropbox and Google Identity Services for Drive. — [azimonti/progressive-web-app-template-2](https://awesome.ecosyste.ms/projects/github.com%2Fazimonti%2Fprogressive-web-app-template-2) (search summary)
- A third-party Drive library scopes access with `drive.appdata` (the app's own hidden folder), but its client-only mode ships a client secret in the code. — [DriveAPIManager usage](https://mathotagamma.github.io/statics/drive-api-manager/usage.html) (search summary)

**CRDT libraries**
- Automerge "allows concurrent changes on different devices to be merged automatically without requiring any central server"; Automerge 3.0 is the current major version per its site. — [Automerge docs](https://automerge.org/docs/hello/) (search summary)
- A developer comparison: "Yjs is a CRDT library optimized for text and shared documents. Automerge is a more general CRDT with a nicer data model for structured JSON." — [dev.to: local-first architecture for solo apps](https://dev.to/raxxostudios/local-first-architecture-for-solo-apps-when-crdts-help-and-when-they-hurt-4pj0) (search summary)
- One tutorial pairs Yjs with IndexedDB and optional peer-to-peer sync through y-webrtc; a case study describes a trip-planning app built purely from static files with Yjs and no sync server. — [dev.to: offline-first editors with CRDTs](https://dev.to/hexshift/building-offline-first-collaborative-editors-with-crdts-and-indexeddb-no-backend-needed-4p7l); [Jake Lazaroff: A local-first case study](https://jakelazaroff.com/words/a-local-first-case-study/) (both search summary)

**iOS storage eviction (why backup matters for a PWA)**
- WebKit's "Updates to Storage Policy" post: a Home Screen web app "has the same origin quota and overall quota as when it is opened in a browser app", around 60% of disk space. — [WebKit: Updates to Storage Policy](https://webkit.org/?p=14403) (search summary)
- WebKit's John Wilander clarified in 2020 that the seven-day deletion of script-writable storage "is for Safari only" and that Home Screen apps have their own days-of-use counter. — [OSnews report of the WebKit clarification](https://www.osnews.com/?p=131566) (search summary)
- A 2022 WebKit bug is titled "Web App Added to Home Screen Cookies Deleted After 7 Days", so the exemption has been disputed in practice. — [WebKit bug 237350](https://bugs.webkit.org/show_bug.cgi?id=237350) (search summary)
- MDN: an origin in persistent storage mode is exempt from eviction; check with `navigator.storage.persisted()` and request with `navigator.storage.persist()`. — [MDN: Storage quotas and eviction criteria](https://developer.mozilla.org/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) (search summary)

**Free tiers**
- Free serverless and static-hosting allowances (Cloudflare Workers and Pages, Supabase, Firebase, GitHub Pages) are already documented with figures in the earlier notes; they were not re-checked. — see `/home/user/-/research_notes/Gym fitness project gaps/build_feasibility.md`, hosting section, citing [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/index.md) and [Supabase pricing](https://supabase.com/docs/pricing)

### Inferences
- A sensible ladder for a single-user personal app, cheapest first: (1) one-tap JSON export with a schema version, plus a visible "last backed up" date and a reminder; (2) the same file written automatically to the user's own Dropbox or Google Drive app folder via PKCE, newest-wins with a timestamp check; (3) only if two devices are edited at the same time, record-level merge by ID and updated-at, or a CRDT. For one person logging on one phone, a CRDT is more machinery than the problem needs; none of the trackers reviewed advertises one.
- Workout and food logs are append-mostly records with stable IDs, so a merge by record ID with last-updated-wins per record avoids most of the data loss that whole-file last-write-wins causes (the limitation Umohammad/workout-tracker documents).
- Borrow from Energize the idea of encrypting the backup before it leaves the device, and from workout-log the rule that an import is validated against a schema before anything is written.
- On iPhone the app should be installed to the Home Screen and should call `navigator.storage.persist()` and show the result, but the user should still be told that the export file is the only durable copy. The sources on the seven-day rule are old (2020 to 2023) and disagree.
- Developer-run free tiers (Vercel Blob, Supabase, Firebase) reintroduce a server and an account or secret; using the user's own cloud drive keeps the "no backend" property.

### Gaps
- No tracker using remoteStorage, Dropbox or Google Drive sync from a browser was found and inspected; the Dropbox/Drive pattern is supported by a generic PWA template and OAuth guidance only.
- Whether the File System Access API (`showSaveFilePicker`, persistent file handles) is available in Safari on iOS in late 2026 was not verified (caniuse and MDN unreachable). Assume plain download/upload and the share sheet on iPhone until checked.
- Current (2026) WebKit behaviour for IndexedDB eviction in installed Home Screen apps, and whether `navigator.storage.persist()` is granted on iOS without notification permission, were not confirmed from a WebKit source.
- MTOR's sync mechanism (where the encrypted data is relayed or stored) was not read.
- Dropbox's own PKCE and app-folder documentation was not retrieved.

## 6. Spreadsheets and templates

### Takeaway
The best available survey (YouGov, September 2022) suggests that among keen gym-goers about two in five do not track at all, 28% use fitness apps, and nearly two in ten use a notebook; phone notes and spreadsheets are each used by roughly one in seven in the US sample. Free templates are plentiful (Lift Vault programme sheets, Notion's free fitness templates), but no usage or download counts were found.

### Cited Findings
- YouGov (September 2022), Americans and Britons who say they go to the gym as often as possible: "About two in five British and American gym-goers say they do not keep a track of their fitness or diet", the largest single group. — [YouGov: tools gym-goers use to track fitness](https://yougov.com/articles/43857-us-britain-tools-gym-goers-use-track-fitness) (search summary)
- Same study: 28% track through fitness apps; a YouGov UK trends article repeats 28% for Britons who go to the gym as frequently as possible. — [YouGov](https://business.yougov.com/content/43857-us-britain-tools-gym-goers-use-track-fitness); [YouGov UK leisure trends 2022](https://business.yougov.com/content/46089-leisure-and-entertainment-2022-trends-insights-uk-market) (both search summary)
- Same study: "Nearly two in 10 British and American gym-goers prefer the old-school way of tracking their fitness activities in a notebook" (figure given for both countries together). — [YouGov](https://yougov.com/articles/43857-us-britain-tools-gym-goers-use-track-fitness) (search summary)
- Same study, US only: notes on a phone 15% of both men and women; spreadsheets 16% of women and 13% of men. — [YouGov](https://yougov.com/articles/43857-us-britain-tools-gym-goers-use-track-fitness) (search summary)
- Same study: diet or food apps are used by 16% of British gym-goers against 22% of American gym-goers. — [YouGov](https://business.yougov.com/content/43857-us-britain-tools-gym-goers-use-track-fitness) (search summary)
- Among the general public (not gym-goers), a separate YouGov piece reports 3% of Britons use spreadsheets to track health (4% of Americans; 6% of Germans and Australians). Date not confirmed. — [YouGov: global fitness and diet tracking](https://business.yougov.com/content/40762-global-fitness-and-diet-tracking) (search summary)
- Older US baseline: among adults who track weight, diet or exercise, half keep track in their heads, a third use pen and paper and 9% use an app or online tool (Pew, January 2014); among all US adults tracking a health indicator, 34% use paper and 21% use technology such as a spreadsheet, app or device (Pew, 2013). — [Pew Research, 2014](https://www.pewresearch.org/short-reads/2014/01/08/few-americans-track-their-weight-diet-or-exercise-online/); [Pew Research, 2013](https://www.pewresearch.org/internet/2013/01/28/tracking-for-health-2/) (both search summary)
- Opinion pieces still argue for the low-tech route: TechRadar writers say "when it comes to lifting weights I've never found a better solution than a spreadsheet" and describe ditching a smartwatch for the Notes app in the gym. — [TechRadar: spreadsheet](https://www.techradar.com/health-fitness/forget-whoop-apple-garmin-and-all-the-rest-when-it-comes-to-lifting-weights-ive-never-found-a-better-solution-than-a-spreadsheet); [TechRadar: Notes app](https://techradar.com/opinion/when-it-comes-to-lifting-weights-smartwatches-will-never-beat-a-simple-notes-app) (both search summary)
- Free programme spreadsheets: a Lift Vault-branded Google Sheet for GZCLP has a tab per workout and a progression column per lift; users copy it with File, Make a Copy; described by its creator as 100% free. — [Google Sheets: Lift Vault GZCLP](https://docs.google.com/spreadsheets/d/1gpQ1d53AIxgBKZRNzCzmpNzIoD9c8qZ1wPq631RcnEg/edit) (search summary)
- The earlier project notes record that Boostcamp was built to move Reddit's popular programmes (GZCLP, nSuns, 5/3/1 variants) out of spreadsheets, and that a powerlifting YouTuber said he used to send people to Lift Vault for free programme spreadsheets. — [Boostcamp App Store listing](https://apps.apple.com/us/app/boostcamp-gym-workout-fitness/id1529354455) (as recorded in `competitive_landscape.md`)
- Notion publishes a "Top 10 Free Fitness Tracking Templates" collection covering strength and cardio logging; free community templates on Product Hunt include "Notion Full Progress Gym Template" (sessions, exercises, sets, reps) and "Notion GYM and Nutrition Tracker"; a Gumroad "Ultimate Notion Workout Tracker" is listed at $0+. Product Hunt follower counts for these are small (3 to 88). — [Notion template collection](https://www.notion.com/en-gb/templates/collections/top-10-free-fitness-tracking-templates-in-notion); [Product Hunt: Notion Full Progress Gym Template](https://www.producthunt.com/products/notion-full-progress-gym-template); [Product Hunt: Notion GYM and Nutrition Tracker](https://www.producthunt.com/posts/notion-gym-and-nutrition-tracker) (all search summary)
- Generic free Google Sheets and Excel workout templates are offered by template sites; multi-programme trackers covering 5/3/1, GZCLP and StrongLifts are also sold on Etsy. — [Template.net workout templates](https://www.template.net/workout/google-sheets); [Etsy listing](https://www.etsy.com/listing/4533085385/workout-program-progress-tracker) (both search summary)
- An Obsidian community plugin for workout tracking with active sessions exists, showing the notes-app route extends to Obsidian. — [Obsidian forum thread](https://forum.obsidian.md/t/wokout-tracking-plugin-with-active-sessions-workout-journal/115701) (search summary)

### Inferences
- Low-tech tracking is still a large share: in the 2022 YouGov data the notebook, phone-notes and spreadsheet groups together are comparable in size to the fitness-app group among keen gym-goers, though the categories can overlap and the figures mix two countries. The real baseline a personal app has to beat is a notes app that opens instantly and never loses data.
- What spreadsheets give that apps often do not is exactly what the user's app aims at: the whole programme visible on one screen, last week's numbers beside this week's, free charts, no account, and a file the user owns. What they lack is a rest timer, fast one-handed entry and automatic PR detection.
- Supporting CSV export in a spreadsheet-friendly layout (one row per set) lets the user keep a spreadsheet as the long-term archive and analysis tool. Several open-source trackers do this (openGym, OpenNutriTracker, openScale).
- "Notion GYM and Nutrition Tracker" shows that template makers also see demand for training and nutrition in one place.

### Gaps
- No survey newer than September 2022 was found on how gym-goers track, and none specific to strength training. The British-only breakdown for notebook, phone notes and spreadsheet use was not available in search extracts (YouGov was unreachable).
- No download, copy or duplicate counts were found for any spreadsheet or Notion template, so "popular" could not be quantified. Lift Vault traffic and r/Fitness wiki spreadsheet usage: not found.
- Free 5/3/1 and nSuns spreadsheets were not located individually in this session, although they are widely referenced.
- Reddit could not be searched for first-hand accounts of why lifters stay on spreadsheets.
