export type ScoreKind = 'reaction' | 'cps' | 'typing';
export type RankTier = 'S+' | 'S' | 'A' | 'B' | 'C';

export interface ScoreFaq {
  q: string;
  a: string;
}

export interface ScorePage {
  slug: string;
  kind: ScoreKind;
  value: number;
  unit: 'ms' | 'CPS' | 'WPM';
  label: string;
  percentile: number;
  rank: RankTier;
  tierName: string;
  title: string;
  metaDesc: string;
  uniqueIntro: string;
  benchmarkNote: string;
  hardwareTip: string;
  trainingDrill: string;
  faqs: ScoreFaq[];
}

export interface CompareRow {
  metric: string;
  a: string;
  b: string;
  delta: string;
}

export interface ComparePage {
  slug: string;
  title: string;
  metaDesc: string;
  h1: string;
  colA: string;
  colB: string;
  testMode: 'reaction' | 'cps' | 'hearing' | 'typing';
  source: string;
  sourceYear: string;
  uniqueIntro: string;
  rows: CompareRow[];
  takeaway: string;
  methodology: string;
  deepDivePoints: string[];
  faqs: ScoreFaq[];
}

interface RawReactionSeed {
  ms: number;
  percentile: number;
  rank: RankTier;
  tierName: string;
  uniqueIntro: string;
  benchmarkNote: string;
  hardwareTip: string;
  trainingDrill: string;
}

const REACTION_SEEDS: RawReactionSeed[] = [
  {
    ms: 130,
    percentile: 99.9,
    rank: 'S+',
    tierName: 'Physiological Ceiling',
    uniqueIntro:
      'Clocking 130 ms on a visual stimulus puts you right against the biological speed limit of the human optic nerve and motor cortex. Because retinal phototransduction, V1 visual processing, and corticospinal firing alone consume roughly 110 ms to 125 ms, a verified 130 ms five-trial average requires near-zero display lag and disciplined focus without guessing the countdown.',
    benchmarkNote:
      'At 130 ms you sit 50 ms faster than the 180 ms Formula 1 lights-out benchmark, 35 ms quicker than the 165 ms Valorant and CS2 pro median, and 125 ms ahead of the 255 ms desktop human average (top 0.1%).',
    hardwareTip:
      'Only 240 Hz to 360 Hz OLED or fast-IPS monitors (0.3 ms to 1.5 ms pixel transition) paired with an 8000 Hz or 4000 Hz optical-switch mouse ($90 to $160) can register 130 ms cleanly; on a 60 Hz panel, frame scanout alone makes this average practically impossible.',
    trainingDrill:
      'Validate repeatability by running 3 sets of 5 trials spaced 10 minutes apart with zero false starts; if standard deviation stays under 12 ms across 15 clicks, your 130 ms mark is genuine neural speed rather than rhythm anticipation.',
  },
  {
    ms: 140,
    percentile: 99.7,
    rank: 'S+',
    tierName: 'Grandmaster Apex',
    uniqueIntro:
      'A 140 ms visual reaction time belongs to the fastest 0.3% of desktop test takers worldwide. Even inside Tier-1 LAN arenas, very few players hold 140 ms across five randomized waits without triggering an early false click, because the margin between optical detection and finger actuation is barely 15% of a second.',
    benchmarkNote:
      'Scoring 140 ms beats the 165 ms esports pro median by 25 ms, outpaces the 180 ms F1 cockpit lights-out reference by 40 ms, and cuts 115 ms off the 255 ms general adult average.',
    hardwareTip:
      'Keep Windows Pointer Precision off, run Chrome or Chromium with hardware acceleration enabled, and use a wired or 2.4 GHz low-latency dongle mouse under 60 grams with crisp 0.2 ms optical actuation to preserve every frame.',
    trainingDrill:
      'Protect your peak speed by limiting high-intensity reflex blocks to 8 minutes before scrims, pairing 5-round visual checks with 2 minutes of micro-flick aim drills so raw speed translates into controlled first-bullet accuracy.',
  },
  {
    ms: 150,
    percentile: 99.4,
    rank: 'S+',
    tierName: 'Tier-1 Esports Elite',
    uniqueIntro:
      'Hitting 150 ms consistently marks Tier-1 tactical shooter territory where holding a narrow 4 px angle on an AWP or Operator becomes viable on pure reaction. At this pace your finger depresses the switch before a standard 60 Hz office monitor has even completed nine screen refreshes.',
    benchmarkNote:
      'A 150 ms average sits 15 ms quicker than the 165 ms esports pro benchmark, 30 ms ahead of the 180 ms F1 driver norm, and 105 ms faster than the 255 ms desktop human median (top 0.6%).',
    hardwareTip:
      'Verify that your display is actually locked to 240 Hz (4.17 ms per frame) in OS display settings rather than silently reverting to 60 Hz, and set mouse polling to 1000 Hz or 4000 Hz on a direct rear motherboard USB port.',
    trainingDrill:
      'Alternate 3 rounds of simple visual reaction with 30-target aim grids for 12 minutes, 4 days per week, focusing on keeping pre-click finger tension low so you never dip into 10% false-start rates.',
  },
  {
    ms: 160,
    percentile: 98.8,
    rank: 'S+',
    tierName: 'Pro LAN Caliber',
    uniqueIntro:
      'Measuring 160 ms places your response loop squarely in the window occupied by professional Counter-Strike, Valorant, and Apex Legends competitors. Rather than relying on sheer genetics alone, most 160 ms scorers pair rested sleep hygiene with sub-10 ms end-to-end monitor and mouse pipelines.',
    benchmarkNote:
      'At 160 ms you edge out the 165 ms esports pro reference by 5 ms, clear the 180 ms Formula 1 launch average by 20 ms, and outperform the 255 ms general population by 95 ms (top 1.2%).',
    hardwareTip:
      'Disable V-Sync and browser frame limiters, switch your monitor overdrive to Normal (avoiding Extreme inverse ghosting), and use a lightweight mouse with low 0.5 mm pre-travel on the left click.',
    trainingDrill:
      'Log 5-trial sessions at three times of day (morning, afternoon, evening) over 7 days to map your circadian peak window, which typically shifts visual speed by 10 ms to 18 ms across a 24-hour cycle.',
  },
  {
    ms: 170,
    percentile: 97.5,
    rank: 'S',
    tierName: 'Semi-Pro & F1 Pace',
    uniqueIntro:
      'A 170 ms reaction time represents the sweet spot where fast biological reflexes meet clean desktop equipment. In high-Elo ranked lobbies, 170 ms gives you a measurable 40 ms to 85 ms duel advantage over casual players holding identical crosshairs.',
    benchmarkNote:
      'You sit within 5 ms of the 165 ms esports pro median, 10 ms faster than the 180 ms Formula 1 driver average, and 85 ms quicker than the 255 ms overall human desktop baseline (top 2.5%).',
    hardwareTip:
      'If you hit 170 ms on a 144 Hz panel (6.94 ms frame interval), stepping up to a 240 Hz OLED or fast-IPS monitor ($240 to $450) typically shaves another 6 ms to 12 ms purely from pixel response and scanout speed.',
    trainingDrill:
      'Run 4 sets of 5 visual trials while maintaining relaxed peripheral vision across the entire signal panel; tunnel-vision staring at one 10 px pixel actually fatigues the retina after 3 minutes.',
  },
  {
    ms: 180,
    percentile: 95.4,
    rank: 'S',
    tierName: 'Formula 1 Benchmark',
    uniqueIntro:
      'Exactly 180 ms is the famous benchmark cited across Formula 1 launch telemetry when drivers release the clutch after the five red gantry lights extinguish. Reaching 180 ms in a web browser puts you inside the top 5% of all tested adults and proves both alert cognition and a responsive input stack.',
    benchmarkNote:
      'Scoring 180 ms matches the 180 ms F1 driver benchmark head-on, trails the 165 ms esports LAN pro median by only 15 ms, and beats the 255 ms human desktop average by 75 ms (95.4th percentile).',
    hardwareTip:
      'Confirm your mouse debounce time is set between 2 ms and 4 ms in vendor software rather than a conservative 12 ms office default, and close GPU-heavy video streams on secondary monitors while testing.',
    trainingDrill:
      'Practice 10 minutes of alternating visual reaction sets and 5-second CPS bursts 3 days a week to sharpen fast-twitch index finger recruitment without straining forearm tendons.',
  },
  {
    ms: 190,
    percentile: 92.2,
    rank: 'S',
    tierName: 'High-Elo Competitive',
    uniqueIntro:
      'Breaking below 200 ms to land at 190 ms puts you cleanly ahead of 92% of desktop users. At this threshold, reaction latency stops being a bottleneck in competitive gaming, sim racing, or fast racket sports, shifting the main performance lever toward anticipation and decision accuracy.',
    benchmarkNote:
      'At 190 ms you are 65 ms faster than the 255 ms average human, just 10 ms behind the 180 ms F1 lights-out mark, and 25 ms off the 165 ms esports pro median.',
    hardwareTip:
      'Check whether you are running a 60 Hz laptop screen; many 190 ms scorers on 60 Hz hardware immediately drop to 165 ms to 175 ms the first time they plug into a 144 Hz external display.',
    trainingDrill:
      'Do 5 minutes of structured warm-up tests before ranked play: 2 rounds slow-breathing reset followed by 3 full 5-trial runs aiming to shrink your worst outlier trial below 210 ms.',
  },
  {
    ms: 200,
    percentile: 88.0,
    rank: 'A',
    tierName: 'Top-Decile Reflexes',
    uniqueIntro:
      'Landing on 200 ms means your visual-to-motor circuit executes in exactly one fifth of a second. Roughly 88% of people testing on standard computers clock slower averages, making 200 ms the classic milestone separating casual players from serious competitive performers.',
    benchmarkNote:
      'A 200 ms score outruns the 255 ms desktop average by 55 ms, stands 20 ms behind the 180 ms Formula 1 driver standard, and sits 35 ms away from the 165 ms esports pro median.',
    hardwareTip:
      'Switch from Bluetooth mouse mode (typically 125 Hz polling with 8 ms to 18 ms jitter) to a wired cable or 2.4 GHz USB receiver at 1000 Hz to recover 8 ms to 15 ms immediately.',
    trainingDrill:
      'Spend 6 minutes daily for 14 days on randomized delay reaction trials combined with 30-target aim runs; tightening trial-to-trial variance usually drops a 200 ms average into the 180s.',
  },
  {
    ms: 210,
    percentile: 82.5,
    rank: 'A',
    tierName: 'Sharp Gamer Standard',
    uniqueIntro:
      'A 210 ms reaction time signals brisk visual processing well above everyday adult norms. On a mid-range 120 Hz or 144 Hz setup this score reflects reliable alertness, and on an older 60 Hz laptop it often hides sub-190 ms biological speed.',
    benchmarkNote:
      'Scoring 210 ms puts you 45 ms faster than the 255 ms human median, 30 ms behind the 180 ms F1 driver pace, and 45 ms off the 165 ms esports pro baseline (top 17.5%).',
    hardwareTip:
      'Disable laptop battery saver mode while testing, because Windows and macOS throttle GPU compositing refresh rates and USB polling intervals by 10% to 30% on battery profiles.',
    trainingDrill:
      'Track hydration and sleep alongside 3 daily 5-trial checks for 10 days; moving from 6 hours to 8 hours of sleep routinely improves reaction scores by 15 ms to 25 ms.',
  },
  {
    ms: 220,
    percentile: 76.0,
    rank: 'A',
    tierName: 'Above-Average Desktop',
    uniqueIntro:
      'At 220 ms you sit comfortably inside the top quarter of global test takers. This bracket is extremely common among regular PC gamers, musicians, and drivers in their 20s and 30s using standard consumer monitors and wireless mice.',
    benchmarkNote:
      'Your 220 ms result beats the 255 ms desktop human average by 35 ms, trails the 180 ms Formula 1 benchmark by 40 ms, and sits 55 ms behind the 165 ms pro esports tier.',
    hardwareTip:
      'Inspect your browser and monitor stack: a 60 Hz display adds an average of 8.3 ms frame wait plus 15 ms to 25 ms panel processing, so enabling Game Mode on TVs or switching to 144 Hz yields an immediate jump.',
    trainingDrill:
      'Rest your index finger lightly on the left mouse switch with zero hover gap (eliminating 2 mm to 4 mm of downward air travel) and run 4 focused sets of 5 trials to trim 10 ms to 15 ms.',
  },
  {
    ms: 230,
    percentile: 69.0,
    rank: 'A',
    tierName: 'Solid Athletic Baseline',
    uniqueIntro:
      'Clocking 230 ms places you cleanly ahead of nearly 7 out of 10 users across desktop browsers. For everyday road safety, amateur sports, and cooperative gaming, 230 ms represents crisp, dependable neural response timing.',
    benchmarkNote:
      'At 230 ms you beat the 255 ms human average by 25 ms while sitting 50 ms behind the 180 ms F1 driver benchmark and 65 ms behind the 165 ms esports pro median.',
    hardwareTip:
      'Check if your browser has 40+ open tabs or active screen-recording software; background compositor pressure frequently adds 10 ms to 20 ms of irregular frame latency.',
    trainingDrill:
      'Practice 10 minutes of mixed reaction and color-contrast drills 3 times per week to speed up early visual recognition rather than relying solely on finger stiffness.',
  },
  {
    ms: 240,
    percentile: 61.5,
    rank: 'B',
    tierName: 'Upper-Middle Average',
    uniqueIntro:
      'A 240 ms visual reaction time lands just faster than the worldwide desktop median. Because modern browser compositors and 60 Hz office screens routinely contribute 35 ms to 45 ms of hidden delay, a 240 ms browser score often reflects biological reflexes near 200 ms.',
    benchmarkNote:
      'Scoring 240 ms edges out the 255 ms human desktop baseline by 15 ms, trails Formula 1 drivers (180 ms) by 60 ms, and sits 75 ms behind the 165 ms esports pro reference.',
    hardwareTip:
      'Test once in a fresh Incognito window with extensions disabled; heavy ad-blockers or screen-dimming overlays like f.lux and Night Shift can add measurable paint latency on older GPUs.',
    trainingDrill:
      'Complete 20 minutes of aerobic exercise or brisk walking 3 days a week; peer-reviewed cognition studies link moderate cardio conditioning to 8% to 12% faster simple reaction timing.',
  },
  {
    ms: 250,
    percentile: 53.5,
    rank: 'B',
    tierName: 'Global Desktop Median',
    uniqueIntro:
      'Measuring 250 ms places you right on the bullseye of the healthy human desktop curve. Across millions of browser runs recorded between 2020 and 2026, 245 ms to 260 ms is the exact central peak for adults using everyday laptops and 60 Hz monitors.',
    benchmarkNote:
      'At 250 ms you sit 5 ms quicker than the 255 ms global desktop median, 70 ms behind the 180 ms Formula 1 benchmark, and 85 ms behind the 165 ms esports pro standard.',
    hardwareTip:
      'If you tested on a laptop trackpad, plug in any basic wired USB mouse ($15 to $30); tap-to-click trackpad gesture parsers routinely add 20 ms to 35 ms of debounce delay.',
    trainingDrill:
      'Run 5-round sessions after a 2-minute physical warm-up and check your score difference between morning and afternoon over 5 days to spot fatigue dips.',
  },
  {
    ms: 260,
    percentile: 46.5,
    rank: 'B',
    tierName: 'Everyday Human Average',
    uniqueIntro:
      'Scoring 260 ms is completely normal for an adult testing on a standard 60 Hz workstation, Chromebook, or wireless office mouse. At 60 mph on a highway, 260 ms equals roughly 23 feet of travel before your foot initiates a brake command, matching textbook human-factors engineering tables.',
    benchmarkNote:
      'A 260 ms mark sits just 5 ms slower than the 255 ms desktop median, 80 ms behind the 180 ms F1 benchmark, and 95 ms off the 165 ms esports pro baseline.',
    hardwareTip:
      'Check if your display is a living-room TV or ultrawide office monitor with cinema post-processing enabled; switching to PC or Game Mode often removes 25 ms to 50 ms of scaler lag.',
    trainingDrill:
      'Focus on eliminating hesitation on the 5th trial by taking a 1-second blink reset between clicks; fatigue-induced lapses account for most averages drifting from 235 ms up to 260 ms.',
  },
  {
    ms: 270,
    percentile: 39.5,
    rank: 'B',
    tierName: 'Standard Office Setup',
    uniqueIntro:
      'A 270 ms average sits squarely inside the normal healthy range, particularly for adults over age 35 or anyone testing on a 60 Hz laptop trackpad or Bluetooth mouse. Very few people realize how much of a 270 ms reading comes from display scanout rather than slow nerves.',
    benchmarkNote:
      'At 270 ms you are 15 ms slower than the 255 ms global desktop average, 90 ms behind the 180 ms Formula 1 norm, and 105 ms off the 165 ms esports pro tier.',
    hardwareTip:
      'Avoid testing while plugged into an unpowered USB hub shared with webcams or audio interfaces; connect your mouse directly to the computer to keep polling intervals stable at 1 ms to 8 ms.',
    trainingDrill:
      'Spend 5 minutes twice a week playing the 30-target Aim Trainer alongside reaction trials to build tighter visual-motor coupling across the entire screen.',
  },
  {
    ms: 280,
    percentile: 33.0,
    rank: 'B',
    tierName: 'Relaxed Desktop / Fast Mobile',
    uniqueIntro:
      'Clocking 280 ms on a desktop is mildly below the young-adult median, yet on an iPhone or Android touchscreen 280 ms is actually a strong result. Mobile touch digitizers and 60 Hz panels typically tax every tap by 50 ms to 75 ms compared with a wired PC mouse.',
    benchmarkNote:
      'A 280 ms reading trails the 255 ms desktop average by 25 ms, sits 100 ms slower than the 180 ms F1 benchmark, and sits 115 ms behind the 165 ms esports pro average.',
    hardwareTip:
      'Compare one 5-trial run on your phone against one run on a desktop with a wired mouse; most users see an instant 45 ms to 70 ms drop when removing touchscreen latency.',
    trainingDrill:
      'Test after 7.5+ hours of sleep and moderate hydration (500 ml of water within 60 minutes of testing); mild dehydration alone can slow visual reaction speed by 15 ms to 25 ms.',
  },
  {
    ms: 290,
    percentile: 27.5,
    rank: 'B',
    tierName: 'Normal Mobile / Fatigued Desktop',
    uniqueIntro:
      'Recording 290 ms typically points to one of three causes: testing on a smartphone touchscreen, testing late at night after 14+ hours awake, or using a high-latency wireless office peripheral. Biologically, 290 ms remains completely normal for healthy adults across mid-life age brackets.',
    benchmarkNote:
      'At 290 ms you sit 35 ms behind the 255 ms desktop human average, 110 ms behind Formula 1 drivers (180 ms), and 125 ms behind esports pros (165 ms).',
    hardwareTip:
      'If testing on mobile, turn off screen magnification gestures and triple-tap accessibility shortcuts, which force iOS and Android to delay touch dispatch while waiting for secondary taps.',
    trainingDrill:
      'Practice 3 sets of 5 trials in bright ambient room lighting (avoiding glare on the screen) to improve visual contrast detection and pull scores toward the 250 ms band.',
  },
  {
    ms: 300,
    percentile: 22.5,
    rank: 'C',
    tierName: '300 ms Threshold',
    uniqueIntro:
      'Three hundred milliseconds equals 0.30 seconds, the exact median often observed on smartphones and standard 60 Hz tablets. If you reached 300 ms on a desktop PC, look first at sleep debt, screen brightness, and input hardware before assuming a cognitive slowdown.',
    benchmarkNote:
      'A 300 ms average sits 45 ms slower than the 255 ms desktop human median, 120 ms behind the 180 ms F1 driver pace, and 135 ms behind the 165 ms esports pro benchmark.',
    hardwareTip:
      'Disable Bluetooth power-saving sleep on wireless mice and ensure your browser is the foreground active window at 100% zoom so rendering hits native display cadence.',
    trainingDrill:
      'Run a 7-day baseline log of 1 set every morning before caffeine and 1 set 45 minutes after morning coffee (or light movement) to quantify how arousal changes your score.',
  },
  {
    ms: 310,
    percentile: 18.0,
    rank: 'C',
    tierName: 'Touchscreen Median',
    uniqueIntro:
      'A 310 ms visual reaction score aligns closely with the global smartphone touchscreen average. On desktop hardware, 310 ms is common among adults aged 50 to 65 or younger users testing while distracted, tired, or using a sluggish office trackpad.',
    benchmarkNote:
      'Scoring 310 ms places you 55 ms behind the 255 ms desktop average, 130 ms off the 180 ms Formula 1 benchmark, and 145 ms behind the 165 ms esports pro norm.',
    hardwareTip:
      'Switch from tap-to-click to physical click or plug in a wired mouse; software tap detection adds a fixed 25 ms to 40 ms hold window to distinguish taps from two-finger scrolling.',
    trainingDrill:
      'Spend 5 minutes on the Daily Gauntlet three times a week to combine reaction readiness with short bursts of visual tracking and working memory.',
  },
  {
    ms: 320,
    percentile: 14.5,
    rank: 'C',
    tierName: 'Casual Mobile / Mature Norm',
    uniqueIntro:
      'Clocking 320 ms represents roughly a third of a second from color shift to registered click. Age-cohort studies such as Thompson et al. show simple reaction speed gradually lengthening by 2 ms to 4 ms per year past age 24, making 320 ms typical on 60 Hz mobile devices or mature adult desktops.',
    benchmarkNote:
      'At 320 ms you trail the 255 ms desktop median by 65 ms, the 180 ms F1 benchmark by 140 ms, and the 165 ms esports pro reference by 155 ms.',
    hardwareTip:
      'Check if your browser is running inside a remote desktop session (RDP, Citrix, Parsec) or virtual machine, which easily injects 40 ms to 90 ms of network and frame-encoding lag.',
    trainingDrill:
      'Position your finger in light contact with the mouse button or screen glass before the panel turns green, cutting unnecessary 5 mm downward finger travel out of each trial.',
  },
  {
    ms: 330,
    percentile: 11.5,
    rank: 'C',
    tierName: 'High-Latency Input Band',
    uniqueIntro:
      'At 330 ms your measured loop is about 30% longer than the desktop population midpoint. Before drawing conclusions about your reflexes, verify whether one single 550 ms distracted trial dragged your five-round mean upward, or whether a 60 Hz phone screen is inflating every click.',
    benchmarkNote:
      'A 330 ms score sits 75 ms slower than the 255 ms desktop baseline, 150 ms behind Formula 1 drivers (180 ms), and 165 ms behind the 165 ms esports pro median.',
    hardwareTip:
      'Close heavy background browser tabs, unplug slow wireless receivers from front-case USB hubs, and re-test on a wired mouse to isolate true biological latency from system jitter.',
    trainingDrill:
      'Run 2 calm warm-up trials before starting a scored 5-trial series so your eyes adapt to the dark telemetry contrast and your median settles cleanly.',
  },
  {
    ms: 340,
    percentile: 9.0,
    rank: 'C',
    tierName: 'Fatigue or Mobile Lag Zone',
    uniqueIntro:
      'Scoring 340 ms often mirrors the exact latency penalty documented in sleep-deprivation research after staying awake for 18 to 20 hours straight. On an older mid-range smartphone with a 60 Hz LCD display, however, 340 ms can happen even when you feel wide awake.',
    benchmarkNote:
      'At 340 ms you are 85 ms behind the 255 ms desktop average, 160 ms slower than the 180 ms F1 lights-out mark, and 175 ms slower than the 165 ms esports pro benchmark.',
    hardwareTip:
      'Verify display refresh rate and disable low-power mode on phones or laptops; power-saving governors downclock frame pacing from 60 Hz or 120 Hz down to 30 Hz during idle waits.',
    trainingDrill:
      'Re-test tomorrow morning after a full 8-hour night of sleep using a desktop mouse; most users who hit 340 ms while tired drop 50 ms to 75 ms overnight.',
  },
  {
    ms: 350,
    percentile: 7.0,
    rank: 'C',
    tierName: 'Extended Latency Tier',
    uniqueIntro:
      'A 350 ms reading equates to 0.35 seconds per visual cue. While still safe for everyday computer usage, 350 ms on a desktop monitor usually signals either significant hardware input lag, unaccustomed trackpad clicking, or temporary mental fatigue.',
    benchmarkNote:
      'Measuring 350 ms puts you 95 ms behind the 255 ms desktop human average, 170 ms behind Formula 1 drivers (180 ms), and 185 ms off the 165 ms esports pro median.',
    hardwareTip:
      'Check television or external monitor HDMI settings for "Game Mode" or "Low Latency Mode"; standard cinema image processing buffers 2 to 4 full frames (33 ms to 67 ms) before painting pixels.',
    trainingDrill:
      'Practice short 3-minute bursts of reaction checks alongside color-vision contrast games to keep visual attention sharp without inducing eye strain.',
  },
  {
    ms: 360,
    percentile: 5.5,
    rank: 'C',
    tierName: 'Slow Hardware / Tired Baseline',
    uniqueIntro:
      'Clocking 360 ms places your session in the slowest 6% of desktop submissions, though it remains a routine reading on budget 60 Hz tablets, Bluetooth trackpads, or cloud-streamed browsers. Look closely at your individual 5-round breakdown to spot single-trial spikes.',
    benchmarkNote:
      'A 360 ms mark trails the 255 ms desktop average by 105 ms, the 180 ms F1 benchmark by 180 ms (exactly double), and the 165 ms esports pro standard by 195 ms.',
    hardwareTip:
      'Test with the spacebar or left mouse click directly on a desktop keyboard/mouse rather than a wireless touchpad; mechanical switches cut physical actuation delay down to 1 ms to 3 ms.',
    trainingDrill:
      'Take a 15-minute break from screens, hydrate, and complete 3 short reaction sessions under even room lighting to establish a clean rested baseline.',
  },
  {
    ms: 370,
    percentile: 4.0,
    rank: 'C',
    tierName: 'High-Overhead Pipeline',
    uniqueIntro:
      'Recording 370 ms almost always combines human caution (waiting an extra moment to confirm the green state) with 50 ms to 100 ms of device overhead. Older adults, users testing on battery-throttled phones, and people recovering from poor sleep commonly land near 370 ms.',
    benchmarkNote:
      'At 370 ms you are 115 ms slower than the 255 ms desktop median, 190 ms behind the 180 ms Formula 1 benchmark, and 205 ms behind the 165 ms esports pro median.',
    hardwareTip:
      'Ensure screen readers, magnification overlays, or Bluetooth audio-sync buffers are not throttling browser event dispatch, and try a second browser like Chrome or Firefox to compare.',
    trainingDrill:
      'Commit to clicking the instant you detect color change rather than mentally verifying the word "CLICK"; reading text adds 70 ms to 110 ms of unnecessary language processing.',
  },
  {
    ms: 380,
    percentile: 3.0,
    rank: 'C',
    tierName: 'Diagnostic Baseline',
    uniqueIntro:
      'A 380 ms reaction average sits near 0.38 seconds and acts as a clear diagnostic signal to inspect both your environment and your test technique. Many users who score 380 ms on their first attempt are reading the on-screen text prompt instead of reacting purely to the red-to-green luminance flash.',
    benchmarkNote:
      'Scoring 380 ms puts you 125 ms slower than the 255 ms desktop human average, 200 ms behind the 180 ms F1 driver pace, and 215 ms behind the 165 ms esports pro average.',
    hardwareTip:
      'Plug in a wired mouse, raise monitor brightness above 60%, and verify your OS refresh rate is at least 60 Hz with hardware acceleration turned on inside browser settings.',
    trainingDrill:
      'Run 5 consecutive warm-up sets focusing strictly on the background color shift from red to bright mint green; dropping text reading alone often cuts 60 ms to 90 ms within 5 minutes.',
  },
];

interface RawCpsSeed {
  cps: number;
  percentile: number;
  rank: RankTier;
  tierName: string;
  uniqueIntro: string;
  benchmarkNote: string;
  hardwareTip: string;
  trainingDrill: string;
}

const CPS_SEEDS: RawCpsSeed[] = [
  {
    cps: 4,
    percentile: 12,
    rank: 'C',
    tierName: 'Relaxed Office Pace',
    uniqueIntro:
      'Clicking at 4 CPS means one mouse actuation every 250 ms, which matches relaxed desktop browsing, spreadsheet work, or laptop trackpad tapping. At this cadence you are lifting your finger completely off the switch between clicks instead of bouncing near the actuation point.',
    benchmarkNote:
      'At 4 CPS you sit 2.5 CPS below the 6.5 CPS desktop average, 6 CPS below regular Minecraft PvP pace (10 CPS), and 12 CPS below butterfly clicking benchmarks (16 CPS).',
    hardwareTip:
      'Switch from a recessed laptop trackpad to any dedicated USB mouse with a crisp micro-switch (55 gf to 65 gf actuation force) to gain 2 to 3 CPS immediately.',
    trainingDrill:
      'Keep your index fingertip touching the mouse shell at all times and practice short 5-second bursts for 5 minutes a day until your finger learns to reset right at the click rebound point.',
  },
  {
    cps: 5,
    percentile: 24,
    rank: 'C',
    tierName: 'Casual Desktop Clicker',
    uniqueIntro:
      'A 5 CPS rate equates to 25 clicks in a 5-second run or 50 clicks over 10 seconds. Most casual computer users who have never practiced rapid clicking naturally settle between 5.0 and 5.8 CPS using a relaxed palm grip.',
    benchmarkNote:
      'Scoring 5 CPS puts you 1.5 CPS under the 6.5 CPS global average, 5 CPS behind intermediate jitter clickers (10 CPS), and 11 CPS behind fast butterfly players (16 CPS).',
    hardwareTip:
      'Avoid heavy ergonomic vertical mice (120g+) with long 1.2 mm button travel; a standard 60g to 80g symmetrical gaming mouse shortens the physical stroke by nearly 40%.',
    trainingDrill:
      'Practice 1-second speed bursts followed by 10-second steady-rhythm holds to build clean finger flex coordination before attempting higher-tension methods.',
  },
  {
    cps: 6,
    percentile: 42,
    rank: 'B',
    tierName: 'Everyday Human Average',
    uniqueIntro:
      'Six clicks per second (one click every 167 ms) sits right next to the worldwide desktop average for single-finger regular clicking. For strategy games, MOBAs, and office productivity, 6 CPS delivers clean accuracy with minimal hand fatigue.',
    benchmarkNote:
      'At 6 CPS you track within 0.5 CPS of the 6.5 CPS human average, trail jitter click baselines (10 to 12 CPS) by 4 to 6 CPS, and trail butterfly benchmarks (15+ CPS) by 9 CPS.',
    hardwareTip:
      'Slide your fingertip slightly forward toward the front edge of the left mouse button to increase mechanical leverage and reduce the actuation force required per click by roughly 15%.',
    trainingDrill:
      'Run three 10-second regular-click sets daily, aiming to hold 6.5 to 7.5 CPS with less than 10% drop-off between seconds 1 and 10.',
  },
  {
    cps: 7,
    percentile: 58,
    rank: 'B',
    tierName: 'Brisk Regular Click',
    uniqueIntro:
      'Hitting 7 CPS places you cleanly ahead of the casual desktop average using purely normal single-finger clicking. Many competitive MOBA and FPS players sit between 7 and 8 CPS because it preserves pinpoint crosshair stability while keeping semiautomatic fire rates snappy.',
    benchmarkNote:
      'Scoring 7 CPS beats the 6.5 CPS general human average by 8%, stands 3 CPS below standard jitter clicking (10 CPS), and sits 9 CPS behind double-clicking butterfly benchmarks (16 CPS).',
    hardwareTip:
      'Verify that your mouse uses snappy Huano, Kailh GM 8.0, or Omron switches with crisp tactile rebound; mushy silent office switches stall around 6.5 to 7.2 CPS.',
    trainingDrill:
      'Test claw grip versus fingertip grip across five 5-second runs; arching your index finger slightly often unlocks an extra 1.0 to 1.5 CPS without hurting aim.',
  },
  {
    cps: 8,
    percentile: 71,
    rank: 'A',
    tierName: 'Fast Single-Finger',
    uniqueIntro:
      'Eight clicks per second is near the upper ceiling of relaxed single-finger regular clicking without forearm vibration. Reaching 8 CPS cleanly across a full 10-second test requires crisp switch rebound and well-conditioned extensor muscles.',
    benchmarkNote:
      'At 8 CPS you outpace 71% of users, beat the 6.5 CPS human average by 23%, and sit just 2 CPS away from entry-level jitter clicking (10 CPS).',
    hardwareTip:
      'Use a mouse with separated main trigger paddles rather than a stiff single-piece unibody shell, which lowers click resistance and speeds up switch reset.',
    trainingDrill:
      'Alternate 5-second max bursts with 30 seconds of full hand relaxation for 6 minutes; stopping before wrist tightness prevents bad muscle-memory tension.',
  },
  {
    cps: 9,
    percentile: 80,
    rank: 'A',
    tierName: 'Advanced Regular / Light Jitter',
    uniqueIntro:
      'Clocking 9 CPS signals either an elite regular-clicking index finger or an early-stage jitter click technique. In PvP combat games like Minecraft BedWars, 9 CPS already wins trades against most casual opponents while keeping tracking aim steady.',
    benchmarkNote:
      'Scoring 9 CPS ranks in the top 20% globally, sitting 2.5 CPS above the 6.5 CPS human average and 3 CPS below experienced jitter clickers (12 CPS).',
    hardwareTip:
      'Check your mouse debounce setting in software: optical mice fixed at 10 ms debounce cannot easily register rapid micro-bounces, whereas mechanical switches at 4 ms feel noticeably crisper.',
    trainingDrill:
      'Work on 10-second endurance runs at 9 CPS while tracking a slow moving point on screen so your clicking cadence does not shake your cursor.',
  },
  {
    cps: 10,
    percentile: 86,
    rank: 'A',
    tierName: 'Double-Digit Milestone',
    uniqueIntro:
      'Breaking 10 CPS (one actuation every 100 ms) is the defining milestone for competitive clicking communities. Almost nobody sustains 10 CPS for 10 seconds with lazy office form; getting here takes intentional claw-grip positioning, light jitter tension, or alternating two-finger butterfly rhythm.',
    benchmarkNote:
      'At 10 CPS you outperform 86% of users, exceed the 6.5 CPS global average by 54%, and match the standard entry threshold for competitive Minecraft PvP lobbies.',
    hardwareTip:
      'Wider left-button mice (such as Glorious Model O, Roccat Kain, or Bloody A70) give you enough paddle width (18 mm to 22 mm) to transition cleanly into two-finger butterfly clicking.',
    trainingDrill:
      'Practice alternating index and middle finger taps on a desk to a 150 BPM metronome (2.5 beats per finger = 10 CPS) for 5 minutes before moving to your mouse.',
  },
  {
    cps: 11,
    percentile: 90,
    rank: 'S',
    tierName: 'Proficient Jitter Click',
    uniqueIntro:
      'Sustaining 11 CPS puts you in the top 10% of click-speed testers worldwide. Most 11 CPS runs come from controlled forearm-vibration jitter clicking or clean single-click butterfly alternating without double-click switch debounce exploits.',
    benchmarkNote:
      'Scoring 11 CPS beats the 6.5 CPS average by 69%, matches upper-tier jitter clickers (11 to 13 CPS), and sits 5 CPS behind double-click butterfly ceilings (16+ CPS).',
    hardwareTip:
      'Lower your mouse sensitivity by 10% to 15% (for example from 800 DPI down to 700 DPI) when jitter clicking at 11 CPS so micro-vibrations do not scatter your aim.',
    trainingDrill:
      'Limit jitter-click drills to 10-minute blocks with wrist-extensor stretches afterward; forearm vibration recruits fast-twitch fibers aggressively and fatigues quickly past 15 seconds.',
  },
  {
    cps: 12,
    percentile: 93,
    rank: 'S',
    tierName: 'High-Speed Jitter / Clean Butterfly',
    uniqueIntro:
      'Twelve clicks per second represents the classic sweet spot for competitive PvP players who want rapid hit registration and knockback reduction without tripping strict server anti-cheat thresholds (many servers flag sustained bursts above 15 to 18 CPS).',
    benchmarkNote:
      'At 12 CPS you sit in the top 7% globally, nearly doubling the 6.5 CPS human average and sitting squarely in experienced jitter and clean butterfly territory.',
    hardwareTip:
      'Grip tape (0.5 mm textured polymer, ~$10) on the left mouse button prevents fingertip slip during humid sessions and stabilizes butterfly finger spacing.',
    trainingDrill:
      'Compare your 5-second and 60-second scores side by side; closing the endurance gap from 12 CPS (5s) to 10+ CPS (60s) shows genuine mechanical rhythm rather than raw strain.',
  },
  {
    cps: 13,
    percentile: 95.5,
    rank: 'S',
    tierName: 'Elite Jitter Ceiling',
    uniqueIntro:
      'Reaching 13 CPS pushes close to the anatomical ceiling of pure single-finger jitter clicking (about 13 to 14 CPS for most trained wrists). At one click every 77 ms, your mouse polling rate and switch return spring become as important as your forearm tremor frequency.',
    benchmarkNote:
      'Scoring 13 CPS doubles the 6.5 CPS human average (top 4.5%), outpaces regular clickers by 6+ CPS, and bridges elite jitter clicking into double-click butterfly speeds.',
    hardwareTip:
      'Set mouse polling strictly to 1000 Hz (1 ms interval); a 125 Hz office polling rate (8 ms steps) quantizes rapid clicks unevenly and can drop tightly spaced actuations.',
    trainingDrill:
      'Practice rhythm transitions: click 2 seconds normal, 5 seconds at 13 CPS, then 2 seconds normal, training your hand to ramp speed on command without locking up.',
  },
  {
    cps: 14,
    percentile: 97.2,
    rank: 'S',
    tierName: 'Competitive Butterfly Standard',
    uniqueIntro:
      'Clocking 14 CPS almost always indicates disciplined two-finger butterfly clicking or peak jitter form on a responsive mechanical switch. Because each finger alternates at roughly 7 taps per second, butterfly clicking delivers 14 CPS with a fraction of the wrist tension required by jittering.',
    benchmarkNote:
      'At 14 CPS you rank in the top 2.8% of users, more than double the 6.5 CPS human average, and right in the core band of competitive bridge-building and PvP players.',
    hardwareTip:
      'Lowering mechanical debounce time to 2 ms to 4 ms in mice like Glorious Model O or Endgame Gear XM1 lets natural contact bounce register cleanly on wide paddles.',
    trainingDrill:
      'Drill even left-right finger cadence on 10-second intervals; uneven timing ("galloping") stalls butterfly clickers at 12 CPS, whereas symmetric spacing opens up 14 to 16 CPS.',
  },
  {
    cps: 15,
    percentile: 98.4,
    rank: 'S+',
    tierName: 'High-Tier Butterfly',
    uniqueIntro:
      'Hitting 15 CPS means registering one mouse actuation every 66.7 ms across the entire test window. In Minecraft PvP and click-speed leaderboards, 15 CPS marks the transition from standard two-finger alternation into controlled double-click butterfly mechanics.',
    benchmarkNote:
      'Scoring 15 CPS puts you in the top 1.6% globally, 2.3x faster than the 6.5 CPS average desktop user and squarely ahead of typical jitter ceilings (12 to 13 CPS).',
    hardwareTip:
      'Note that optical switches (Razer Gen-3, Logitech Lightforce) eliminate metal leaf bounce by design, so hitting 15+ CPS without hardware double-clicking requires genuinely fast 7.5 taps/sec per finger.',
    trainingDrill:
      'Record 5-second and 10-second trials back-to-back and check the cadence stability metric; keeping inter-click intervals smooth avoids fatigue spikes.',
  },
  {
    cps: 16,
    percentile: 99.1,
    rank: 'S+',
    tierName: 'Butterfly Mastery',
    uniqueIntro:
      'Sixteen clicks per second places you inside the fastest 1% of verified manual clickers. Achieving 16 CPS over 5 or 10 seconds demands either crisp double-clicking mechanical switch technique or extraordinarily fast alternating finger tempo.',
    benchmarkNote:
      'At 16 CPS you clock 2.46x the 6.5 CPS desktop average, surpassing 99.1% of all test takers and matching tournament-tier butterfly clicking benchmarks.',
    hardwareTip:
      'Keep switch contact areas clean and verify server rules before using sub-4 ms debounce profiles in multiplayer games, as some competitive networks cap allowed CPS at 15.',
    trainingDrill:
      'Focus on 5-second precision bursts paired with aim strafing rather than grinding 60-second marathons, protecting finger joints from repetitive overuse.',
  },
  {
    cps: 17,
    percentile: 99.6,
    rank: 'S+',
    tierName: 'Apex Butterfly & Drag Tier',
    uniqueIntro:
      'Clocking 17 CPS (one registered click every 58.8 ms) sits at the apex of butterfly clicking and the entry zone of controlled drag-clicking bursts. Reaching 17 CPS cleanly on a web test confirms both high-frequency finger mechanics and a zero-throttle 1000 Hz mouse pipeline.',
    benchmarkNote:
      'Scoring 17 CPS ranks in the top 0.4% globally, running 2.6x faster than the 6.5 CPS general human average and beating nearly all single-finger jitter benchmarks by 4+ CPS.',
    hardwareTip:
      'Matte-coated ABS shells or specialized drag-click grip tape dramatically increase friction consistency for high-CPS butterfly and short drag techniques compared with glossy shells.',
    trainingDrill:
      'Use 1-second and 5-second modes to benchmark peak burst control while tracking consistency, always resting hands for 2 minutes between high-intensity attempts.',
  },
];

interface RawTypingSeed {
  wpm: number;
  percentile: number;
  rank: RankTier;
  tierName: string;
  uniqueIntro: string;
  benchmarkNote: string;
  hardwareTip: string;
  trainingDrill: string;
}

const TYPING_SEEDS: RawTypingSeed[] = [
  {
    wpm: 30,
    percentile: 18,
    rank: 'C',
    tierName: 'Hunt-and-Peck Baseline',
    uniqueIntro:
      'Typing at 30 WPM equals 150 characters per minute (2.5 keystrokes per second), the classic speed of visual hunt-and-peck typing using two to four fingers. Moving away from looking down at keycaps is the single biggest unlock from this tier.',
    benchmarkNote:
      'At 30 WPM you sit 10 WPM below the 40 WPM global adult average, 35 WPM below standard office benchmarks (65 WPM), and 50 WPM behind typical software developers (80 WPM).',
    hardwareTip:
      'Use a standard sculpted keyboard with physical tactile homing bumps on the F and J keys so your index fingers can anchor home row without visual checking.',
    trainingDrill:
      'Spend 10 minutes daily for 14 days practicing strictly home-row touch typing without looking down; speed dips briefly for 3 days before jumping past 45 WPM.',
  },
  {
    wpm: 40,
    percentile: 40,
    rank: 'B',
    tierName: 'Global Adult Average',
    uniqueIntro:
      'Forty words per minute (200 characters per minute) is the widely cited adult population average across office workers and university students. At 40 WPM you can handle email and notes comfortably, though backspace corrections often eat 15% to 25% of your raw throughput.',
    benchmarkNote:
      'Scoring 40 WPM matches the 40 WPM general adult average, sits 20 WPM below administrative hiring requirements (60 WPM), and sits half the pace of an 80 WPM developer.',
    hardwareTip:
      'Avoid overly heavy 70g+ switches or mushy laptop membranes with inconsistent bottom-out; a crisp 45g linear or tactile switch reduces missed keystrokes.',
    trainingDrill:
      'Aim for 98% accuracy over 30-second bursts instead of chasing speed; fixing a single typo costs roughly 0.8 seconds (equivalent to losing 3 to 4 WPM).',
  },
  {
    wpm: 50,
    percentile: 56,
    rank: 'B',
    tierName: 'Above-Average Office Pace',
    uniqueIntro:
      'Reaching 50 WPM (250 characters per minute) lifts you past the majority of everyday keyboard users and satisfies most entry-level administrative and support roles. Most 50 WPM typists already know key locations subconsciously but pause between tricky letter pairs like "qu", "ex", or "br".',
    benchmarkNote:
      'At 50 WPM you beat the 40 WPM global average by 25%, trail the 65 WPM professional writer threshold by 15 WPM, and sit 30 WPM below the 80 WPM engineering norm.',
    hardwareTip:
      'Check desk ergonomics: keeping wrists neutral at 0 to 5 degrees extension rather than bent upward against a high keyboard frame reduces finger sluggishness.',
    trainingDrill:
      'Practice reading one full word ahead of the word you are currently typing for 8 minutes daily to eliminate micro-pauses after hitting the spacebar.',
  },
  {
    wpm: 60,
    percentile: 69,
    rank: 'A',
    tierName: 'Professional Fluency Floor',
    uniqueIntro:
      'Sixty words per minute (5 keystrokes per second) is the universal hiring benchmark for legal assistants, dispatchers, transcriptionists, and fast technical writers. Once you cross 60 WPM at 96%+ accuracy, typing flows close to conversational drafting speed.',
    benchmarkNote:
      'Scoring 60 WPM outpaces 69% of test takers, beats the 40 WPM average by 50%, and sits within 20 WPM of the 80 WPM software developer benchmark.',
    hardwareTip:
      'A low-profile mechanical keyboard or 45g tactile switch with 1.8 mm to 2.0 mm pre-travel makes sustained 60+ WPM writing sessions noticeably less fatiguing.',
    trainingDrill:
      'Drill the 200 most frequent English bigrams ("th", "he", "in", "er", "an") in 5-minute blocks, 4 days per week, focusing on rolling adjacent fingers cleanly.',
  },
  {
    wpm: 65,
    percentile: 74,
    rank: 'A',
    tierName: 'Skilled Knowledge Worker',
    uniqueIntro:
      'Clocking 65 WPM places you comfortably inside the top quarter of adult typists. Across a 4-hour writing workday, upgrading from 40 WPM to 65 WPM saves roughly 45 minutes of pure mechanical input time every single week.',
    benchmarkNote:
      'At 65 WPM you are 62% faster than the 40 WPM general average, 15 WPM behind the 80 WPM developer norm, and 55 WPM off competitive 120 WPM speeds.',
    hardwareTip:
      'Swap glossy worn ABS keycaps for textured PBT caps ($25 to $45) so fingertips maintain crisp traction during rapid row transitions.',
    trainingDrill:
      'Use Ctrl+Backspace (or Option+Delete on macOS) to clear full mistyped words in one stroke instead of tapping Backspace 6 times, instantly reclaiming 4 to 7 WPM.',
  },
  {
    wpm: 70,
    percentile: 79,
    rank: 'A',
    tierName: 'Fast Touch Typist',
    uniqueIntro:
      'Seventy words per minute (350 characters per minute) indicates true touch-typing fluency where common words fire as single motor chunks rather than individual letters. Writers, editors, and programmers frequently cruise comfortably around 70 WPM.',
    benchmarkNote:
      'Scoring 70 WPM beats 79% of users, runs 1.75x faster than the 40 WPM adult baseline, and sits just 10 WPM below the 80 WPM engineering benchmark.',
    hardwareTip:
      'Verify that your keyboard polls at 1000 Hz with full N-key rollover (NKRO); cheap 2-key-rollover membrane boards begin dropping fast overlapping rolls around 70 to 80 WPM.',
    trainingDrill:
      'Alternate one slow 99%-accuracy run with one push-speed run for 10 minutes daily to break through the classic 70 WPM plateau.',
  },
  {
    wpm: 75,
    percentile: 83,
    rank: 'A',
    tierName: 'High-Productivity Tier',
    uniqueIntro:
      'At 75 WPM (6.25 keystrokes every second), keyboard input stops lagging behind your internal monologue during emails, chat, and documentation. Breaking past 75 WPM usually requires cleaning up weak ring-finger and pinky transitions on keys like P, Q, Z, and punctuation.',
    benchmarkNote:
      'A 75 WPM result outpaces 83% of typists, stands 88% above the 40 WPM average, and sits right on the doorstep of the 80 WPM software engineer standard.',
    hardwareTip:
      'Test a 50g to 55g spring weight versus a 40g light linear; many 75 WPM typists cut accidental adjacent-key typos by 30% when moving to slightly firmer tactile feedback.',
    trainingDrill:
      'Dedicate 5 minutes per session to alternating-hand rhythm drills and capitalized punctuation so real-world prose matches your lowercase benchmark.',
  },
  {
    wpm: 80,
    percentile: 87,
    rank: 'A',
    tierName: 'Software Developer Benchmark',
    uniqueIntro:
      'Eighty words per minute (400 characters per minute) is the widely recognized benchmark for veteran software engineers, technical journalists, and court-ready typists. At 80 WPM you sustain nearly 7 keystrokes per second with controlled finger economy.',
    benchmarkNote:
      'Scoring 80 WPM doubles the 40 WPM adult average (top 13%), trails elite 100 WPM typists by 20 WPM, and sits 40 WPM behind competitive 120 WPM sprinters.',
    hardwareTip:
      'Consider a 75% or TKL mechanical layout so your mouse sits closer to shoulder width, keeping posture balanced during long coding and writing sessions.',
    trainingDrill:
      'Record 5 consecutive 30-second runs and identify the 3 specific words that caused hesitation; isolating weak trigrams unlocks the jump from 80 to 90 WPM.',
  },
  {
    wpm: 85,
    percentile: 90,
    rank: 'S',
    tierName: 'Top-Decile Typist',
    uniqueIntro:
      'Hitting 85 WPM lifts you squarely into the top 10% of English keyboard users worldwide. At 7.1 keystrokes per second, your motor cortex pre-queues entire 5-letter syllables while your eyes are already scanning two words downstream.',
    benchmarkNote:
      'At 85 WPM you outrun 90% of test takers, more than double the 40 WPM general average, and exceed the 80 WPM developer benchmark by 5 WPM.',
    hardwareTip:
      'Check keycap profile height: Cherry profile (lower sculpted curve) reduces finger lift distance by 2 mm to 3 mm compared with tall OEM or SA caps.',
    trainingDrill:
      'Practice 60-second endurance tests twice a week to ensure your 85 WPM pace holds steady beyond 30 seconds without finger cramping.',
  },
  {
    wpm: 90,
    percentile: 92.5,
    rank: 'S',
    tierName: 'Pro-Grade Speed',
    uniqueIntro:
      'Ninety words per minute equals 7.5 keystrokes every second, fast enough to transcribe live meetings nearly verbatim on a standard QWERTY layout. Typists in the 90 WPM bracket almost always maintain 97%+ accuracy because every error breaks high-speed flow state.',
    benchmarkNote:
      'Scoring 90 WPM places you in the top 7.5% globally, runs 2.25x faster than the 40 WPM adult average, and leaves only 10 WPM to crack the century mark.',
    hardwareTip:
      'Lubed linear switches (42g to 50g) or Hall-Effect magnetic switches with a 1.2 mm actuation point trim key-press latency and smooth out rapid finger rolls.',
    trainingDrill:
      'Use burst-chaining drills: type 10-word clusters at 105 WPM with a 1-second pause between clusters so your fingers experience 100+ WPM motor timing cleanly.',
  },
  {
    wpm: 95,
    percentile: 94.5,
    rank: 'S',
    tierName: 'Century-Club Doorstep',
    uniqueIntro:
      'Clocking 95 WPM (475 characters per minute) puts you within a single breath of the iconic 100 WPM milestone. At this level, minor inefficiencies like always using the same thumb for Space or over-reaching with the left pinky are usually the only barriers left.',
    benchmarkNote:
      'At 95 WPM you sit in the top 5.5% of typists, 2.38x faster than the 40 WPM general average and 15 WPM faster than the typical 80 WPM programmer.',
    hardwareTip:
      'Ensure OS key-repeat delay and USB power management are clean, and use a wired USB-C mechanical connection to avoid occasional Bluetooth packet coalescing.',
    trainingDrill:
      'Run three 30-second benchmarks per day focusing on keeping accuracy strictly above 97.5%; shaving two typos from a 95 WPM run immediately produces 101+ WPM.',
  },
  {
    wpm: 100,
    percentile: 96.2,
    rank: 'S',
    tierName: '100 WPM Century Club',
    uniqueIntro:
      'Breaking 100 WPM (500 characters per minute, or 8.33 keystrokes per second) is the gold-standard badge of typing mastery. Fewer than 4% of adult computer users ever post a clean 100 WPM net score with real punctuation and accuracy.',
    benchmarkNote:
      'Scoring 100 WPM puts you 2.5x ahead of the 40 WPM human average, 20 WPM faster than the 80 WPM developer norm, and into the gateway of competitive typing ladders.',
    hardwareTip:
      'Hall-Effect keyboards with Rapid Trigger (resetting the key within 0.1 mm of upward release) shine above 100 WPM by making double-letter words like "little" and "letter" crisp.',
    trainingDrill:
      'Train weak same-finger bigrams ("de", "ed", "ce", "ec", "lo", "ol") using alternate fingerings where comfortable to push cleanly past 110 WPM.',
  },
  {
    wpm: 110,
    percentile: 97.8,
    rank: 'S+',
    tierName: 'Elite Speed Typist',
    uniqueIntro:
      'At 110 WPM your fingers strike 9.17 keys per second with sub-110 ms inter-keystroke intervals. Reaching this tier demands automatic whole-word motor programs, dynamic finger optimization for awkward QWERTY stacks, and minimal finger hover height.',
    benchmarkNote:
      'A 110 WPM net score ranks inside the top 2.2% globally, running 2.75x faster than the 40 WPM general adult average and 30 WPM ahead of typical software engineers.',
    hardwareTip:
      'Low-friction linear switches (38g to 45g) mounted on a firm aluminum or FR4 plate give crisp bottom-out feedback that keeps 9+ keys/sec rhythms locked in.',
    trainingDrill:
      'Mix 15-second peak overspeed intervals (pushing 125+ WPM) with 60-second controlled runs at 105 WPM to widen both ceiling and stamina.',
  },
  {
    wpm: 120,
    percentile: 98.9,
    rank: 'S+',
    tierName: 'Competitive Typing Tier',
    uniqueIntro:
      'Typing 120 WPM means delivering 10.0 keystrokes every single second, matching competitive Monkeytype and TypeRacer leaderboard regulars. At this pace, reading two to three words ahead is mandatory because visual processing becomes the primary speed constraint.',
    benchmarkNote:
      'Scoring 120 WPM triples the 40 WPM global adult baseline (top 1.1%), beats 80 WPM developers by 50%, and sits within 30 WPM of national tournament finalists.',
    hardwareTip:
      'Full 1000 Hz to 8000 Hz wired keyboards with 1.0 mm to 1.4 mm actuation distance remove switch travel overhead that becomes tangible above 10 keys per second.',
    trainingDrill:
      'Track your raw WPM versus net WPM spread across 10 runs; tightening that gap below 4 WPM through disciplined 98.5% accuracy yields faster gains than reckless mashing.',
  },
  {
    wpm: 130,
    percentile: 99.4,
    rank: 'S+',
    tierName: 'Master Leaderboard Speed',
    uniqueIntro:
      'Clocking 130 WPM (650 characters per minute, 10.83 keystrokes per second) places you inside the fastest 0.6% of typists globally. Very few hands execute this cadence without custom alt-fingering for QWERTY same-finger collisions like "un", "my", and "br".',
    benchmarkNote:
      'At 130 WPM you type 3.25x faster than the 40 WPM adult average, 50 WPM quicker than the 80 WPM developer norm, and firmly inside competitive tournament territory.',
    hardwareTip:
      'Pair a 1000 Hz+ NKRO keyboard with a 144 Hz or 240 Hz monitor so the caret glides smoothly across text with zero 60 Hz motion smear while your eyes read ahead.',
    trainingDrill:
      'Spend 10 minutes practicing expanded vocabulary (top 5,000 English words rather than just top 200) so unfamiliar letter sequences do not stall your 130 WPM rhythm.',
  },
  {
    wpm: 150,
    percentile: 99.9,
    rank: 'S+',
    tierName: 'World-Class Apex Typist',
    uniqueIntro:
      'Reaching 150 WPM equals 750 characters per minute (12.5 keystrokes every second), placing you in the top 0.1% of keyboard operators on Earth. Sustaining 150 WPM over real prose requires instantaneous phrase chunking, zero hesitation on transitions, and 98%+ precision.',
    benchmarkNote:
      'A 150 WPM score runs 3.75x faster than the 40 WPM global average, nearly doubles the 80 WPM developer benchmark, and approaches international typing championship finals.',
    hardwareTip:
      'At 12.5 keys/sec (80 ms average interval, with rolls under 25 ms), wired 1000 Hz to 8000 Hz polling, true NKRO, and low-travel linear or Hall-Effect switches are essential.',
    trainingDrill:
      'Protect finger tendons with 2-minute warm-ups at 90 WPM before attempting 150+ WPM sprints, and limit peak-speed leaderboard grinds to 20 minutes per session.',
  },
];

function buildReactionPages(): ScorePage[] {
  return REACTION_SEEDS.map((s) => {
    const label = `${s.ms} ms Reaction Time`;
    const isGood =
      s.ms <= 160
        ? 'pro-grade esports speed'
        : s.ms <= 200
          ? 'top-decile fast reflexes'
          : s.ms <= 260
            ? 'solid desktop range'
            : 'above desktop median (check input lag)';
    const title = `Is ${s.ms} ms Reaction Time Good? Top ${(100 - s.percentile).toFixed(1)}% Rank & Benchmarks`;
    const metaDesc = `${s.ms} ms reaction time ranks in the ${s.percentile}th percentile (${s.rank} Tier). Compare ${s.ms} ms against F1 drivers (180 ms), esports pros, and test live.`;
    return {
      slug: `${s.ms}ms-reaction-time`,
      kind: 'reaction',
      value: s.ms,
      unit: 'ms',
      label,
      percentile: s.percentile,
      rank: s.rank,
      tierName: s.tierName,
      title,
      metaDesc: metaDesc.slice(0, 155),
      uniqueIntro: s.uniqueIntro,
      benchmarkNote: s.benchmarkNote,
      hardwareTip: s.hardwareTip,
      trainingDrill: s.trainingDrill,
      faqs: [
        {
          q: `Is a ${s.ms} ms reaction time considered good?`,
          a: `Yes or no depends on your hardware and goal: ${s.ms} ms sits in the ${s.percentile}th percentile (${s.tierName}, ${isGood}). Compared to the 255 ms global desktop median, ${s.ms} ms is ${s.ms <= 255 ? `${255 - s.ms} ms faster` : `${s.ms - 255} ms slower`}.`,
        },
        {
          q: `How does ${s.ms} ms compare to Formula 1 drivers and pro gamers?`,
          a: s.benchmarkNote,
        },
        {
          q: `Can hardware upgrades improve a ${s.ms} ms browser score?`,
          a: s.hardwareTip,
        },
      ],
    };
  });
}

function buildCpsPages(): ScorePage[] {
  return CPS_SEEDS.map((s) => {
    const label = `${s.cps} CPS Click Speed`;
    const title = `Is ${s.cps} CPS Good? ${s.cps} Clicks Per Second Rank, Percentile & Tips`;
    const metaDesc = `${s.cps} CPS ranks in the ${s.percentile}th percentile (${s.rank} Tier). See how ${s.cps} clicks per second compares to regular, jitter, and butterfly clicking, plus test live.`;
    return {
      slug: `${s.cps}-cps`,
      kind: 'cps',
      value: s.cps,
      unit: 'CPS',
      label,
      percentile: s.percentile,
      rank: s.rank,
      tierName: s.tierName,
      title,
      metaDesc: metaDesc.slice(0, 155),
      uniqueIntro: s.uniqueIntro,
      benchmarkNote: s.benchmarkNote,
      hardwareTip: s.hardwareTip,
      trainingDrill: s.trainingDrill,
      faqs: [
        {
          q: `Is ${s.cps} CPS considered fast?`,
          a: `${s.cps} clicks per second places you in the ${s.percentile}th percentile (${s.tierName}). The everyday desktop average sits near 6.5 CPS, so ${s.cps} CPS is ${s.cps >= 6.5 ? `${(s.cps - 6.5).toFixed(1)} CPS above average` : `${(6.5 - s.cps).toFixed(1)} CPS below average`}.`,
        },
        {
          q: `Which clicking method typically hits ${s.cps} CPS?`,
          a: s.cps <= 8
            ? `Most users achieve ${s.cps} CPS using standard single-finger regular clicking on a desktop mouse without forearm tension.`
            : s.cps <= 13
              ? `${s.cps} CPS is typically achieved with controlled jitter clicking or clean single-click two-finger butterfly alternation.`
              : `${s.cps} CPS almost always relies on fast alternating butterfly clicking (often with 2 ms to 4 ms mechanical debounce) or short drag-click bursts.`,
        },
        {
          q: `How can I improve past ${s.cps} CPS safely?`,
          a: s.trainingDrill,
        },
      ],
    };
  });
}

function buildTypingPages(): ScorePage[] {
  return TYPING_SEEDS.map((s) => {
    const label = `${s.wpm} WPM Typing Speed`;
    const title = `Is ${s.wpm} WPM Good? ${s.wpm} Words Per Minute Percentile & Benchmarks`;
    const metaDesc = `${s.wpm} WPM ranks in the ${s.percentile}th percentile (${s.rank} Tier). Compare ${s.wpm} words per minute against adult, office, and developer norms, and test live.`;
    return {
      slug: `${s.wpm}-wpm`,
      kind: 'typing',
      value: s.wpm,
      unit: 'WPM',
      label,
      percentile: s.percentile,
      rank: s.rank,
      tierName: s.tierName,
      title,
      metaDesc: metaDesc.slice(0, 155),
      uniqueIntro: s.uniqueIntro,
      benchmarkNote: s.benchmarkNote,
      hardwareTip: s.hardwareTip,
      trainingDrill: s.trainingDrill,
      faqs: [
        {
          q: `Is ${s.wpm} WPM a good typing speed?`,
          a: `${s.wpm} WPM (${s.wpm * 5} characters per minute) ranks in the ${s.percentile}th percentile (${s.tierName}). Against the 40 WPM adult baseline, ${s.wpm} WPM is ${s.wpm >= 40 ? `${Math.round((s.wpm / 40) * 100)}% of average pace` : `${40 - s.wpm} WPM under the adult average`}.`,
        },
        {
          q: `Is ${s.wpm} WPM fast enough for professional jobs?`,
          a: s.wpm >= 60
            ? `Yes. Most office, customer operations, writing, and software engineering roles look for 55 to 70 WPM; ${s.wpm} WPM meets or exceeds professional fluency standards.`
            : `For general roles 40 to 50 WPM is usable, though specialized administrative, transcription, or customer support roles typically request 60+ WPM with 96% accuracy.`,
        },
        {
          q: `How do I move up from ${s.wpm} WPM?`,
          a: s.trainingDrill,
        },
      ],
    };
  });
}

export const SCORE_PAGES: ScorePage[] = [
  ...buildReactionPages(),
  ...buildCpsPages(),
  ...buildTypingPages(),
];

export const COMPARE_PAGES: ComparePage[] = [
  {
    slug: 'f1-driver-vs-average-reaction-time',
    title: 'F1 Driver vs Average Human Reaction Time (Telemetry Data) | ReflexGauge',
    metaDesc:
      'Compare Formula 1 driver reaction time (180 ms lights-out) against the 255 ms average human desktop score. Includes cockpit biomechanics and live test.',
    h1: 'Formula 1 Driver vs Average Human Reaction Time',
    colA: 'Formula 1 Driver',
    colB: 'Average Adult (Desktop)',
    testMode: 'reaction',
    source: 'FIA World Motorsport Physiology & Cockpit Launch Telemetry',
    sourceYear: '2025',
    uniqueIntro:
      'When the five red starting lights switch off on a Formula 1 grid, drivers release twin clutch paddles in roughly 180 ms to 210 ms under extreme heart rates above 160 bpm. That gap against the 255 ms desktop human average looks modest on paper (about 75 ms), yet at 200 mph on track 75 ms equals nearly 22 feet of tarmac before an ordinary driver even begins moving a limb.',
    rows: [
      { metric: 'Simple Visual Reaction (Median)', a: '180 ms', b: '255 ms', delta: '-75 ms (-29%)' },
      { metric: 'Elite Peak Single Trial', a: '145 ms to 165 ms', b: '205 ms to 225 ms', delta: '-60 ms faster' },
      { metric: 'Choice Reaction (Complex Cue)', a: '260 ms to 310 ms', b: '380 ms to 460 ms', delta: '-130 ms faster' },
      { metric: 'False-Start Tolerance', a: '0% (FIA 100 ms sensor)', b: '5% to 8% browser norm', delta: 'Strict penalty' },
      { metric: 'Distance Traveled at 100 km/h', a: '5.0 meters', b: '7.1 meters', delta: '2.1 m shorter' },
      { metric: 'Resting Conditioning Hours/Week', a: '12 to 18 hours', b: '1 to 3 hours', delta: '+13 hours/wk' },
    ],
    takeaway:
      'Formula 1 drivers do not possess superhuman optic nerves; their 75 ms advantage comes from combining top-5% visual speed with years of Batak peripheral training, neck-stabilized gaze control, and zero hesitation under high adrenaline.',
    methodology:
      'FIA launch measurements track the delta between the random 0.2s to 3.0s lights-out trigger and clutch-paddle travel past 10% engagement. Desktop human norms reflect 5-trial visual color-change medians collected on 60 Hz to 144 Hz monitors (where 25 ms to 40 ms of display overhead sits inside the browser total).',
    deepDivePoints: [
      'A 180 ms F1 launch includes physical paddle release travel (roughly 12 mm to 18 mm) through racing gloves, meaning raw neural detection is often closer to 150 ms.',
      'Under FIA sporting rules, reacting faster than roughly 100 ms triggers a jump-start sensor review because human visual phototransduction cannot complete below ~110 ms.',
      'During a 90-minute Grand Prix at 50 C cockpit temperatures, hydration loss of 2% to 3% bodyweight can slow driver reflexes by 15 ms to 25 ms if fluid intake lapses.',
      'Everyday users on a 240 Hz desktop monitor can legitimately match 180 ms in a simple color-change test, though F1 drivers still dominate multi-choice peripheral tasks by over 100 ms.',
    ],
    faqs: [
      {
        q: 'What is the fastest recorded Formula 1 start reaction time?',
        a: 'Race telemetry has logged standout starts around 150 ms to 190 ms (including Valtteri Bottas in Austria at 201 ms and several sub-190 ms launches), though exact FIA sensor baselines include clutch-bite timing.',
      },
      {
        q: 'Can a regular gamer beat an F1 driver on a browser reaction test?',
        a: 'Yes on a simple single-cue color test with a 240 Hz monitor and 1000 Hz mouse. Competitive FPS players frequently average 155 ms to 175 ms, whereas F1 drivers excel in multi-stimulus decision speed under 5G physical loads.',
      },
      {
        q: 'Why do F1 drivers use Batak light boards?',
        a: 'Batak boards train peripheral visual acquisition and hand-eye reach across a 180-degree field of view for 60-second intervals, targeting choice reaction rather than staring at one central square.',
      },
      {
        q: 'Does age slow down F1 drivers?',
        a: 'Simple reaction speed slows modestly by 2 ms to 3 ms per year past age 25, which veteran drivers in their late 30s and 40s offset through pattern recognition and track anticipation.',
      },
    ],
  },
  {
    slug: 'valorant-pro-vs-average-reaction-time',
    title: 'Valorant & CS2 Pro vs Average Gamer Reaction Time | ReflexGauge',
    metaDesc:
      'Compare Valorant and CS2 esports pro reaction time (165 ms) against casual gamers (245 ms). Breakdown of 360 Hz LAN hardware, angle holding, and live test.',
    h1: 'Valorant & CS2 Pro vs Average Gamer Reaction Time',
    colA: 'Tier-1 FPS Pro (LAN)',
    colB: 'Average PC Gamer',
    testMode: 'reaction',
    source: 'NVIDIA Reflex System Latency Whitepaper & Pro Combine Telemetry',
    sourceYear: '2025',
    uniqueIntro:
      'In tactical shooters like Valorant and Counter-Strike 2, a single rifle duel ends in under 250 ms. Tier-1 professionals average roughly 165 ms on simple visual tests (and 190 ms to 220 ms on in-game angle peeks), compared with 245 ms for average ranked PC players. Roughly half of that 80 ms gulf is trained neural focus, while the other half is an ultra-low-latency 360 Hz LAN rig.',
    rows: [
      { metric: 'Simple Visual Reaction (Median)', a: '165 ms', b: '245 ms', delta: '-80 ms (-33%)' },
      { metric: 'Typical Display Refresh Rate', a: '360 Hz (2.78 ms/frame)', b: '60 Hz to 144 Hz', delta: 'Up to 14 ms saved' },
      { metric: 'Total PC + Monitor System Latency', a: '8 ms to 14 ms', b: '32 ms to 55 ms', delta: '-28 ms average' },
      { metric: 'Mouse Polling & Switch Delay', a: '4000 Hz / 0.2 ms optical', b: '125 Hz to 1000 Hz / 8 ms', delta: '-7 ms average' },
      { metric: 'In-Game Time-to-Damage (Peek)', a: '195 ms to 235 ms', b: '310 ms to 420 ms', delta: '-140 ms in duel' },
      { metric: 'Crosshair Placement Accuracy', a: 'Head-level 92% of peeks', b: 'Body-level 55% of peeks', delta: 'Zero flick delay' },
    ],
    takeaway:
      'Hardware accounts for 25 ms to 35 ms of a pro player’s edge, but disciplined crosshair placement and pre-aiming eliminate 100+ ms of mouse-movement travel that casual players mistake for slow reflexes.',
    methodology:
      'Pro figures combine LAN combine reaction tests run on 240 Hz to 360 Hz OLED/TN panels with NVIDIA Reflex system-latency measurements (click-to-photon). Average PC gamer scores represent desktop browser medians across mixed 60 Hz to 144 Hz setups.',
    deepDivePoints: [
      'Moving from a 60 Hz office display with V-Sync on (~45 ms system lag) to a 240 Hz NVIDIA Reflex rig (~12 ms) immediately removes ~33 ms before biological skill changes at all.',
      'In Valorant and CS2, holding a tight 8 px gap with an Operator requires ~160 ms to 180 ms total click-to-shot timing; holding wider by 15 px compensates for a 220 ms reaction speed.',
      'Pro players exhibit much lower trial-to-trial variance (standard deviation under 14 ms) than casual players (28 ms to 45 ms), preventing random 340 ms lapses during clutch rounds.',
      'Structured 10-minute warm-ups combining visual reaction checks with 30-target precision grids tighten consistency by 10% to 15% over cold starts.',
    ],
    faqs: [
      {
        q: 'Do you need a 150 ms reaction time to reach Radiant or Global Elite?',
        a: 'No. Hundreds of Radiant and Faceit Level 10 players test between 190 ms and 230 ms. Sound cues, minimap timing, and crosshair placement outweigh a 30 ms raw reflex gap.',
      },
      {
        q: 'Why do pros use 360 Hz and 540 Hz monitors?',
        a: 'Higher refresh rates shrink frame scanout to 1.85 ms to 2.78 ms and sharply cut sample-and-hold motion blur, letting players spot a peeking shoulder 1 to 2 frames earlier.',
      },
      {
        q: 'What is the average reaction time of a Silver or Gold player?',
        a: 'Casual ranked players typically score between 220 ms and 270 ms on standard home setups, heavily influenced by whether they play on a 60 Hz laptop or a 144 Hz desktop.',
      },
      {
        q: 'Does NVIDIA Reflex affect browser reaction tests?',
        a: 'NVIDIA Reflex operates inside supported game engines, whereas browser tests benefit most from disabling V-Sync, running native 144 Hz/240 Hz desktop refresh, and using hardware-accelerated Chromium.',
      },
    ],
  },
  {
    slug: '60hz-vs-144hz-vs-240hz-reaction-time',
    title: '60Hz vs 144Hz vs 240Hz Reaction Time Latency Breakdown | ReflexGauge',
    metaDesc:
      'Exact millisecond math comparing 60Hz (16.67 ms), 144Hz (6.94 ms), and 240Hz (4.17 ms) monitors in reaction time tests. Learn where the biggest gains stop.',
    h1: '60Hz vs 144Hz vs 240Hz Monitor Impact on Reaction Time',
    colA: '60 Hz Office Monitor',
    colB: '144 Hz / 240 Hz Gaming Panel',
    testMode: 'reaction',
    source: 'NVIDIA Reflex System Latency & Blur Busters Display Scanout Research',
    sourceYear: '2025',
    uniqueIntro:
      'Upgrading from a 60 Hz display to a 144 Hz or 240 Hz panel is the single highest-impact hardware change for browser and gaming reaction scores. While frame interval math drops from 16.67 ms at 60 Hz to 6.94 ms at 144 Hz and 4.17 ms at 240 Hz, real-world score improvements are even larger (often 20 ms to 35 ms) because budget 60 Hz monitors also carry slower pixel transitions and triple-buffered OS compositing.',
    rows: [
      { metric: 'Frame Refresh Interval', a: '16.67 ms (60 Hz)', b: '6.94 ms (144 Hz) / 4.17 ms (240 Hz)', delta: '-9.7 ms to -12.5 ms' },
      { metric: 'Average Frame-Wait Penalty', a: '8.33 ms', b: '3.47 ms / 2.08 ms', delta: '-4.9 ms to -6.3 ms' },
      { metric: 'Typical Grey-to-Grey Pixel Time', a: '8 ms to 16 ms', b: '1 ms to 4 ms (0.3 ms OLED)', delta: '-7 ms to -14 ms' },
      { metric: 'Browser Compositor Buffer (2 Frames)', a: '33.3 ms worst-case', b: '13.9 ms (144 Hz) / 8.3 ms (240 Hz)', delta: '-19 ms to -25 ms' },
      { metric: 'Measured Browser Score Delta', a: 'Baseline (e.g. 245 ms)', b: '220 ms (144 Hz) / 212 ms (240 Hz)', delta: '-25 ms to -33 ms' },
      { metric: 'Typical Street Price (2026)', a: '$110 to $180', b: '$160 (144 Hz) / $260 (240 Hz)', delta: 'Best ROI at 144–240 Hz' },
    ],
    takeaway:
      'Moving from 60 Hz to 144 Hz delivers roughly 75% of all display latency savings in one leap; stepping from 144 Hz to 240 Hz trims another 6 ms to 10 ms plus noticeably cleaner tracking clarity.',
    methodology:
      'Values combine theoretical scanout math (1000 / Hz) with high-speed 1000 fps camera click-to-photon benchmarks across IPS, TN, and OLED monitors running Chromium with standard DWM/macOS compositing.',
    deepDivePoints: [
      'A 60 Hz panel refreshes only once every 16.67 ms, and desktop window managers often hold 1 to 2 frames in a swap chain, creating 25 ms to 45 ms of invisible lag.',
      'The jump from 60 Hz to 144 Hz saves 9.73 ms per single frame; jumping from 144 Hz to 240 Hz saves a smaller 2.77 ms per frame, illustrating classic diminishing returns.',
      'OLED panels at 240 Hz achieve near-instant 0.3 ms pixel transitions, eliminating the 4 ms to 7 ms liquid-crystal grey-to-grey lag still present on standard IPS displays.',
      'Many 144 Hz+ monitors ship set to 60 Hz by default in Windows Display Settings or macOS Displays until you manually select the native refresh rate.',
    ],
    faqs: [
      {
        q: 'How many milliseconds does 144 Hz save over 60 Hz?',
        a: 'Between faster frame scanout, shorter OS compositor buffering, and quicker pixel transitions, moving from a typical 60 Hz office screen to a 144 Hz gaming display saves 18 ms to 30 ms in real browser reaction tests.',
      },
      {
        q: 'Is 240 Hz worth it over 144 Hz for reaction speed?',
        a: 'Expect an additional 5 ms to 10 ms reduction moving from 144 Hz IPS to 240 Hz IPS or OLED. It matters most for competitive FPS players and speed-testers pushing below 180 ms.',
      },
      {
        q: 'Can my browser actually run at 144 Hz or 240 Hz?',
        a: 'Yes. Modern Chrome, Edge, Firefox, and Safari synchronize requestAnimationFrame to your active display refresh rate (144 Hz, 240 Hz, or 360 Hz) as long as battery saver mode is off.',
      },
      {
        q: 'Why does HDMI sometimes cap my 144 Hz monitor at 60 Hz?',
        a: 'Older HDMI 1.4 cables or dock adapters frequently cap 1440p or 4K monitors at 60 Hz. Using a DisplayPort 1.4 or HDMI 2.1 cable directly to the GPU unlocks full refresh speed.',
      },
    ],
  },
  {
    slug: 'reaction-time-by-age',
    title: 'Reaction Time by Age Chart (18 to 70+ Years Old Norms) | ReflexGauge',
    metaDesc:
      'See average visual reaction time by age from 18 to 70+ years based on peer-reviewed datasets. Find your age-adjusted percentile and test live.',
    h1: 'Human Visual Reaction Time by Age (18 to 70+ Chart)',
    colA: 'Young Adult Peak (18–24)',
    colB: 'Age-Adjusted Cohort Norm',
    testMode: 'reaction',
    source: 'Thompson, Blair & Henrey (2014) PLOS ONE & Kosinski (2013) Review',
    sourceYear: '2014',
    uniqueIntro:
      'Human visual reaction speed peaks in the early twenties (roughly age 20 to 24) and lengthens gradually by 2 ms to 4 ms per year afterward as myelinated nerve conduction and motor initiation slow. Crucially, the famous PLOS ONE study of 3,305 players showed that while raw speed begins declining around age 24, older adults routinely compensate with smarter anticipation and tighter consistency.',
    rows: [
      { metric: 'Ages 18 to 24 (Biological Peak)', a: '215 ms to 235 ms', b: 'Desktop Reference', delta: 'Baseline Peak' },
      { metric: 'Ages 25 to 34', a: '215 ms to 235 ms', b: '235 ms to 255 ms', delta: '+18 ms (+8%)' },
      { metric: 'Ages 35 to 44', a: '215 ms to 235 ms', b: '250 ms to 275 ms', delta: '+35 ms (+15%)' },
      { metric: 'Ages 45 to 54', a: '215 ms to 235 ms', b: '270 ms to 295 ms', delta: '+55 ms (+24%)' },
      { metric: 'Ages 55 to 64', a: '215 ms to 235 ms', b: '295 ms to 325 ms', delta: '+80 ms (+35%)' },
      { metric: 'Ages 65 and Older', a: '215 ms to 235 ms', b: '325 ms to 370 ms', delta: '+115 ms (+50%)' },
    ],
    takeaway:
      'Simple visual reaction time slows by roughly 20 ms to 30 ms per decade past age 24, yet lifestyle factors like aerobic fitness, 8 hours of sleep, and a 144 Hz display can easily offset 15+ years of age-related drift.',
    methodology:
      'Ranges combine laboratory simple-reaction datasets summarized by Robert J. Kosinski (Clemson University) with desktop browser display offsets (~30 ms) so values match real-world ReflexGauge scores.',
    deepDivePoints: [
      'Children aged 8 to 14 typically clock slower than young adults (260 ms to 340 ms) because prefrontal myelin sheaths continue maturing into the early twenties.',
      'A physically active 45-year-old using a 144 Hz monitor frequently beats a sleep-deprived 20-year-old on a 60 Hz laptop by 30 ms to 50 ms.',
      'Choice reaction time (deciding between two or more stimuli) slows faster with age than single-stimulus visual reaction, making cognitive games like Aim Trainer and Number Memory high-value drills.',
      'Regular cardiovascular exercise (150 minutes per week) is strongly correlated with preserved white-matter integrity and faster middle-age response speed.',
    ],
    faqs: [
      {
        q: 'At what exact age does reaction time peak?',
        a: 'Large-scale motor studies place peak simple and cognitive-motor reaction speed around age 22 to 24, followed by a smooth, gradual slope rather than a sudden drop.',
      },
      {
        q: 'What is a good reaction time for a 40-year-old?',
        a: 'On a desktop computer, 250 ms to 275 ms is squarely average for age 40, while anything under 225 ms places a 40-year-old in the top 15% of their age bracket.',
      },
      {
        q: 'Can older adults improve their reaction time?',
        a: 'Yes. Consistent aerobic fitness, 7 to 8 hours of sleep, hydration, and regular visual-motor practice reliably trim 15 ms to 35 ms off untrained scores at any age.',
      },
      {
        q: 'Why do teenage esports players retire in their late 20s?',
        a: 'Usually burnout, 10-hour daily practice schedules, and career transitions rather than raw biology; a 15 ms age shift over 8 years is smaller than the difference between two monitors.',
      },
    ],
  },
  {
    slug: 'hearing-frequency-by-age',
    title: 'Hearing Frequency by Age Chart (8 kHz to 20 kHz ISO 7029) | ReflexGauge',
    metaDesc:
      'Explore upper hearing frequency limits by age from 20 kHz down to 8 kHz mapped to ISO 7029:2017 norms. Test your ears live with pure Web Audio sine tones.',
    h1: 'Upper Hearing Frequency Limit by Age (ISO 7029 Norms)',
    colA: 'Age Group',
    colB: 'Typical Audible Cutoff',
    testMode: 'hearing',
    source: 'ISO 7029:2017 Acoustics — Statistical Distribution of Hearing Thresholds by Age',
    sourceYear: '2017',
    uniqueIntro:
      'Age-related high-frequency hearing decline (presbycusis) begins at the base of the cochlea where hair cells transduce the highest pitches first. While teenagers commonly detect the 17.4 kHz "mosquito tone" cleanly, most adults lose roughly 1,000 Hz to 1,500 Hz of upper cutoff per decade, making an 8 kHz to 20 kHz sine sweep a quick non-clinical snapshot of cochlear sensitivity.',
    rows: [
      { metric: 'Under 20 Years Old', a: 'Teens & Youth', b: '17,500 Hz to 20,000 Hz', delta: 'Full audible band' },
      { metric: 'Ages 20 to 29', a: 'Young Adults', b: '16,000 Hz to 17,500 Hz', delta: '-2.0 kHz vs peak' },
      { metric: 'Ages 30 to 39', a: 'Thirties', b: '14,500 Hz to 16,000 Hz', delta: '-3.5 kHz vs peak' },
      { metric: 'Ages 40 to 49', a: 'Forties', b: '12,500 Hz to 14,500 Hz', delta: '-5.5 kHz vs peak' },
      { metric: 'Ages 50 to 59', a: 'Fifties', b: '10,500 Hz to 12,500 Hz', delta: '-7.5 kHz vs peak' },
      { metric: 'Ages 60 and Older', a: 'Sixties+', b: '8,000 Hz to 10,500 Hz', delta: '-10.0 kHz vs peak' },
    ],
    takeaway:
      'Losing 16 kHz to 19 kHz sensitivity is a normal biological aging curve and rarely affects speech comprehension (which lives mostly between 300 Hz and 4,000 Hz), though sudden drops below 10 kHz warrant a clinical audiogram.',
    methodology:
      'ReflexGauge synthesizes pure uncompressed floating-point sine waves via Web Audio API OscillatorNode (48 kHz sample rate), avoiding the MP3/AAC psychoacoustic compression that strips frequencies above 16 kHz on YouTube videos.',
    deepDivePoints: [
      'Standard YouTube AAC audio encoders frequently low-pass filter audio around 16 kHz to 16.5 kHz, making Web Audio pure synthesis vastly more accurate than video tests.',
      'Phone speakers and cheap laptop drivers roll off sharply above 14 kHz; always test with wired over-ear headphones or studio IEMs at a safe 25% to 35% volume.',
      'Chronic exposure above 85 dB (concerts, loud earbuds, power tools) accelerates high-frequency hair-cell wear by 10 to 20 years compared with protected ears.',
      'This browser sweep is an educational screening gauge, not a medical audiometer; consult a licensed audiologist for calibrated dB HL threshold testing.',
    ],
    faqs: [
      {
        q: 'What frequency is the famous mosquito tone?',
        a: 'The classic mosquito tone sits at 17.4 kHz (17,400 Hz), chosen specifically because most listeners under age 25 hear it clearly while most adults over 35 cannot detect it at normal volume.',
      },
      {
        q: 'Why could I hear 16 kHz on headphones but not on laptop speakers?',
        a: 'Small laptop tweeters physically drop off steeply above 13 kHz to 15 kHz. Headphones or in-ear monitors with drivers rated to 20 kHz are required for valid upper-band checks.',
      },
      {
        q: 'Does Bluetooth affect a 18 kHz hearing test?',
        a: 'Yes. Basic SBC Bluetooth codecs sometimes attenuate or distort tones above 16 kHz. Wired 3.5 mm or USB-C DAC headphones yield the cleanest sine wave.',
      },
      {
        q: 'Can high-frequency hearing be restored once lost?',
        a: 'Mammalian cochlear hair cells do not regenerate naturally, which makes preventive protection (earplugs at 95+ dB events and keeping headphone volume under 60%) essential.',
      },
    ],
  },
  {
    slug: 'jitter-click-vs-butterfly-click',
    title: 'Jitter Click vs Butterfly Click — CPS & Aim | ReflexGauge',
    metaDesc:
      'Compare jitter clicking (11–14 CPS) vs butterfly clicking (14–20 CPS): mouse requirements, aim stability, wrist strain risk, and live 5s/10s CPS test.',
    h1: 'Jitter Click vs Butterfly Click: Speed, Aim & Ergonomics',
    colA: 'Jitter Clicking',
    colB: 'Butterfly Clicking',
    testMode: 'cps',
    source: 'Competitive Clicking Cadence Telemetry & Mouse Switch Engineering Specs',
    sourceYear: '2026',
    uniqueIntro:
      'Every Minecraft PvP and click-speed enthusiast eventually hits the same fork in the road at 9 CPS: tense the forearm to vibrate one finger (jitter clicking) or alternate two fingers across the left trigger paddle (butterfly clicking). Both methods crush regular 6.5 CPS clicking, yet they impose totally different demands on mouse width, aim stability, and wrist health.',
    rows: [
      { metric: 'Typical Trained Speed (5s–10s)', a: '11 to 14 CPS', b: '14 to 20 CPS (with 2–4 ms debounce)', delta: '+3 to +6 CPS Butterfly' },
      { metric: 'Single-Click Clean Speed (No Double)', a: '11 to 13.5 CPS', b: '11 to 15 CPS', delta: 'Comparable ceiling' },
      { metric: 'Crosshair Aim Stability', a: 'Moderate (micro-shake on cursor)', b: 'Higher (wrist stays relaxed)', delta: 'Butterfly steadier' },
      { metric: 'Mouse Button Width Needed', a: 'Any standard mouse', b: 'Wide 18 mm+ left paddle', delta: 'Jitter more universal' },
      { metric: 'Forearm / Tendon Fatigue (60s)', a: 'High past 15 seconds', b: 'Low to Moderate', delta: 'Butterfly lasts longer' },
      { metric: 'Anti-Cheat Ban Risk on Servers', a: 'Very Low (11–14 CPS)', b: 'Moderate above 15–18 CPS', delta: 'Jitter safer on strict servers' },
    ],
    takeaway:
      'Butterfly clicking wins on peak CPS, endurance, and lower wrist strain if your mouse has a wide left trigger; jitter clicking works on any mouse shape and keeps you safely inside strict 12 to 14 CPS server caps.',
    methodology:
      'Cadence benchmarks compare 5-second and 10-second click intervals recorded at 1000 Hz mouse polling across mechanical switches (4 ms debounce) and optical switches (zero contact bounce).',
    deepDivePoints: [
      'Jitter clicking contracts agonist and antagonist forearm muscles simultaneously to create an 11 to 14 Hz tremor; never practice through sharp wrist pain or numbness.',
      'Butterfly clicking splits workload 50/50 across index and middle fingers, so each finger only taps 6 to 8 times per second to generate 12 to 16 clean CPS.',
      'Mice with optical switches (Razer Optical Gen-3, Logitech Lightforce) block accidental mechanical contact bounce, capping butterfly speed to true manual finger alternation.',
      'Lowering DPI by 15% when jitter clicking dramatically shrinks the pixel radius of cursor tremor while keeping tracking smooth.',
    ],
    faqs: [
      {
        q: 'Which is faster: jitter clicking or butterfly clicking?',
        a: 'Butterfly clicking reaches higher speeds (14 to 20 CPS on wide mechanical-switch mice) compared to jitter clicking (typically 11 to 14 CPS).',
      },
      {
        q: 'Is jitter clicking bad for your wrist?',
        a: 'Short bursts with proper warm-ups are generally tolerated by healthy wrists, but grinding tense jitter sessions for hours can irritate forearm extensor tendons. Stop immediately if you feel tingling or soreness.',
      },
      {
        q: 'Can you butterfly click on any gaming mouse?',
        a: 'Mice with narrow curved left paddles make fitting two fingers awkward. Wide flat paddles (18 mm to 22 mm) like the Glorious Model O or Roccat Kone Pro work best.',
      },
      {
        q: 'Why does Hypixel or competitive PvP limit high CPS?',
        a: 'Anti-cheat systems monitor extreme click regularity and sustained rates above 15 to 20 CPS because hardware double-clicking can resemble automated click macros.',
      },
    ],
  },
  {
    slug: 'mechanical-vs-hall-effect-keyboard-latency',
    title: 'Mechanical vs Hall Effect Keyboard Latency | ReflexGauge',
    metaDesc:
      'Compare mechanical switches vs Hall Effect magnetic keyboards with Rapid Trigger: actuation distance, debounce latency, and gaming or typing speed gains.',
    h1: 'Mechanical vs Hall Effect Keyboard Latency & Rapid Trigger',
    colA: 'Traditional Mechanical Switch',
    colB: 'Hall Effect Magnetic (Rapid Trigger)',
    testMode: 'typing',
    source: 'RTINGS Keyboard Latency Methodology & Switch Datasheet Specs',
    sourceYear: '2026',
    uniqueIntro:
      'Hall Effect (HE) magnetic keyboards reshaped competitive gaming between 2023 and 2026 by replacing physical metal leaf contacts with analog magnetic sensors. Instead of waiting for a switch to travel 2.0 mm down and pass a 5 ms metal debounce filter, a Hall Effect board can actuate at 0.1 mm to 0.4 mm and reset the instant your finger lifts 0.1 mm upward.',
    rows: [
      { metric: 'Actuation Point Distance', a: '1.8 mm to 2.2 mm fixed', b: '0.1 mm to 3.8 mm adjustable', delta: 'Up to 1.9 mm shorter' },
      { metric: 'Reset Hysteresis (Rapid Trigger)', a: '0.4 mm to 1.0 mm fixed', b: '0.1 mm dynamic anywhere', delta: 'Instant counter-strafe' },
      { metric: 'Switch Contact Debounce Delay', a: '3 ms to 8 ms (metal leaf)', b: '0 ms (non-contact magnet)', delta: '-3 ms to -8 ms' },
      { metric: 'End-to-End USB Input Latency', a: '3.5 ms to 12 ms (1000 Hz)', b: '0.5 ms to 1.8 ms (4000–8000 Hz)', delta: '-3 ms to -10 ms' },
      { metric: 'Accidental Typo Risk (Typing)', a: 'Low (clear 2.0 mm travel)', b: 'High below 0.8 mm setting', delta: 'Use 1.4 mm profile for typing' },
      { metric: 'Typical Price Range (2026)', a: '$60 to $140', b: '$110 to $210', delta: '+$50 to +$70' },
    ],
    takeaway:
      'Hall Effect keyboards cut 5 ms to 12 ms of keystroke latency and transform counter-strafing in tactical shooters, while for pure prose typing setting a dedicated 1.4 mm to 1.8 mm typing profile prevents accidental brush typos.',
    methodology:
      'Latency figures reflect RTINGS end-to-end key-press-to-USB-packet measurements and physical switch travel time assuming average finger press velocity of 150 mm/s to 250 mm/s.',
    deepDivePoints: [
      'At a typical finger press speed of 200 mm/s, reducing actuation distance from 2.0 mm down to 0.4 mm physically saves 8.0 ms before the microcontroller even sees a signal.',
      'Traditional mechanical switches need 3 ms to 8 ms of firmware debounce to ignore metal leaf chatter; magnetic sensors have zero physical contact bounce.',
      'For fast 100+ WPM typing, setting actuation around 1.2 mm to 1.6 mm with Rapid Trigger on double-letter keys keeps accuracy above 98% while speeding up repeated letters.',
      'On simple single-button spacebar reaction tests, switching from a slow 125 Hz office keyboard (~18 ms latency) to a 1000 Hz+ HE board (~1 ms) reliably trims 15 ms+.',
    ],
    faqs: [
      {
        q: 'Do Hall Effect keyboards make you type faster?',
        a: 'They can add 3% to 7% speed for typists above 90 WPM once dialed to a 1.2 mm to 1.6 mm profile, though setting 0.1 mm actuation for typing usually lowers net WPM due to accidental key brushes.',
      },
      {
        q: 'Is 8000 Hz keyboard polling noticeably faster than 1000 Hz?',
        a: 'The polling interval drops from 1.0 ms (1000 Hz) to 0.125 ms (8000 Hz), saving 0.44 ms on average. The much larger gain comes from adjustable actuation distance and zero debounce.',
      },
      {
        q: 'How long do Hall Effect magnetic switches last?',
        a: 'Because no metal contacts rub or oxidize inside the switch housing, magnetic switches are commonly rated for 100 million+ actuations without developing double-typing chatter.',
      },
      {
        q: 'Can I set separate profiles for gaming and typing?',
        a: 'Yes. Modern Hall Effect boards store onboard profiles so you can toggle between 0.2 mm Rapid Trigger for FPS games and 1.6 mm standard actuation for work in one hotkey.',
      },
    ],
  },
  {
    slug: 'wired-vs-wireless-gaming-mouse-latency',
    title: 'Wired vs Wireless Gaming Mouse Latency (2.4 GHz) | ReflexGauge',
    metaDesc:
      'Does a wireless mouse add reaction lag? Compare wired USB, 2.4 GHz gaming dongles (1000–8000 Hz), and Bluetooth office mice with real click latency data.',
    h1: 'Wired vs Wireless Gaming Mouse Click Latency',
    colA: 'Wired / 2.4 GHz Gaming Mouse',
    colB: 'Bluetooth / Office Wireless Mouse',
    testMode: 'reaction',
    source: 'RTINGS Mouse Click Latency Lab & TechPowerUp Polling Benchmarks',
    sourceYear: '2026',
    uniqueIntro:
      'The old myth that all wireless mice lag behind wired mice is dead for 2.4 GHz gaming dongles, yet completely true for Bluetooth office mice. Flagship 2.4 GHz wireless mice from 2024 to 2026 routinely clock 0.6 ms to 1.5 ms click latency (matching or beating many wired mice), whereas Bluetooth mice run at 90 Hz to 133 Hz with 10 ms to 24 ms of latency and jitter.',
    rows: [
      { metric: 'Average Click Latency', a: '0.6 ms to 1.8 ms (2.4 GHz / Wired)', b: '12 ms to 24 ms (Bluetooth)', delta: '-11 ms to -22 ms' },
      { metric: 'USB Polling Rate', a: '1000 Hz to 8000 Hz', b: '90 Hz to 133 Hz', delta: '8x to 60x denser' },
      { metric: 'Inter-Packet Jitter', a: '< 0.3 ms', b: '4 ms to 9 ms', delta: 'Clean telemetry' },
      { metric: 'Cable Drag on Aim Micro-Flicks', a: 'Zero on 2.4 GHz wireless', b: 'Zero (but heavy 100g+ shell)', delta: 'Lightweight 50g wins' },
      { metric: 'Sleep Wake-Up Penalty', a: '< 2 ms instant wake', b: '80 ms to 250 ms after idle', delta: 'Huge first-click lag' },
      { metric: 'Battery Life at 1000 Hz', a: '60 to 95 hours', b: '6 to 12 months (125 Hz)', delta: 'Weekly USB-C charge' },
    ],
    takeaway:
      'Modern 2.4 GHz wireless gaming mice match wired USB click latency within 0.5 ms while eliminating cable drag; Bluetooth wireless mice, however, silently penalize your reaction time score by 12 ms to 22 ms.',
    methodology:
      'Click latency reflects physical micro-switch actuation to USB HID report arrival measured via hardware oscilloscopes and LDAT-class optical rigs across 50+ retail mice tested between 2024 and 2026.',
    deepDivePoints: [
      'Always place your 2.4 GHz wireless receiver on the included USB extension puck within 20 cm of your mousepad to prevent Wi-Fi router interference.',
      'A 1000 Hz wired or 2.4 GHz mouse reports every 1.0 ms; moving up to 4000 Hz or 8000 Hz trims less than 0.4 ms of average click latency while cutting battery life by 60% to 75%.',
      'Office mice set to Bluetooth power-save sleep after 5 seconds of stillness can add over 100 ms to your very first reaction trial when waiting for the screen to turn green.',
      'Optical mouse switches eliminate mechanical debounce delay (~0.2 ms click latency) and never develop involuntary double-clicking after 12 months of heavy CPS use.',
    ],
    faqs: [
      {
        q: 'Are 2.4 GHz wireless gaming mice as fast as wired mice?',
        a: 'Yes. Independent lab tests show flagship 2.4 GHz wireless mice (Logitech Lightspeed, Razer HyperSpeed, Pulsar, Lamzu) clocking 0.6 ms to 1.5 ms click latency, virtually identical to wired USB.',
      },
      {
        q: 'How much lag does a Bluetooth mouse add to a reaction test?',
        a: 'Bluetooth Low Energy and Classic HID mice typically add 12 ms to 24 ms of click latency plus noticeable jitter compared with a 1000 Hz wired or 2.4 GHz receiver.',
      },
      {
        q: 'Does 8000 Hz polling noticeably improve reaction time?',
        a: 'Average polling wait drops from 0.5 ms (at 1000 Hz) to 0.06 ms (at 8000 Hz), saving 0.44 ms. It feels slightly smoother on 240 Hz+ monitors, though it will not transform a 240 ms score.',
      },
      {
        q: 'Why does mouse weight matter for aim and reaction tests?',
        a: 'Lightweight 48g to 62g mice reduce static friction and inertia during Aim Trainer flicks, shaving 15 ms to 30 ms off target acquisition times compared with 115g office mice.',
      },
    ],
  },
  {
    slug: 'sprinter-reaction-time-vs-gamer',
    title: 'Olympic Sprinter vs Gamer Reaction Time | ReflexGauge',
    metaDesc:
      'Why Olympic sprinters clock 120–150 ms off the blocks while esports pros clock 155–180 ms on screen. Acoustic vs visual neural pathways explained.',
    h1: 'Olympic Sprinter vs Esports Gamer Reaction Time',
    colA: 'Olympic Sprinter (Auditory Gun)',
    colB: 'Esports Pro (Visual Screen)',
    testMode: 'reaction',
    source: 'World Athletics Biomechanics Report & Kosinski Auditory vs Visual Review (2026 Normative Benchmarks)',
    sourceYear: '2026',
    uniqueIntro:
      'At the Olympic 100m final, sprinters routinely register starting-block reaction times between 120 ms and 155 ms, making them look roughly 20% faster than esports pros clocking 160 ms to 180 ms on screen. The hidden reason is sensory physics: the human auditory cortex processes a starter pistol 30 ms to 45 ms faster than the retina and visual cortex process a pixel color change.',
    rows: [
      { metric: 'Stimulus Modality', a: 'Auditory (Electronic Start Gun)', b: 'Visual (Display Color / Peek)', delta: 'Audio is 30–45 ms faster' },
      { metric: 'Elite Competition Median', a: '135 ms to 155 ms', b: '160 ms to 180 ms', delta: '-25 ms Sprinter' },
      { metric: 'Physical False-Start Rule', a: '< 100 ms (World Athletics DQ)', b: 'Early click invalidates trial', delta: '100 ms audio floor' },
      { metric: 'Muscle Group Recruited', a: 'Full-body legs & hips (force plate)', b: 'Index finger (0.5 mm switch)', delta: 'Finger has less mass' },
      { metric: 'Hardware Pipeline Overhead', a: '0 ms (acoustic speaker behind block)', b: '10 ms to 35 ms (display + USB)', delta: 'Browser adds display lag' },
      { metric: 'Pure Visual Equivalent Speed', a: '170 ms to 195 ms', b: '155 ms to 175 ms', delta: 'Gamers win visual' },
    ],
    takeaway:
      'Sprinters post lower raw numbers because auditory processing takes ~8 ms to 10 ms to reach the brain versus ~20 ms to 40 ms for retinal phototransduction, plus zero monitor scanout lag.',
    methodology:
      'World Athletics measures reaction time from the electronic start gun pulse (broadcast simultaneously through speakers directly behind each block) to force exceeding 25 kg on the rear footpad.',
    deepDivePoints: [
      'Because sound reaches the brain roughly 35 ms quicker than light is chemically converted by retinal cones, an auditory reaction of 140 ms is roughly equivalent in biological effort to a 175 ms visual score.',
      'World Athletics enforces a strict 100 ms false-start threshold (introduced in 1990), though modern biomechanics papers suggest human auditory force-plate starts rarely occur legitimately below 110 ms to 115 ms.',
      'Even though a sprinter must accelerate 70+ kg of body mass against starting blocks, their pre-loaded isometric tension lets force sensors trip within 15 ms of neural firing.',
      'Esports players outperform track athletes on complex visual-spatial choice tests because they train 6+ hours daily decoding multi-object screen motion.',
    ],
    faqs: [
      {
        q: 'Why is auditory reaction time faster than visual reaction time?',
        a: 'Cochlear hair cells convert sound vibrations mechanically in under 1 ms, whereas retinal rods and cones rely on slower photochemical cascades taking 20 ms to 40 ms.',
      },
      {
        q: 'Why is 100 ms considered a false start in track and field?',
        a: 'World Athletics set 0.100 seconds as the minimum humanly possible interval to hear the start gun, relay the signal down the spinal cord, and generate measurable pressure on the block.',
      },
      {
        q: 'What was Usain Bolt’s reaction time in his 9.58s world record?',
        a: 'In Berlin (2009), Usain Bolt recorded a 146 ms starting-block reaction time, proving that elite top speed and stride mechanics matter far more than squeezing out 10 ms at the gun.',
      },
      {
        q: 'Would an esports pro beat a sprinter on ReflexGauge?',
        a: 'On a 240 Hz visual screen test, trained FPS gamers typically edge out track sprinters by 10 ms to 25 ms due to specialized visual-finger conditioning.',
      },
    ],
  },
  {
    slug: '20-year-old-vs-50-year-old-reaction-time',
    title: '20-Year-Old vs 50-Year-Old Reaction Time (30-Year Delta) | ReflexGauge',
    metaDesc:
      'Compare average reaction time at age 20 (225 ms) vs age 50 (285 ms). Learn how sleep, cardio, and display hardware can erase half the 30-year gap.',
    h1: '20-Year-Old vs 50-Year-Old Visual Reaction Time',
    colA: '20-Year-Old Adult',
    colB: '50-Year-Old Adult',
    testMode: 'reaction',
    source: 'Thompson et al. (2014) PLOS ONE & Der & Deary (2006) Psychology and Aging',
    sourceYear: '2014',
    uniqueIntro:
      'Across three decades of adult life from age 20 to age 50, median desktop visual reaction speed lengthens by roughly 55 ms to 65 ms (from ~225 ms to ~285 ms). Yet the overlap between the two populations is enormous: the fastest 20% of healthy 50-year-olds consistently outperform the slower half of 20-year-olds, especially when hardware and sleep habits are equalized.',
    rows: [
      { metric: 'Median Desktop Visual Reaction', a: '220 ms to 230 ms', b: '275 ms to 290 ms', delta: '+58 ms (+26%)' },
      { metric: 'Top 10% Fast Cohort Score', a: '175 ms to 190 ms', b: '220 ms to 240 ms', delta: '+45 ms gap' },
      { metric: 'Trial-to-Trial Variability (SD)', a: '24 ms to 32 ms', b: '34 ms to 48 ms', delta: 'More lapses at 50' },
      { metric: 'Stopping Distance at 65 mph (29 m/s)', a: '6.5 meters reaction travel', b: '8.2 meters reaction travel', delta: '+1.7 meters' },
      { metric: 'Cardio-Trained Recovery Potential', a: '-5 ms to -10 ms', b: '-20 ms to -35 ms', delta: 'Bigger payoff at 50' },
      { metric: '144 Hz Monitor Hardware Gain', a: '-20 ms to -30 ms', b: '-20 ms to -30 ms', delta: 'Equal hardware boost' },
    ],
    takeaway:
      'Age adds roughly 2 ms per year to simple visual latency, but most of the practical performance gap at 50 comes from occasional slow distraction lapses rather than every trial being uniformly slow.',
    methodology:
      'Estimates align the UK Health and Lifestyle Survey reaction-time dataset (Der & Deary, N = 7,130) with browser desktop timing baselines so users can compare their live ReflexGauge readings directly.',
    deepDivePoints: [
      'Der & Deary (2006) demonstrated that intra-individual variability (consistency between trials) widens significantly after age 45, making steady focus drills highly rewarding.',
      'A 50-year-old who exercises 150 minutes weekly and sleeps 8 hours routinely records desktop scores around 240 ms to 255 ms, matching the overall 20-to-35 general median.',
      'Upgrading a 50-year-old’s workstation from a 60 Hz laptop trackpad to a 144 Hz monitor and wired mouse often drops measured latency by 45 ms to 60 ms in one afternoon.',
      'In real-world driving and sports, experienced 50-year-olds read hazard cues 300 ms to 500 ms earlier than novices, far outweighing a 58 ms raw reflex delta.',
    ],
    faqs: [
      {
        q: 'Is 280 ms a good reaction time for a 50-year-old?',
        a: 'Yes. On a standard desktop computer, 275 ms to 290 ms is squarely average for age 50, and scoring under 250 ms places you well ahead of your age cohort.',
      },
      {
        q: 'Why does reaction time slow down between 20 and 50?',
        a: 'Gradual thinning of myelin insulation along neural pathways, slight drops in dopamine receptor density, and slower muscle-fiber recruitment combine to add ~2 ms per year.',
      },
      {
        q: 'Can brain games reverse age-related reaction slowing?',
        a: 'Targeted visual-motor drills sharpen specific task speed by 10% to 15%, while aerobic exercise, resistance training, and quality sleep deliver the broadest systemic gains.',
      },
      {
        q: 'Do men and women age differently in reaction speed?',
        a: 'Large cohort studies show very similar aging curves across sexes (roughly 2 ms to 3 ms per year past age 25), with individual lifestyle dwarfing demographic averages.',
      },
    ],
  },
  {
    slug: 'desktop-vs-mobile-touch-reaction-time',
    title: 'Desktop Mouse vs Mobile Touchscreen Reaction Time Lag | ReflexGauge',
    metaDesc:
      'Why is your reaction time 50–85 ms slower on iPhone or Android than on PC? Full pipeline breakdown of touch digitizer lag vs 1000 Hz desktop mice.',
    h1: 'Desktop Mouse vs Mobile Touchscreen Reaction Time',
    colA: 'Desktop (144 Hz + Wired Mouse)',
    colB: 'Smartphone (60–120 Hz Touch)',
    testMode: 'reaction',
    source: 'Chromium Input Latency Telemetry & Touch Digitizer Hardware Benchmarks',
    sourceYear: '2025',
    uniqueIntro:
      'If you score 215 ms at your desk and suddenly clock 285 ms on your phone five minutes later, your brain did not slow down. Smartphones insert capacitive touch-controller scanning, palm-rejection filters, and gesture-disambiguation buffers before Chrome or Safari even fires a pointerdown event, tacking 45 ms to 85 ms onto every tap.',
    rows: [
      { metric: 'Same Person Median Score', a: '215 ms', b: '275 ms to 300 ms', delta: '+60 ms to +85 ms Mobile' },
      { metric: 'Input Scan / Polling Latency', a: '1 ms (1000 Hz USB)', b: '8 ms to 17 ms (60–120 Hz touch)', delta: '+7 ms to +16 ms' },
      { metric: 'OS Gesture & Debounce Pipeline', a: '0 ms to 2 ms', b: '18 ms to 35 ms', delta: '+20 ms+ on mobile' },
      { metric: 'Browser Event Dispatch (pointerdown)', a: 'Immediate hardware IRQ', b: 'Queued to next VSync frame', delta: '+8 ms to +16 ms' },
      { metric: 'Finger Air Travel Before Contact', a: '0 mm (resting on switch)', b: '4 mm to 10 mm hover gap', delta: '+15 ms to +25 ms' },
      { metric: 'Display Pipeline & Compositor', a: '8 ms to 18 ms (144 Hz)', b: '24 ms to 42 ms (60 Hz mobile)', delta: '+18 ms to +24 ms' },
    ],
    takeaway:
      'Subtract roughly 55 ms to 75 ms when mentally comparing a smartphone touchscreen score to desktop leaderboards; a 275 ms phone score typically equals a sharp 210 ms desktop reflex.',
    methodology:
      'Paired within-subject benchmarks tested identical users across 144 Hz desktop Chromium (wired 1000 Hz mouse) and iOS Safari / Android Chrome (60 Hz and 120 Hz OLED handsets) using pointerdown event timestamps.',
    deepDivePoints: [
      'Hovering your thumb 8 mm above smartphone glass adds 20 ms of pure physical downward drop time that never happens when your index finger already rests on a mouse button.',
      'Even on 120 Hz ProMotion phones, mobile browsers often coalesce touch input to frame boundaries and wait briefly for scroll-versus-tap classification unless touch-action: manipulation is active.',
      'ReflexGauge binds pointerdown directly with touch-action: manipulation to eliminate the legacy 300 ms double-tap zoom delay, yet OS-level digitizer lag still remains.',
      'Testing on a 120 Hz gaming phone with 240 Hz+ touch sampling (such as ASUS ROG Phone or RedMagic) narrows the desktop gap down to roughly 25 ms to 35 ms.',
    ],
    faqs: [
      {
        q: 'What is a good reaction time on a phone?',
        a: 'On a standard 60 Hz or 120 Hz smartphone, 290 ms to 320 ms is average, 250 ms to 275 ms is strong, and anything below 240 ms on mobile reflects elite reflexes.',
      },
      {
        q: 'Why does ReflexGauge feel faster than older reaction websites on mobile?',
        a: 'Older sites listen for the click event (which only fires after you lift your finger off the glass, adding 60 ms to 90 ms). ReflexGauge triggers on pointerdown the instant glass contact registers.',
      },
      {
        q: 'Does a 120 Hz phone screen improve mobile reaction scores?',
        a: 'Yes. Moving from a 60 Hz phone to a 120 Hz display with 240 Hz touch sampling usually trims 18 ms to 28 ms off mobile scores.',
      },
      {
        q: 'Can I connect a USB-C mouse to my phone for a fairer test?',
        a: 'Yes, plugging a wired mouse via USB-C removes touchscreen finger travel and digitizer filtering, immediately cutting 30 ms to 45 ms off mobile readings.',
      },
    ],
  },
  {
    slug: 'caffeine-effect-on-reaction-time',
    title: 'Caffeine Effect on Reaction Time: Dose & Timing | ReflexGauge',
    metaDesc:
      'How much does caffeine actually speed up reaction time? Clinical dose-response data (100–200 mg), peak timing (30–60 min), and sleep-debt limits.',
    h1: 'How Caffeine Affects Visual Reaction Time (Dose & Timing)',
    colA: 'Rested Baseline (0 mg)',
    colB: 'Optimal Caffeine (100–200 mg)',
    testMode: 'reaction',
    source: 'McLellan, Caldwell & Lieberman (2016) Neuroscience & Biobehavioral Reviews',
    sourceYear: '2016',
    uniqueIntro:
      'Caffeine is the most thoroughly studied legal cognitive ergogenic in human performance labs. By antagonizing adenosine A1 and A2A receptors in the brain, a moderate 100 mg to 200 mg dose (roughly 1 to 2 cups of brewed coffee) trims 8 ms to 20 ms off rested visual reaction time and dramatically cuts slow attention lapses when you are tired.',
    rows: [
      { metric: 'Rested Simple Reaction Delta', a: '235 ms baseline', b: '220 ms to 227 ms', delta: '-8 ms to -15 ms (-5%)' },
      { metric: 'Sleep-Deprived (20h Awake) Delta', a: '315 ms fatigued', b: '255 ms to 270 ms', delta: '-45 ms to -60 ms' },
      { metric: 'Attention Lapse Rate (>500 ms)', a: '4% to 9% when tired', b: '1% to 2% after dose', delta: '-70% fewer lapses' },
      { metric: 'Onset to Peak Blood Plasma', a: 'Immediate baseline', b: '30 to 60 minutes post-dose', delta: 'Peak window 1–3 hrs' },
      { metric: 'False-Start / Jitter Risk (>400 mg)', a: 'Low (~3%)', b: 'High (8% to 14%)', delta: 'Overdose hurts control' },
      { metric: 'Half-Life Clearance Window', a: 'N/A', b: '5 to 6 hours average', delta: 'Stop 8h before sleep' },
    ],
    takeaway:
      'Moderate caffeine (1.5 to 3 mg/kg, about 100 to 200 mg) delivers real 8 ms to 18 ms gains and sharpens vigilance 45 minutes after intake, but exceeding 350 to 400 mg raises false clicks and wrecks next-night sleep.',
    methodology:
      'Findings synthesize controlled double-blind Psychomotor Vigilance Task (PVT) trials reviewed by McLellan et al. (2016) comparing placebo against 100 mg, 200 mg, and 400 mg caffeine doses across rested and sleep-restricted adults.',
    deepDivePoints: [
      'Caffeine shows its largest millisecond gains not when you are fully rested, but when offsetting afternoon circadian dips (2:00 PM to 4:00 PM) or mild sleep restriction.',
      'Combining 100 mg to 150 mg of caffeine with 200 mg of L-theanine (naturally present in green tea) is shown in several RCTs to preserve speed gains while reducing jittery premature clicks.',
      'High daily tolerance (500+ mg/day) blunts baseline improvements; much of the perceived morning boost in heavy drinkers simply reverses overnight withdrawal fog.',
      'Consuming caffeine within 8 hours of bedtime cuts deep slow-wave sleep by 15% to 25%, making your reaction time slower the following morning even after another cup.',
    ],
    faqs: [
      {
        q: 'How many milliseconds faster does coffee make your reaction time?',
        a: 'In rested adults, 100 mg to 200 mg of caffeine typically improves visual reaction time by 8 ms to 18 ms (3% to 7%). In sleep-deprived adults, recovery can reach 40 ms to 60 ms.',
      },
      {
        q: 'How long before a match or test should I drink caffeine?',
        a: 'Blood plasma caffeine peaks roughly 45 minutes after ingestion (30 to 60 minutes depending on whether your stomach is empty), with peak alertness lasting 2 to 3 hours.',
      },
      {
        q: 'Can too much caffeine make reaction time worse?',
        a: 'Yes. Doses above 350 mg to 400 mg raise sympathetic arousal too high, triggering premature false clicks, shaky Aim Trainer tracking, and faster mental burnout.',
      },
      {
        q: 'Does hydration matter as much as caffeine?',
        a: 'Even 1.5% to 2% mild dehydration slows simple visual reaction speed by 15 ms to 25 ms, which completely erases the benefit of a cup of coffee if you neglect water.',
      },
    ],
  },
];

export function getScoreBySlug(slug: string): ScorePage | undefined {
  return SCORE_PAGES.find((p) => p.slug === slug);
}

export function getCompareBySlug(slug: string): ComparePage | undefined {
  return COMPARE_PAGES.find((p) => p.slug === slug);
}

export function getNeighborScores(page: ScorePage, count = 8): ScorePage[] {
  const sameKind = SCORE_PAGES.filter((p) => p.kind === page.kind);
  const idx = sameKind.findIndex((p) => p.slug === page.slug);
  if (idx === -1) return sameKind.slice(0, count);
  const half = Math.floor(count / 2);
  let start = Math.max(0, idx - half);
  let end = start + count + 1;
  if (end > sameKind.length) {
    end = sameKind.length;
    start = Math.max(0, end - count - 1);
  }
  return sameKind.slice(start, end).filter((p) => p.slug !== page.slug).slice(0, count);
}
