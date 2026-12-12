(() => {
  'use strict';

  const STORAGE_KEY = 'corner_and_cut_private_v1';
  const SYNC_PIN_KEY = 'corner_and_cut_sync_pin_v1';
  const SYNC_ENDPOINT = '/api/sync';

  // ==================== DEFAULT DATA ====================
  const QUICK_PROTEIN_ITEMS = [
    { name: 'Whey 360 — Chocolate Silk', grams: 22, usesWhey: true },
    { name: "Whey 360 — Strawberries 'n' Cream", grams: 22, usesWhey: true },
    { name: 'Whey 360 — Vanilla', grams: 22, usesWhey: true },
    { name: '0% Greek Yogurt + 1 Scoop Whey 360', grams: 40, usesWhey: true },
    { name: 'Lidl / Aldi Protein Pudding', grams: 20 },
    { name: 'Avonmore Protein Milk (400ml)', grams: 20 },
    { name: '3 Eggs on Toast', grams: 22 },
    { name: 'Homemade Chicken / Beef / Fish Meal', grams: 40 }
  ];

  function getWeeklyPlan(dbWeight) {
    const w = dbWeight || 10;
    const w2 = +(w * 2).toFixed(1);
    return [
      {
        id: 'mon',
        short: 'MON',
        tag: 'Strength A',
        type: 'STRENGTH',
        badgeClass: '',
        title: 'Monday — Strength A',
        subtitle: 'V-Taper, Upper Chest, Shoulders & Single-Leg Power (45–50 min)',
        timerLink: null,
        exercises: [
          {
            id: 'mon-pullups',
            name: 'Pull-Ups (Overhand)',
            load: 'Bodyweight (Backpack +' + w + 'kg later)',
            sets: 4,
            target: '6–12 strict reps • Rest 90–120s',
            tip: 'Chest toward bar, full dead hang at bottom, zero kipping. Once you hit 4×12 clean, drop a plate or 10 kg DB in a sturdy backpack.'
          },
          {
            id: 'mon-pushups',
            name: 'Feet-Elevated Push-Ups',
            load: 'Bodyweight (Feet on bed/chair)',
            sets: 4,
            target: '10–15 reps • Rest 90s',
            tip: 'Hits upper chest and front delts for that athletic silhouette. Lower for 2–3 seconds, push up explosively.'
          },
          {
            id: 'mon-bss',
            name: 'Bulgarian Split Squats',
            load: `1×${w}kg chest → 2×${w}kg (${w2}kg)`,
            sets: 3,
            target: '8–12 reps / leg • Rest 90s',
            tip: 'Zero plate swaps: start holding 1 dumbbell goblet-style at your chest, then progress to holding both at your sides.'
          },
          {
            id: 'mon-ohp',
            name: 'Dumbbell Overhead Press',
            load: `2 × ${w}kg (${w2}kg total)`,
            sets: 3,
            target: '8–12 strict reps • Rest 90s',
            tip: 'Keep ribs tucked, no lower-back arch. When standing feels easy at 12 reps, switch to seated on the floor (Z-press).'
          },
          {
            id: 'mon-hammer',
            name: 'Hammer Curls',
            load: `2 × ${w}kg`,
            sets: 3,
            target: '10–12 strict reps • Rest 60s',
            tip: 'Great for forearms and elbow durability on the heavy bag. Use a controlled 3-second lowering phase—no body swing.'
          },
          {
            id: 'mon-abs',
            name: 'Hanging Leg / Knee Raises',
            load: 'Pull-up bar',
            sets: 3,
            target: '8–15 reps • Rest 60s',
            tip: 'Curl your pelvis slightly up at the top rather than just swinging legs. Progress from bent knees to straight legs.'
          }
        ]
      },
      {
        id: 'tue',
        short: 'TUE',
        tag: 'Boxing + Z2',
        type: 'BOXING',
        badgeClass: 'badge-red',
        title: 'Tuesday — Boxing + Easy Cardio',
        subtitle: 'Always do Double-End Bag BEFORE Heavy Bag while arms & timing are fresh',
        timerLink: 'boxing',
        exercises: [
          {
            id: 'tue-shadow',
            name: 'Shadowboxing Warm-Up',
            load: '2 Rounds',
            sets: 2,
            target: '3:00 work / 1:00 rest',
            tip: 'Loosen shoulders, drill footwork, head movement, and crisp jab-cross mechanics.'
          },
          {
            id: 'tue-deb',
            name: 'Double-End Bag (Timing & Rhythm)',
            load: '4 Rounds',
            sets: 4,
            target: '3:00 work / 1:00 rest',
            tip: 'Do this fresh! Focus on snap, rhythm, slipping after punches, and relaxed shoulders.'
          },
          {
            id: 'tue-heavy',
            name: 'Heavy Bag (Combos & Power)',
            load: '5 Rounds',
            sets: 5,
            target: '3:00 work / 1:00 rest',
            tip: 'Rotate hips and pivot back foot. Mix 2–4 punch combinations with stepping off the centerline.'
          },
          {
            id: 'tue-z2',
            name: 'Zone 2 Treadmill Cooldown',
            load: '15–20 min easy',
            sets: 1,
            target: 'Conversational pace / incline walk',
            tip: 'Keep heart rate steady and easy—builds aerobic base and helps flush soreness.'
          }
        ]
      },
      {
        id: 'wed',
        short: 'WED',
        tag: 'Strength B',
        type: 'STRENGTH',
        badgeClass: '',
        title: 'Wednesday — Strength B',
        subtitle: 'Capped Shoulders, Triceps, Rear Delts & Posterior Chain (45–50 min)',
        timerLink: null,
        exercises: [
          {
            id: 'wed-chinups',
            name: 'Chin-Ups (Palms Facing You)',
            load: 'Bodyweight',
            sets: 4,
            target: '6–12 strict reps • Rest 90–120s',
            tip: 'Hammers biceps and lower lats. Full stretch at the bottom, chin cleanly over the bar.'
          },
          {
            id: 'wed-diamond',
            name: 'Diamond Push-Ups',
            load: 'Bodyweight',
            sets: 3,
            target: '8–15 reps • Rest 90s',
            tip: 'Triceps make up ~2/3 of your arm size. Keep elbows tracking back ~45°, not flared wide.'
          },
          {
            id: 'wed-rdl',
            name: 'Single-Leg DB RDLs',
            load: `1×${w}kg → 2×${w}kg (${w2}kg)`,
            sets: 3,
            target: '10–12 reps / leg • Rest 90s',
            tip: 'Builds glutes, hamstrings, and hip snap for punching power without adding bulky quad mass.'
          },
          {
            id: 'wed-upright',
            name: 'Wide-Grip DB Upright Rows (Side Delts)',
            load: `2 × ${w}kg (${w2}kg total)`,
            sets: 3,
            target: '10–15 reps • Rest 60–75s',
            tip: 'Your 10 kg side-delt builder (since 10 kg is heavy for strict lateral raises). Pull elbows up and out wide to shoulder height, pause briefly.'
          },
          {
            id: 'wed-flaredrow',
            name: 'Elbows-Flared Bent-Over DB Rows (Rear Delts)',
            load: `2 × ${w}kg (${w2}kg total)`,
            sets: 3,
            target: '10–15 reps • Rest 60–75s',
            tip: 'Keeps shoulders balanced against boxing & push-ups. Hinge forward, pull elbows out ~60° toward chest, pause 1s at top.'
          },
          {
            id: 'wed-tricep',
            name: 'Two-Handed Overhead Tricep Extension',
            load: `1 × ${w}kg (both hands)`,
            sets: 3,
            target: '12–15 reps • Rest 60s',
            tip: 'Hold one dumbbell by the top plate behind your head for a deep long-head tricep stretch.'
          },
          {
            id: 'wed-core',
            name: 'Hollow Body Hold / Plank',
            load: 'Bodyweight',
            sets: 3,
            target: '45–60s • Rest 45s',
            tip: 'Press lower back flat into the floor on hollow holds—great for core bracing when throwing punches.'
          }
        ]
      },
      {
        id: 'thu',
        short: 'THU',
        tag: 'Boxing',
        type: 'BOXING',
        badgeClass: 'badge-red',
        title: 'Thursday — Boxing Speed & Conditioning',
        subtitle: 'Sharp technical hands + high-output bag rounds (35–40 min)',
        timerLink: 'boxing',
        exercises: [
          {
            id: 'thu-shadow',
            name: 'Shadowboxing (Defense & Angles)',
            load: '2 Rounds',
            sets: 2,
            target: '3:00 work / 1:00 rest',
            tip: 'Practice slip-counter, roll-under, and pivoting out after every 3-punch combo.'
          },
          {
            id: 'thu-deb',
            name: 'Double-End Bag (Speed & Counters)',
            load: '4 Rounds',
            sets: 4,
            target: '3:00 work / 1:00 rest',
            tip: 'Stay light on the balls of your feet. Keep your chin tucked and non-punching hand glued to your cheek.'
          },
          {
            id: 'thu-heavy',
            name: 'Heavy Bag (Conditioning Finishers)',
            load: '5 Rounds',
            sets: 5,
            target: '3:00 work / 1:00 rest',
            tip: 'Final 30 seconds of each round: nonstop crisp 1–2s at high tempo while keeping guard up.'
          }
        ]
      },
      {
        id: 'fri',
        short: 'FRI',
        tag: 'Cindy AMRAP',
        type: 'AMRAP BENCHMARK',
        badgeClass: 'badge-amber',
        title: 'Friday — 20-Min "Cindy" AMRAP',
        subtitle: 'Tom Holland conditioning benchmark • 48h clear of Mon & Wed pull-ups',
        timerLink: 'cindy',
        exercises: [
          {
            id: 'fri-cindy',
            name: '20-Minute AMRAP Circuit',
            load: '5 Pull-ups / 10 Push-ups / 15 Squats',
            sets: 1,
            target: 'As many strict rounds as possible (Target: 10–12+ rds)',
            tip: 'Pace the first 5 minutes slower than you think! Strict pull-ups only (no kipping). Scale to 3/6/9 if pull-ups stall mid-workout. Open the Cindy Timer tab to count rounds & track PB.'
          },
          {
            id: 'fri-optional',
            name: 'Optional 5-Min Finisher (After Catching Breath)',
            load: `2 × ${w}kg or Bands`,
            sets: 2,
            target: 'Hammer curls or Hanging leg raises (12–15 reps)',
            tip: 'Only if you feel fresh—skip this if your arms are smoked from Cindy.'
          }
        ]
      },
      {
        id: 'sat',
        short: 'SAT',
        tag: 'Cardio / Z2',
        type: 'ENDURANCE',
        badgeClass: 'badge-emerald',
        title: 'Saturday — Zone 2 Run or Intervals',
        subtitle: 'Pick Zone 2 if legs/body feel tired, or Intervals if you feel springy',
        timerLink: 'boxing',
        exercises: [
          {
            id: 'sat-cardio',
            name: 'Option A: Zone 2 Treadmill Run (Recommended)',
            load: '30–40 min steady',
            sets: 1,
            target: 'Easy conversational pace',
            tip: 'Builds the aerobic engine that makes boxing rounds feel effortless while burning fat without spiking fatigue.'
          },
          {
            id: 'sat-intervals',
            name: 'Option B: Fight-Pace Treadmill Intervals',
            load: '6–8 Rounds',
            sets: 1,
            target: '1:00 hard run / 1:00 brisk walk',
            tip: 'Use the Treadmill preset in the Timers tab. Great VO2 max stimulus—only do this once per week max.'
          }
        ]
      },
      {
        id: 'sun',
        short: 'SUN',
        tag: 'Reset / Z2',
        type: 'RECOVERY',
        badgeClass: 'badge-emerald',
        title: 'Sunday — Upper-Body Reset & Light Cardio',
        subtitle: 'Zero pull-ups, push-ups, curls, or bag work today — recover fresh for Monday Strength A',
        timerLink: null,
        exercises: [
          {
            id: 'sun-z2',
            name: 'Easy Zone 2 Treadmill Walk / Light Jog (Optional)',
            load: '25–30 min easy',
            sets: 1,
            target: 'Conversational pace • Keep heart rate relaxed',
            tip: 'Flushes fatigue after back-to-back upper-body & bag days without stressing your elbows, shoulders, or legs before Monday.'
          },
          {
            id: 'sun-core',
            name: 'Floor Core (Zero Grip / Elbow Stress)',
            load: 'Bodyweight',
            sets: 3,
            target: '45s Hollow Body Hold or Plank • Rest 45s',
            tip: 'Skip hanging leg raises today to give your forearms and elbows a full 48h reset.'
          },
          {
            id: 'sun-rest',
            name: 'Shoulder, Elbow & Hip Mobility',
            load: '8–10 min',
            sets: 1,
            target: 'Shoulder circles, thoracic rotations, hip openers',
            tip: 'Keep protein ~145g and water at 2.5L today so Monday Strength A feels crisp and strong.'
          }
        ]
      }
    ];
  }

  function getMatrixRows(dbWeight) {
    const w = dbWeight || 10;
    const w2 = +(w * 2).toFixed(1);
    return [
      { ex: 'Hammer Curls', mode: `2 × ${w}kg (${w}kg/arm)`, target: '3 × 10–12', rule: 'Use 3s slow lowering; bump plates once 12 reps are effortless.' },
      { ex: 'DB Overhead Press', mode: `2 × ${w}kg (${w2}kg total)`, target: '3 × 8–12', rule: 'Move from standing → floor seated (Z-press) before adding weight.' },
      { ex: 'Wide-Grip Upright Row (Side Delts)', mode: `2 × ${w}kg (${w2}kg total)`, target: '3 × 10–15', rule: 'Pause 1s at shoulder height; replaces too-heavy lateral raises.' },
      { ex: 'Elbows-Flared DB Row (Rear Delts)', mode: `2 × ${w}kg (${w2}kg total)`, target: '3 × 10–15', rule: 'Flare elbows ~60°, squeeze upper back 1s; replaces rear delt flyes.' },
      { ex: 'Overhead Tricep Extension', mode: `1 × ${w}kg (both hands)`, target: '3 × 12–15', rule: 'Slow stretch behind head; pair with Diamond Push-ups.' },
      { ex: 'Bulgarian Split Squat', mode: `1×${w}kg chest → 2×${w}kg`, target: '3 × 8–12/leg', rule: 'Instant jump from 10 kg to 20 kg just by holding both DBs.' },
      { ex: 'Single-Leg DB RDL', mode: `1×${w}kg → 2×${w}kg`, target: '3 × 10–12/leg', rule: 'Master balance with 1 DB (opposite hand), then pick up both.' }
    ];
  }

  // ==================== STATE ====================
  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function todayDayId() {
    const map = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return map[new Date().getDay()];
  }

  function defaultState() {
    return {
      settings: {
        proteinGoal: 145,
        waterGoalL: 2.5,
        dbWeight: 10
      },
      order: {
        delivered: false,
        deliveredDate: null,
        wheyStart: 80,
        creatineStart: 200,
        d3Start: 180
      },
      activeDay: todayDayId(),
      workoutProgress: {}, // { mon: { sets: { 'mon-pullups-0': true }, reps: { 'mon-pullups': '10,10,9,8' }, notes: '' } }
      workoutHistory: [], // [{ id, date, dayTitle, type, summary }]
      fuelByDate: {}, // { '2026-12-12': { items: [{id, name, grams}], sweetKcal: 0, sweetTimed: false, cokeCount: 0, enamel: {} } }
      checkins: [
        { id: 'init-1', date: todayISO(), weight: 68.5, waist: null, pullups: null, pushups: null, dbWeight: 10 }
      ],
      cindyPB: 0,
      updatedAt: 0
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        settings: { ...defaultState().settings, ...(parsed.settings || {}) },
        order: { ...defaultState().order, ...(parsed.order || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let fuelDate = todayISO();
  let syncDebounce = null;
  let syncInFlight = false;

  function canUseCloudSync() {
    return window.location.protocol === 'https:' || window.location.protocol === 'http:';
  }

  function getSyncPin() {
    try {
      return (localStorage.getItem(SYNC_PIN_KEY) || '').trim();
    } catch {
      return '';
    }
  }

  function setSyncPin(pin) {
    try {
      if (pin) localStorage.setItem(SYNC_PIN_KEY, pin.trim());
      else localStorage.removeItem(SYNC_PIN_KEY);
    } catch {
      // ignore storage errors
    }
  }

  function setSyncBadge(mode, label, detailText) {
    const btn = document.getElementById('header-sync-btn');
    if (btn) {
      btn.className = `pill pill-sync ${mode || ''}`.trim();
      btn.textContent = label;
    }
    const detail = document.getElementById('sync-status-detail');
    if (detail && detailText) {
      detail.textContent = detailText;
    }
  }

  function mergeImportedState(rawObj) {
    return {
      ...defaultState(),
      ...rawObj,
      settings: { ...defaultState().settings, ...(rawObj.settings || {}) },
      order: { ...defaultState().order, ...(rawObj.order || {}) }
    };
  }

  function saveState(skipRemote = false) {
    if (!skipRemote) {
      state.updatedAt = Date.now();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Could not save state:', e);
    }
    if (!skipRemote && canUseCloudSync() && getSyncPin()) {
      clearTimeout(syncDebounce);
      setSyncBadge('syncing', 'Syncing…');
      syncDebounce = setTimeout(() => {
        pushToCloud(true);
      }, 700);
    }
  }

  async function pushToCloud(silent = false) {
    const pin = getSyncPin();
    if (!canUseCloudSync() || !pin) {
      if (!silent) showToast('Deploy to Netlify & enter your Sync PIN first');
      return false;
    }
    if (syncInFlight) return false;
    syncInFlight = true;
    setSyncBadge('syncing', 'Syncing…');
    try {
      if (!state.updatedAt) state.updatedAt = Date.now();
      const res = await fetch(SYNC_ENDPOINT, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Sync-Pin': pin
        },
        body: JSON.stringify({ updatedAt: state.updatedAt, state })
      });
      if (res.status === 401) {
        setSyncBadge('error', 'Bad PIN', 'Invalid Sync PIN — check SYNC_PIN in Netlify.');
        if (!silent) showToast('Invalid Sync PIN');
        return false;
      }
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setSyncBadge('error', 'Sync Err', err.error || 'Could not reach cloud sync.');
        if (!silent) showToast(err.error || 'Sync error');
        return false;
      }
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setSyncBadge('synced', 'Synced', `Last synced at ${timeStr}. Changes auto-sync across devices.`);
      if (!silent) showToast('Pushed local data to cloud!');
      return true;
    } catch {
      setSyncBadge('', 'Offline', 'Offline — saved locally; will sync when back online.');
      if (!silent) showToast('Offline — saved locally');
      return false;
    } finally {
      syncInFlight = false;
    }
  }

  async function pullFromCloud(silent = false, forceOverwrite = false) {
    const pin = getSyncPin();
    if (!canUseCloudSync() || !pin) {
      if (!silent) showToast('Deploy to Netlify & enter your Sync PIN first');
      return false;
    }
    if (syncInFlight) return false;
    syncInFlight = true;
    setSyncBadge('syncing', 'Syncing…');
    try {
      const res = await fetch(SYNC_ENDPOINT, {
        method: 'GET',
        headers: { 'X-Sync-Pin': pin },
        cache: 'no-store'
      });
      if (res.status === 401) {
        setSyncBadge('error', 'Bad PIN', 'Invalid Sync PIN — check SYNC_PIN in Netlify.');
        if (!silent) showToast('Invalid Sync PIN');
        return false;
      }
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setSyncBadge('error', 'Sync Err', err.error || 'Cloud sync not configured yet.');
        if (!silent) showToast(err.error || 'Cloud sync unavailable');
        return false;
      }
      const data = await res.json();
      const cloudTs = Number(data.updatedAt) || 0;
      const localTs = Number(state.updatedAt) || 0;

      if (data.exists && data.state && (forceOverwrite || cloudTs > localTs)) {
        state = mergeImportedState(data.state);
        state.updatedAt = cloudTs;
        saveState(true);
        renderAll();
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setSyncBadge('synced', 'Synced', `Pulled latest data at ${timeStr}.`);
        if (!silent) showToast('Synced latest data from cloud!');
        return true;
      }

      if (!data.exists || localTs > cloudTs) {
        syncInFlight = false;
        return await pushToCloud(silent);
      }

      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setSyncBadge('synced', 'Synced', `Already up to date (${timeStr}).`);
      if (!silent) showToast('Already up to date!');
      return true;
    } catch {
      setSyncBadge('', 'Offline', 'Offline — using local device data.');
      if (!silent) showToast('Could not connect to cloud');
      return false;
    } finally {
      syncInFlight = false;
    }
  }

  function getFuelDay(dateStr) {
    if (!state.fuelByDate[dateStr]) {
      state.fuelByDate[dateStr] = {
        items: [],
        waterMl: 0,
        waterHabits: { morning: false, training: false, craving: false },
        supps: { creatine: false, d3k2: false },
        sweetKcal: 0,
        sweetTimed: false,
        cokeCount: 0,
        enamel: { meal: false, rinse: false, brush: false, swap: false }
      };
    }
    const day = state.fuelByDate[dateStr];
    if (typeof day.waterMl !== 'number') day.waterMl = 0;
    if (!day.waterHabits) day.waterHabits = { morning: false, training: false, craving: false };
    if (!day.supps) day.supps = { creatine: false, d3k2: false };
    return day;
  }

  // ==================== WEB AUDIO (BELL & CLAPPER) ====================
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playBoxingBell(strikes = 3) {
    const soundOn = document.getElementById('boxing-sound-toggle')?.checked ?? true;
    if (!soundOn) return;
    const ctx = ensureAudio();
    if (!ctx) return;

    for (let i = 0; i < strikes; i++) {
      const start = ctx.currentTime + i * 0.22;
      const freqs = [880, 1318, 1760, 2489];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, start);
        gain.gain.setValueAtTime(0.16 / (idx + 1), start);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.85);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.9);
      });
    }
  }

  function playClapper() {
    const soundOn = document.getElementById('boxing-sound-toggle')?.checked ?? true;
    if (!soundOn) return;
    const ctx = ensureAudio();
    if (!ctx) return;

    [0, 0.14, 0.28].forEach((offset) => {
      const start = ctx.currentTime + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(620, start);
      osc.frequency.exponentialRampToValueAtTime(180, start + 0.06);
      gain.gain.setValueAtTime(0.14, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.08);
    });
  }

  function playSoftChime() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const start = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start + i * 0.09);
      gain.gain.setValueAtTime(0.12, start + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, start + i * 0.09 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start + i * 0.09);
      osc.stop(start + i * 0.09 + 0.5);
    });
  }

  // ==================== TOAST ====================
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // ==================== NAVIGATION ====================
  function switchTab(tabName) {
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
  }

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // ==================== SNAPSHOT BAR ====================
  function renderSnapshot() {
    const plan = getWeeklyPlan(state.settings.dbWeight);
    const todayPlan = plan.find((d) => d.id === todayDayId()) || plan[0];
    document.getElementById('snap-today-focus').textContent = todayPlan.tag;
    document.getElementById('snap-today-meta').textContent = todayPlan.type;

    const latestCheckin = state.checkins[state.checkins.length - 1];
    const weightVal = latestCheckin ? latestCheckin.weight : 68.5;
    document.getElementById('snap-weight').textContent = `${weightVal} kg`;

    const todayFuel = getFuelDay(todayISO());
    const pTotal = todayFuel.items.reduce((sum, x) => sum + Number(x.grams || 0), 0);
    const pGoal = state.settings.proteinGoal || 145;
    const pct = Math.min(100, Math.round((pTotal / pGoal) * 100));

    document.getElementById('snap-protein').textContent = `${pTotal} / ${pGoal} g`;
    document.getElementById('snap-protein-bar').style.width = `${pct}%`;
    document.getElementById('header-protein-badge').textContent = `${pTotal} / ${pGoal}g`;
    document.getElementById('header-db-badge').textContent = `DB: ${state.settings.dbWeight} kg`;

    const wGoalL = state.settings.waterGoalL || 2.5;
    const wMl = todayFuel.waterMl || 0;
    const wL = (wMl / 1000).toFixed(1);
    const wPct = Math.min(100, Math.round((wMl / (wGoalL * 1000)) * 100));
    document.getElementById('snap-water').textContent = `${wL} / ${wGoalL.toFixed(1)} L`;
    document.getElementById('snap-water-bar').style.width = `${wPct}%`;
    document.getElementById('header-water-badge').textContent = `${wL} / ${wGoalL.toFixed(1)}L`;

    document.getElementById('snap-sessions').textContent = String(state.workoutHistory.length);
    document.getElementById('snap-cindy-pb').textContent =
      state.cindyPB > 0 ? `Cindy PB: ${state.cindyPB} rds` : 'Cindy PB: —';
    document.getElementById('cindy-pb-pill').textContent = `PB: ${state.cindyPB} rds`;
  }

  // ==================== TAB 1: TRAIN ====================
  function ensureDayProgress(dayId) {
    if (!state.workoutProgress[dayId]) {
      state.workoutProgress[dayId] = { sets: {}, reps: {}, notes: '' };
    }
    return state.workoutProgress[dayId];
  }

  function renderTrainTab() {
    const plan = getWeeklyPlan(state.settings.dbWeight);
    const todayId = todayDayId();
    const tabsEl = document.getElementById('day-tabs');
    tabsEl.innerHTML = '';

    plan.forEach((day) => {
      const btn = document.createElement('button');
      btn.className = 'day-tab';
      if (day.id === state.activeDay) btn.classList.add('active');
      if (day.id === todayId) btn.classList.add('is-today');
      btn.innerHTML = `<span class="day-tab-short">${day.short}</span><span class="day-tab-tag">${day.tag}</span>`;
      btn.addEventListener('click', () => {
        state.activeDay = day.id;
        saveState();
        renderTrainTab();
      });
      tabsEl.appendChild(btn);
    });

    const active = plan.find((d) => d.id === state.activeDay) || plan[0];
    const progress = ensureDayProgress(active.id);

    const badge = document.getElementById('day-type-badge');
    badge.textContent = active.type;
    badge.className = `badge-type ${active.badgeClass || ''}`.trim();
    document.getElementById('day-title').textContent = active.title;
    document.getElementById('day-subtitle').textContent = active.subtitle;

    const timerBtn = document.getElementById('open-timer-from-day');
    if (active.timerLink) {
      timerBtn.classList.remove('hidden');
      timerBtn.textContent = active.timerLink === 'cindy' ? 'Open Cindy Timer' : 'Open Round Timer';
      timerBtn.onclick = () => {
        switchTab('timers');
        if (active.id === 'sat') selectBoxingPreset('intervals');
        else if (active.timerLink === 'boxing') selectBoxingPreset('full');
      };
    } else {
      timerBtn.classList.add('hidden');
    }

    const listEl = document.getElementById('workout-list');
    listEl.innerHTML = '';

    active.exercises.forEach((ex) => {
      let doneCount = 0;
      for (let i = 0; i < ex.sets; i++) {
        if (progress.sets[`${ex.id}-${i}`]) doneCount++;
      }
      const allDone = doneCount === ex.sets;

      const card = document.createElement('div');
      card.className = `exercise-card ${allDone ? 'all-done' : ''}`;

      const setsHtml = Array.from({ length: ex.sets }, (_, idx) => {
        const key = `${ex.id}-${idx}`;
        const isDone = !!progress.sets[key];
        const label = active.type === 'BOXING' ? `Rd ${idx + 1}` : `Set ${idx + 1}`;
        return `<button type="button" class="set-pill ${isDone ? 'done' : ''}" data-set-key="${key}">${isDone ? '&#10003; ' : ''}${label}</button>`;
      }).join('');

      const savedReps = progress.reps[ex.id] || '';
      const showRepsInput = active.type === 'STRENGTH' || active.id === 'fri';

      card.innerHTML = `
        <div class="exercise-top">
          <div>
            <div class="exercise-title-row">
              <span class="exercise-name">${ex.name}</span>
              <span class="exercise-load">${ex.load}</span>
            </div>
            <div class="exercise-target">${ex.target}</div>
          </div>
          <button type="button" class="chip-btn chip-ghost tip-toggle-btn">Form &amp; Tip</button>
        </div>
        <div class="sets-row">
          ${setsHtml}
          ${showRepsInput ? `<input type="text" class="rep-input" data-rep-id="${ex.id}" value="${escapeHtml(savedReps)}" placeholder="Reps" title="Log reps (e.g. 10,10,9)" />` : ''}
        </div>
        <div class="exercise-tip hidden">${ex.tip}</div>
      `;

      card.querySelectorAll('.set-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.setKey;
          progress.sets[k] = !progress.sets[k];
          saveState();
          renderTrainTab();
          if (progress.sets[k] && active.type === 'STRENGTH') {
            startRestTimer(90, false);
          }
        });
      });

      const repInput = card.querySelector('.rep-input');
      if (repInput) {
        repInput.addEventListener('input', (e) => {
          progress.reps[ex.id] = e.target.value;
          saveState();
        });
      }

      const tipBtn = card.querySelector('.tip-toggle-btn');
      const tipBox = card.querySelector('.exercise-tip');
      tipBtn.addEventListener('click', () => {
        tipBox.classList.toggle('hidden');
      });

      listEl.appendChild(card);
    });

    const notesEl = document.getElementById('day-notes');
    notesEl.value = progress.notes || '';
  }

  document.getElementById('day-notes').addEventListener('input', (e) => {
    const p = ensureDayProgress(state.activeDay);
    p.notes = e.target.value;
    saveState();
  });

  document.getElementById('log-workout-btn').addEventListener('click', () => {
    const plan = getWeeklyPlan(state.settings.dbWeight);
    const active = plan.find((d) => d.id === state.activeDay) || plan[0];
    const progress = ensureDayProgress(active.id);
    const doneSets = Object.values(progress.sets).filter(Boolean).length;
    const totalSets = active.exercises.reduce((sum, ex) => sum + ex.sets, 0);

    state.workoutHistory.unshift({
      id: `wk-${Date.now()}`,
      date: todayISO(),
      dayTitle: active.title,
      type: active.type,
      summary: `${doneSets}/${totalSets} sets checked${progress.notes ? ' • ' + progress.notes.slice(0, 60) : ''}`
    });

    // Clear checkmarks for next week while keeping reps & notes as reference
    progress.sets = {};
    saveState();
    renderTrainTab();
    renderSnapshot();
    renderProgressTab();
    showToast(`Logged: ${active.tag}!`);
  });

  // ==================== QUICK REST TIMER ====================
  let restInterval = null;
  let restRemaining = 0;

  function startRestTimer(seconds, notify = true) {
    clearInterval(restInterval);
    restRemaining = seconds;
    const readout = document.getElementById('rest-readout');
    const stopBtn = document.getElementById('rest-stop-btn');
    stopBtn.classList.remove('hidden');

    const update = () => {
      const m = Math.floor(restRemaining / 60);
      const s = restRemaining % 60;
      readout.textContent = `${m}:${String(s).padStart(2, '0')}`;
    };
    update();
    if (notify) showToast(`Rest timer: ${seconds}s`);

    restInterval = setInterval(() => {
      restRemaining--;
      if (restRemaining <= 0) {
        clearInterval(restInterval);
        readout.textContent = 'GO!';
        stopBtn.classList.add('hidden');
        playSoftChime();
        showToast('Rest complete — next set!');
      } else {
        update();
      }
    }, 1000);
  }

  document.querySelectorAll('[data-rest]').forEach((btn) => {
    btn.addEventListener('click', () => startRestTimer(Number(btn.dataset.rest)));
  });

  document.getElementById('rest-stop-btn').addEventListener('click', () => {
    clearInterval(restInterval);
    document.getElementById('rest-readout').textContent = 'Ready';
    document.getElementById('rest-stop-btn').classList.add('hidden');
  });

  // ==================== TAB 2: BOXING ROUND TIMER ====================
  const boxingState = {
    preset: 'full',
    sequence: [], // [{ label, work, rest }]
    roundIdx: 0,
    inRest: false,
    remaining: 180,
    totalPhase: 180,
    running: false,
    interval: null
  };

  function buildBoxingSequence(preset) {
    if (preset === 'full') {
      const seq = [];
      for (let i = 1; i <= 2; i++) seq.push({ label: `Shadowboxing ${i}/2`, work: 180, rest: 60 });
      for (let i = 1; i <= 4; i++) seq.push({ label: `Double-End Bag ${i}/4`, work: 180, rest: 60 });
      for (let i = 1; i <= 5; i++) seq.push({ label: `Heavy Bag ${i}/5`, work: 180, rest: 60 });
      return seq;
    }
    if (preset === 'double-end') {
      return Array.from({ length: 4 }, (_, i) => ({ label: `Double-End Bag ${i + 1}/4`, work: 180, rest: 60 }));
    }
    if (preset === 'heavy') {
      return Array.from({ length: 5 }, (_, i) => ({ label: `Heavy Bag ${i + 1}/5`, work: 180, rest: 60 }));
    }
    if (preset === 'intervals') {
      return Array.from({ length: 8 }, (_, i) => ({ label: `Hard Run ${i + 1}/8`, work: 60, rest: 60 }));
    }
    const r = Math.max(1, Math.min(30, Number(document.getElementById('custom-rounds').value) || 6));
    const w = Math.max(15, Math.min(600, Number(document.getElementById('custom-work').value) || 180));
    const rest = Math.max(10, Math.min(300, Number(document.getElementById('custom-rest').value) || 60));
    return Array.from({ length: r }, (_, i) => ({ label: `Round ${i + 1}/${r}`, work: w, rest }));
  }

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function selectBoxingPreset(preset) {
    stopBoxingTimer();
    boxingState.preset = preset;
    document.querySelectorAll('#boxing-presets .chip-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.preset === preset);
    });
    document.getElementById('boxing-custom-row').classList.toggle('hidden', preset !== 'custom');
    boxingState.sequence = buildBoxingSequence(preset);
    boxingState.roundIdx = 0;
    boxingState.inRest = false;
    boxingState.remaining = boxingState.sequence[0].work;
    boxingState.totalPhase = boxingState.sequence[0].work;
    renderBoxingTimer();
  }

  function renderBoxingTimer() {
    const cur = boxingState.sequence[boxingState.roundIdx] || { label: 'Done', work: 0, rest: 0 };
    const face = document.getElementById('boxing-clock-face');
    const phaseEl = document.getElementById('boxing-phase');
    const digitsEl = document.getElementById('boxing-digits');
    const subEl = document.getElementById('boxing-sub');
    const barEl = document.getElementById('boxing-progress-bar');

    face.classList.remove('state-work', 'state-rest', 'state-warn');
    if (boxingState.running) {
      if (boxingState.inRest) face.classList.add('state-rest');
      else if (boxingState.remaining <= 10) face.classList.add('state-warn');
      else face.classList.add('state-work');
    }

    phaseEl.textContent = boxingState.inRest
      ? `REST — NEXT: ${(boxingState.sequence[boxingState.roundIdx + 1] || {}).label || 'FINISH'}`
      : (boxingState.running ? `WORK — ${cur.label}` : `READY — ${cur.label}`);
    digitsEl.textContent = formatMMSS(boxingState.remaining);
    subEl.textContent = `Round ${boxingState.roundIdx + 1} of ${boxingState.sequence.length} • Rest ${formatMMSS(cur.rest)}`;

    const elapsedPct = boxingState.totalPhase > 0
      ? Math.min(100, ((boxingState.totalPhase - boxingState.remaining) / boxingState.totalPhase) * 100)
      : 0;
    barEl.style.width = `${elapsedPct}%`;

    document.getElementById('boxing-start-btn').textContent = boxingState.running ? 'Pause' : 'Start Bell';

    const seqEl = document.getElementById('boxing-sequence-preview');
    seqEl.innerHTML = boxingState.sequence
      .map((item, idx) => `<span class="seq-chip ${idx === boxingState.roundIdx ? 'current' : ''}">${item.label}</span>`)
      .join('');
  }

  function advanceBoxingPhase() {
    const cur = boxingState.sequence[boxingState.roundIdx];
    if (!boxingState.inRest) {
      // End of work round
      if (boxingState.roundIdx >= boxingState.sequence.length - 1) {
        stopBoxingTimer();
        playBoxingBell(3);
        showToast('Session complete! Great rounds.');
        return;
      }
      boxingState.inRest = true;
      boxingState.remaining = cur.rest;
      boxingState.totalPhase = cur.rest;
      playBoxingBell(2);
    } else {
      // End of rest -> next round
      boxingState.roundIdx++;
      boxingState.inRest = false;
      const next = boxingState.sequence[boxingState.roundIdx];
      boxingState.remaining = next.work;
      boxingState.totalPhase = next.work;
      playBoxingBell(1);
    }
    renderBoxingTimer();
  }

  function stopBoxingTimer() {
    clearInterval(boxingState.interval);
    boxingState.running = false;
    renderBoxingTimer();
  }

  document.getElementById('boxing-start-btn').addEventListener('click', () => {
    if (boxingState.running) {
      stopBoxingTimer();
      return;
    }
    ensureAudio();
    boxingState.running = true;
    if (boxingState.remaining === boxingState.totalPhase && !boxingState.inRest) {
      playBoxingBell(1);
    }
    renderBoxingTimer();
    boxingState.interval = setInterval(() => {
      boxingState.remaining--;
      if (!boxingState.inRest && boxingState.remaining === 10) {
        playClapper();
      }
      if (boxingState.remaining <= 0) {
        advanceBoxingPhase();
      } else {
        renderBoxingTimer();
      }
    }, 1000);
  });

  document.getElementById('boxing-skip-btn').addEventListener('click', () => {
    advanceBoxingPhase();
  });

  document.getElementById('boxing-reset-btn').addEventListener('click', () => {
    selectBoxingPreset(boxingState.preset);
  });

  document.querySelectorAll('#boxing-presets .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => selectBoxingPreset(btn.dataset.preset));
  });

  ['custom-rounds', 'custom-work', 'custom-rest'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      if (boxingState.preset === 'custom') selectBoxingPreset('custom');
    });
  });

  // ==================== TAB 2: CINDY AMRAP TIMER ====================
  const cindyState = {
    minutes: 20,
    remaining: 1200,
    rounds: 0,
    scaled: false,
    running: false,
    interval: null
  };

  function renderCindyTimer() {
    document.getElementById('cindy-digits').textContent = formatMMSS(cindyState.remaining);
    document.getElementById('cindy-rounds-count').textContent = String(cindyState.rounds);
    document.getElementById('cindy-phase').textContent = cindyState.running
      ? `IN PROGRESS (${cindyState.minutes}-MIN AMRAP)`
      : `${cindyState.minutes}-MIN AMRAP`;
    document.getElementById('cindy-start-btn').textContent = cindyState.running ? 'Pause' : 'Start AMRAP';

    const face = document.getElementById('cindy-clock-face');
    face.classList.toggle('state-work', cindyState.running);

    const totalSec = cindyState.minutes * 60;
    const elapsed = totalSec - cindyState.remaining;
    const paceEl = document.getElementById('cindy-pace');
    if (cindyState.rounds > 0 && elapsed > 15) {
      const secPerRd = Math.round(elapsed / cindyState.rounds);
      const projected = Math.round((cindyState.rounds / elapsed) * totalSec);
      paceEl.textContent = `Avg ${formatMMSS(secPerRd)} / rd • Projected: ~${projected} rounds`;
    } else {
      paceEl.textContent = 'Start steady — first 5 mins should feel controlled';
    }

    document.getElementById('cindy-pull').textContent = cindyState.scaled ? '3' : '5';
    document.getElementById('cindy-push').textContent = cindyState.scaled ? '6' : '10';
    document.getElementById('cindy-squat').textContent = cindyState.scaled ? '9' : '15';
    document.getElementById('cindy-scale-btn').textContent = cindyState.scaled
      ? 'Scale: 3 / 6 / 9'
      : 'Scale: 5 / 10 / 15';
  }

  document.querySelectorAll('[data-cindy-mins]').forEach((btn) => {
    btn.addEventListener('click', () => {
      clearInterval(cindyState.interval);
      cindyState.running = false;
      cindyState.minutes = Number(btn.dataset.cindyMins);
      cindyState.remaining = cindyState.minutes * 60;
      document.querySelectorAll('[data-cindy-mins]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCindyTimer();
    });
  });

  document.getElementById('cindy-scale-btn').addEventListener('click', () => {
    cindyState.scaled = !cindyState.scaled;
    renderCindyTimer();
  });

  document.getElementById('cindy-round-btn').addEventListener('click', () => {
    cindyState.rounds++;
    playSoftChime();
    renderCindyTimer();
  });

  document.getElementById('cindy-undo-btn').addEventListener('click', () => {
    cindyState.rounds = Math.max(0, cindyState.rounds - 1);
    renderCindyTimer();
  });

  document.getElementById('cindy-start-btn').addEventListener('click', () => {
    if (cindyState.running) {
      clearInterval(cindyState.interval);
      cindyState.running = false;
      renderCindyTimer();
      return;
    }
    ensureAudio();
    cindyState.running = true;
    playBoxingBell(1);
    renderCindyTimer();
    cindyState.interval = setInterval(() => {
      cindyState.remaining--;
      if (cindyState.remaining === 10) playClapper();
      if (cindyState.remaining <= 0) {
        clearInterval(cindyState.interval);
        cindyState.running = false;
        cindyState.remaining = 0;
        playBoxingBell(3);
        showToast(`Time! Final Cindy score: ${cindyState.rounds} rounds`);
      }
      renderCindyTimer();
    }, 1000);
  });

  document.getElementById('cindy-save-btn').addEventListener('click', () => {
    if (cindyState.rounds <= 0) {
      showToast('Tap +1 Round to log your score first');
      return;
    }
    const modeLabel = cindyState.scaled ? '3/6/9 Scaled' : '5/10/15 Strict';
    if (!cindyState.scaled && cindyState.minutes === 20 && cindyState.rounds > state.cindyPB) {
      state.cindyPB = cindyState.rounds;
    }
    state.workoutHistory.unshift({
      id: `cindy-${Date.now()}`,
      date: todayISO(),
      dayTitle: `Cindy ${cindyState.minutes}m AMRAP`,
      type: 'AMRAP',
      summary: `${cindyState.rounds} rounds (${modeLabel})`
    });
    saveState();
    renderSnapshot();
    renderProgressTab();
    showToast(`Saved Cindy: ${cindyState.rounds} rounds!`);
  });

  document.getElementById('cindy-reset-btn').addEventListener('click', () => {
    clearInterval(cindyState.interval);
    cindyState.running = false;
    cindyState.remaining = cindyState.minutes * 60;
    cindyState.rounds = 0;
    renderCindyTimer();
  });

  // ==================== TAB 3: FUEL ====================
  function shiftDate(iso, deltaDays) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d + deltaDays);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function renderFuelTab() {
    const day = getFuelDay(fuelDate);
    document.getElementById('fuel-date-label').textContent = fuelDate === todayISO() ? 'Today' : fuelDate;

    const goal = state.settings.proteinGoal || 145;
    document.getElementById('protein-goal-input').value = goal;

    const total = day.items.reduce((s, item) => s + Number(item.grams || 0), 0);
    const left = Math.max(0, goal - total);
    const pct = Math.min(100, Math.round((total / goal) * 100));

    document.getElementById('fuel-protein-total').textContent = `${total} g`;
    document.getElementById('fuel-protein-remaining').textContent =
      left === 0 ? 'Goal hit! Nice work.' : `${left} g left`;
    document.getElementById('fuel-protein-bar').style.width = `${pct}%`;

    // Quick add buttons
    const qaEl = document.getElementById('protein-quick-adds');
    qaEl.innerHTML = '';
    QUICK_PROTEIN_ITEMS.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-food-btn';
      btn.innerHTML = `<span>${item.name}</span><span class="quick-food-g">+${item.grams}g</span>`;
      btn.addEventListener('click', () => {
        if (item.usesWhey && !state.order.delivered) {
          showToast('Order still in transit — mark delivered in the Stack card once it arrives!');
        }
        day.items.unshift({
          id: `f-${Date.now()}-${Math.random()}`,
          name: item.name,
          grams: item.grams,
          usesWhey: !!item.usesWhey
        });
        saveState();
        renderFuelTab();
        renderSnapshot();
        if (!item.usesWhey || state.order.delivered) {
          showToast(`+${item.grams}g protein added`);
        }
      });
      qaEl.appendChild(btn);
    });

    // Food log
    const logEl = document.getElementById('fuel-food-log');
    if (day.items.length === 0) {
      logEl.innerHTML = '<p class="muted small">No protein logged yet for this day. Tap any staple above.</p>';
    } else {
      logEl.innerHTML = '';
      day.items.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'food-log-item';
        row.innerHTML = `
          <span>${escapeHtml(item.name)}</span>
          <div class="food-log-right">
            <strong style="color:#34d399">${item.grams}g</strong>
            <button type="button" class="del-btn" aria-label="Remove">&times;</button>
          </div>
        `;
        row.querySelector('.del-btn').addEventListener('click', () => {
          day.items = day.items.filter((x) => x.id !== item.id);
          saveState();
          renderFuelTab();
          renderSnapshot();
        });
        logEl.appendChild(row);
      });
    }

    // Water & Hydration
    const wGoalL = state.settings.waterGoalL || 2.5;
    const wGoalMl = Math.round(wGoalL * 1000);
    const wMl = day.waterMl || 0;
    const wLeftMl = Math.max(0, wGoalMl - wMl);
    const wPct = Math.min(100, Math.round((wMl / wGoalMl) * 100));

    document.getElementById('water-goal-input').value = wGoalL.toFixed(2).replace(/\.00$/, '.0');
    document.getElementById('fuel-water-total').textContent = `${(wMl / 1000).toFixed(2)} L`;
    document.getElementById('fuel-water-remaining').textContent =
      wLeftMl === 0 ? 'Hydration goal hit!' : `${(wLeftMl / 1000).toFixed(2)} L left`;
    document.getElementById('fuel-water-bar').style.width = `${wPct}%`;

    const sliderMax = Math.max(3500, wGoalMl + 1000, Math.ceil(wMl / 250) * 250);
    const sliderEl = document.getElementById('water-slider');
    sliderEl.max = String(sliderMax);
    sliderEl.value = String(Math.min(sliderMax, wMl));
    document.getElementById('water-slider-max').textContent = `${(sliderMax / 1000).toFixed(1)} L`;

    const glassCount = Math.max(6, Math.min(24, Math.ceil(wGoalMl / 250)));
    const filledGlasses = Math.floor(wMl / 250);
    const glassesEl = document.getElementById('water-glasses');
    glassesEl.innerHTML = '';
    for (let i = 1; i <= glassCount; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `glass-btn ${i <= filledGlasses ? 'filled' : ''}`;
      btn.title = `${(i * 0.25).toFixed(2)} L (${i} × 250ml)`;
      btn.textContent = String(i);
      btn.addEventListener('click', () => {
        day.waterMl = i === filledGlasses ? (i - 1) * 250 : i * 250;
        saveState();
        renderFuelTab();
        renderSnapshot();
      });
      glassesEl.appendChild(btn);
    }

    document.querySelectorAll('[data-water-habit]').forEach((cb) => {
      cb.checked = !!(day.waterHabits && day.waterHabits[cb.dataset.waterHabit]);
    });

    // Protein Works Stack (In Transit vs Delivered)
    const delivered = !!(state.order && state.order.delivered);
    document.getElementById('stack-pending-view').classList.toggle('hidden', delivered);
    document.getElementById('stack-active-view').classList.toggle('hidden', !delivered);
    const stackPill = document.getElementById('stack-status-pill');

    if (!delivered) {
      stackPill.textContent = 'In Transit';
      stackPill.className = 'pill pill-amber';
    } else {
      const suppCount = (day.supps.creatine ? 1 : 0) + (day.supps.d3k2 ? 1 : 0);
      stackPill.textContent = suppCount === 2 ? 'Done • 2/2' : `Active • ${suppCount}/2`;
      stackPill.className = `pill ${suppCount === 2 ? 'pill-emerald' : 'pill-amber'}`;

      document.querySelectorAll('[data-supp]').forEach((cb) => {
        cb.checked = !!(day.supps && day.supps[cb.dataset.supp]);
      });

      // Compute remaining stash across all logged dates since delivery
      let wheyUsed = 0;
      let creatineUsed = 0;
      let d3Used = 0;
      const startDate = state.order.deliveredDate || '';
      Object.entries(state.fuelByDate).forEach(([dt, dObj]) => {
        if (startDate && dt < startDate) return;
        if (dObj.items) {
          wheyUsed += dObj.items.filter((x) => x.usesWhey || /Whey 360/i.test(x.name || '')).length;
        }
        if (dObj.supps?.creatine) creatineUsed++;
        if (dObj.supps?.d3k2) d3Used++;
      });

      document.getElementById('stash-whey').textContent = String(Math.max(0, (state.order.wheyStart || 80) - wheyUsed));
      document.getElementById('stash-creatine').textContent = String(Math.max(0, (state.order.creatineStart || 200) - creatineUsed));
      document.getElementById('stash-d3').textContent = String(Math.max(0, (state.order.d3Start || 180) - d3Used));
      document.getElementById('stack-delivered-date').textContent = startDate
        ? `Delivered ${startDate} • +0.5–1 kg early scale bump is normal muscle water`
        : 'Active stack • +0.5–1 kg early scale bump is normal muscle water';
    }

    // Sweet tooth
    const sweetPill = document.getElementById('sweet-kcal-pill');
    sweetPill.textContent = `${day.sweetKcal} / 200 kcal`;
    sweetPill.className = `pill ${day.sweetKcal > 250 ? 'pill-red' : 'pill-amber'}`;
    document.getElementById('sweet-timed-check').checked = !!day.sweetTimed;

    // Coke Zero & enamel
    document.getElementById('coke-count').textContent = String(day.cokeCount || 0);
    document.querySelectorAll('[data-enamel]').forEach((cb) => {
      cb.checked = !!(day.enamel && day.enamel[cb.dataset.enamel]);
    });
  }

  document.getElementById('fuel-prev-day').addEventListener('click', () => {
    fuelDate = shiftDate(fuelDate, -1);
    renderFuelTab();
  });

  document.getElementById('fuel-next-day').addEventListener('click', () => {
    fuelDate = shiftDate(fuelDate, 1);
    renderFuelTab();
  });

  document.getElementById('protein-goal-input').addEventListener('change', (e) => {
    const val = Math.max(80, Math.min(250, Number(e.target.value) || 145));
    state.settings.proteinGoal = val;
    saveState();
    renderFuelTab();
    renderSnapshot();
  });

  document.getElementById('custom-protein-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('custom-food-name');
    const gramsEl = document.getElementById('custom-food-grams');
    const name = nameEl.value.trim();
    const grams = Number(gramsEl.value);
    if (!name || !grams) return;
    const day = getFuelDay(fuelDate);
    day.items.unshift({ id: `f-${Date.now()}`, name, grams });
    nameEl.value = '';
    gramsEl.value = '';
    saveState();
    renderFuelTab();
    renderSnapshot();
    showToast(`Added ${name} (+${grams}g)`);
  });

  document.getElementById('snap-water-quick').addEventListener('click', () => {
    const day = getFuelDay(todayISO());
    day.waterMl = (day.waterMl || 0) + 250;
    saveState();
    renderSnapshot();
    if (fuelDate === todayISO()) renderFuelTab();
    showToast(`+250ml water (${(day.waterMl / 1000).toFixed(2)} L today)`);
  });

  document.getElementById('snap-water-minus').addEventListener('click', () => {
    const day = getFuelDay(todayISO());
    day.waterMl = Math.max(0, (day.waterMl || 0) - 250);
    saveState();
    renderSnapshot();
    if (fuelDate === todayISO()) renderFuelTab();
    showToast(`-250ml water (${(day.waterMl / 1000).toFixed(2)} L today)`);
  });

  document.getElementById('water-slider').addEventListener('input', (e) => {
    const day = getFuelDay(fuelDate);
    day.waterMl = Number(e.target.value) || 0;
    saveState();
    renderFuelTab();
    renderSnapshot();
  });

  document.getElementById('water-goal-input').addEventListener('change', (e) => {
    const val = Math.max(1.5, Math.min(6, Number(e.target.value) || 2.5));
    state.settings.waterGoalL = val;
    saveState();
    renderFuelTab();
    renderSnapshot();
  });

  document.querySelectorAll('[data-water-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const add = Number(btn.dataset.waterAdd);
      const day = getFuelDay(fuelDate);
      day.waterMl = (day.waterMl || 0) + add;
      saveState();
      renderFuelTab();
      renderSnapshot();
      const goalMl = Math.round((state.settings.waterGoalL || 2.5) * 1000);
      if (day.waterMl >= goalMl && day.waterMl - add < goalMl) {
        showToast('Daily hydration goal hit!');
      } else {
        showToast(`+${add}ml water logged`);
      }
    });
  });

  document.getElementById('water-minus-btn').addEventListener('click', () => {
    const day = getFuelDay(fuelDate);
    day.waterMl = Math.max(0, (day.waterMl || 0) - 250);
    saveState();
    renderFuelTab();
    renderSnapshot();
  });

  document.getElementById('water-reset-btn').addEventListener('click', () => {
    const day = getFuelDay(fuelDate);
    day.waterMl = 0;
    day.waterHabits = { morning: false, training: false, craving: false };
    saveState();
    renderFuelTab();
    renderSnapshot();
  });

  document.querySelectorAll('[data-water-habit]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const day = getFuelDay(fuelDate);
      if (!day.waterHabits) day.waterHabits = {};
      day.waterHabits[cb.dataset.waterHabit] = cb.checked;
      saveState();
    });
  });

  document.getElementById('stack-delivered-btn').addEventListener('click', () => {
    state.order.delivered = true;
    state.order.deliveredDate = todayISO();
    saveState();
    renderFuelTab();
    showToast('Protein Works stack activated! Take 5g creatine + 1 D3/K2 daily.');
  });

  document.getElementById('stack-toggle-pending-btn').addEventListener('click', () => {
    state.order.delivered = false;
    saveState();
    renderFuelTab();
    showToast('Switched back to In Transit');
  });

  document.querySelectorAll('[data-supp]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const day = getFuelDay(fuelDate);
      if (!day.supps) day.supps = { creatine: false, d3k2: false };
      day.supps[cb.dataset.supp] = cb.checked;
      saveState();
      renderFuelTab();
      if (day.supps.creatine && day.supps.d3k2) {
        showToast('Daily supplement stack complete!');
      }
    });
  });

  document.querySelectorAll('[data-sweet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const day = getFuelDay(fuelDate);
      day.sweetKcal = (day.sweetKcal || 0) + Number(btn.dataset.sweet);
      saveState();
      renderFuelTab();
    });
  });

  document.getElementById('sweet-reset-btn').addEventListener('click', () => {
    const day = getFuelDay(fuelDate);
    day.sweetKcal = 0;
    day.sweetTimed = false;
    saveState();
    renderFuelTab();
  });

  document.getElementById('sweet-timed-check').addEventListener('change', (e) => {
    const day = getFuelDay(fuelDate);
    day.sweetTimed = e.target.checked;
    saveState();
  });

  document.getElementById('coke-plus').addEventListener('click', () => {
    const day = getFuelDay(fuelDate);
    day.cokeCount = (day.cokeCount || 0) + 1;
    saveState();
    renderFuelTab();
    if (day.cokeCount > 1) showToast('Tip: swap extra cans to cold sparkling water or Clear Whey');
  });

  document.getElementById('coke-minus').addEventListener('click', () => {
    const day = getFuelDay(fuelDate);
    day.cokeCount = Math.max(0, (day.cokeCount || 0) - 1);
    saveState();
    renderFuelTab();
  });

  document.querySelectorAll('[data-enamel]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const day = getFuelDay(fuelDate);
      if (!day.enamel) day.enamel = {};
      day.enamel[cb.dataset.enamel] = cb.checked;
      saveState();
    });
  });

  // ==================== TAB 4: PROGRESS & BACKUP ====================
  function renderTrendSVG() {
    const box = document.getElementById('trend-chart-box');
    const entries = [...state.checkins].sort((a, b) => a.date.localeCompare(b.date));
    if (entries.length < 2) {
      box.innerHTML = `<p class="muted small" style="text-align:center;padding:24px;">Log at least 2 check-ins (e.g. every 2 weeks) to render your Weight &amp; Waist trend line.</p>`;
      return;
    }

    const W = 460;
    const H = 175;
    const padL = 38;
    const padR = 16;
    const padT = 18;
    const padB = 26;
    const weights = entries.map((e) => Number(e.weight));
    const minW = Math.min(...weights, 67) - 1;
    const maxW = Math.max(...weights, 73) + 1;

    const xFor = (i) => padL + (i / (entries.length - 1)) * (W - padL - padR);
    const yFor = (val) => H - padB - ((val - minW) / (maxW - minW)) * (H - padT - padB);

    // Goal band 68 - 72 kg
    const yTopBand = yFor(72);
    const yBotBand = yFor(68);
    const pts = entries.map((e, i) => `${xFor(i).toFixed(1)},${yFor(e.weight).toFixed(1)}`).join(' ');

    const circles = entries
      .map((e, i) => {
        const cx = xFor(i).toFixed(1);
        const cy = yFor(e.weight).toFixed(1);
        return `
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#f59e0b" stroke="#0b0e14" stroke-width="2" />
          <text x="${cx}" y="${Number(cy) - 9}" fill="#f3f6fc" font-size="10" text-anchor="middle">${e.weight}</text>
          <text x="${cx}" y="${H - 8}" fill="#93a0b8" font-size="9" text-anchor="middle">${e.date.slice(5)}</text>
        `;
      })
      .join('');

    box.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="185" role="img" aria-label="Weight trend chart">
        <rect x="${padL}" y="${yTopBand.toFixed(1)}" width="${W - padL - padR}" height="${Math.max(4, yBotBand - yTopBand).toFixed(1)}" fill="rgba(16,185,129,0.12)" rx="4" />
        <text x="${W - padR - 4}" y="${(yTopBand + 12).toFixed(1)}" fill="#34d399" font-size="9" text-anchor="end">Lean zone (68–72 kg)</text>
        <polyline fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
        ${circles}
      </svg>
    `;
  }

  function renderProgressTab() {
    document.getElementById('ci-date').value = todayISO();
    document.getElementById('ci-db-weight').value = state.settings.dbWeight;
    const latest = state.checkins[state.checkins.length - 1];
    if (latest) document.getElementById('ci-weight').value = latest.weight;

    // Check-in history
    const ciHist = document.getElementById('checkin-history');
    ciHist.innerHTML = '';
    [...state.checkins].reverse().forEach((c) => {
      const div = document.createElement('div');
      div.className = 'history-item';
      const extras = [
        c.waist ? `Waist ${c.waist}cm` : null,
        c.pullups ? `Pull-ups ${c.pullups}` : null,
        c.pushups ? `Push-ups ${c.pushups}` : null
      ].filter(Boolean).join(' • ');
      div.innerHTML = `
        <div>
          <strong>${c.date}</strong> &mdash; <span style="color:#fbbf24">${c.weight} kg</span>
          ${extras ? `<div class="muted small">${extras}</div>` : ''}
        </div>
        <button type="button" class="del-btn" aria-label="Delete check-in">&times;</button>
      `;
      div.querySelector('.del-btn').addEventListener('click', () => {
        if (state.checkins.length <= 1) {
          showToast('Keep at least one baseline check-in');
          return;
        }
        state.checkins = state.checkins.filter((x) => x.id !== c.id);
        saveState();
        renderProgressTab();
        renderSnapshot();
      });
      ciHist.appendChild(div);
    });

    // Workout history
    const wkList = document.getElementById('workout-history-list');
    if (state.workoutHistory.length === 0) {
      wkList.innerHTML = '<p class="muted small">Complete a session in the Train tab or save a Cindy score to see it here.</p>';
    } else {
      wkList.innerHTML = '';
      state.workoutHistory.slice(0, 20).forEach((item) => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerHTML = `
          <div>
            <strong>${escapeHtml(item.dayTitle)}</strong>
            <div class="muted small">${item.date} &bull; ${escapeHtml(item.summary)}</div>
          </div>
          <span class="pill pill-emerald">${escapeHtml(item.type)}</span>
        `;
        wkList.appendChild(div);
      });
    }

    // Dumbbell matrix
    document.getElementById('matrix-weight-pill').textContent = `Locked at ${state.settings.dbWeight} kg / hand`;
    const tbody = document.getElementById('db-matrix-body');
    tbody.innerHTML = getMatrixRows(state.settings.dbWeight)
      .map(
        (r) => `
          <tr>
            <td><strong>${r.ex}</strong></td>
            <td><span class="exercise-load">${r.mode}</span></td>
            <td>${r.target}</td>
            <td class="muted">${r.rule}</td>
          </tr>
        `
      )
      .join('');

    renderTrendSVG();
  }

  document.getElementById('checkin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const weight = Number(document.getElementById('ci-weight').value);
    const waist = Number(document.getElementById('ci-waist').value) || null;
    const pullups = Number(document.getElementById('ci-pullups').value) || null;
    const pushups = Number(document.getElementById('ci-pushups').value) || null;
    const dbWeight = Number(document.getElementById('ci-db-weight').value) || 10;
    const date = document.getElementById('ci-date').value || todayISO();

    if (!weight) return;
    state.settings.dbWeight = dbWeight;
    state.checkins.push({
      id: `ci-${Date.now()}`,
      date,
      weight,
      waist,
      pullups,
      pushups,
      dbWeight
    });
    saveState();
    renderProgressTab();
    renderTrainTab();
    renderSnapshot();
    showToast('Check-in saved!');
  });

  document.getElementById('clear-history-btn').addEventListener('click', () => {
    if (state.workoutHistory.length === 0) return;
    if (!confirm('Clear all completed workout history?')) return;
    state.workoutHistory = [];
    saveState();
    renderProgressTab();
    renderSnapshot();
    showToast('Workout history cleared');
  });

  // Export & Import JSON Backup
  document.getElementById('export-data-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `corner-and-cut-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON downloaded');
  });

  document.getElementById('import-data-input').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (!imported || typeof imported !== 'object') throw new Error('Invalid');
        state = {
          ...defaultState(),
          ...imported,
          settings: { ...defaultState().settings, ...(imported.settings || {}) },
          order: { ...defaultState().order, ...(imported.order || {}) }
        };
        saveState();
        renderAll();
        showToast('Backup restored!');
      } catch {
        showToast('Invalid backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderAll() {
    renderSnapshot();
    renderTrainTab();
    renderFuelTab();
    renderProgressTab();
    renderCindyTimer();
  }

  // ==================== CLOUD SYNC MODAL ====================
  function openSyncModal() {
    const modal = document.getElementById('sync-modal');
    document.getElementById('sync-pin-input').value = getSyncPin();
    if (!canUseCloudSync()) {
      setSyncBadge('', 'Sync: Local', 'Opened as a local file. Deploy to Netlify to enable PC ↔ iPhone cloud sync.');
    }
    modal.classList.remove('hidden');
  }

  function closeSyncModal() {
    document.getElementById('sync-modal').classList.add('hidden');
  }

  document.getElementById('header-sync-btn').addEventListener('click', openSyncModal);
  document.getElementById('sync-modal-close').addEventListener('click', closeSyncModal);
  document.getElementById('sync-modal').addEventListener('click', (e) => {
    if (e.target.id === 'sync-modal') closeSyncModal();
  });

  document.getElementById('sync-pin-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const pin = document.getElementById('sync-pin-input').value.trim();
    if (!pin) {
      showToast('Enter your Sync PIN first');
      return;
    }
    setSyncPin(pin);
    const ok = await pullFromCloud(false, false);
    if (ok) closeSyncModal();
  });

  document.getElementById('sync-pull-btn').addEventListener('click', async () => {
    const pin = document.getElementById('sync-pin-input').value.trim();
    if (pin) setSyncPin(pin);
    const ok = await pullFromCloud(false, true);
    if (ok) closeSyncModal();
  });

  document.getElementById('sync-push-btn').addEventListener('click', async () => {
    const pin = document.getElementById('sync-pin-input').value.trim();
    if (pin) setSyncPin(pin);
    const ok = await pushToCloud(false);
    if (ok) closeSyncModal();
  });

  document.getElementById('sync-disconnect-btn').addEventListener('click', () => {
    setSyncPin('');
    document.getElementById('sync-pin-input').value = '';
    setSyncBadge('', 'Sync: Local', 'Disconnected. Data stays locally on this device.');
    showToast('Cloud sync disconnected');
    closeSyncModal();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && canUseCloudSync() && getSyncPin()) {
      pullFromCloud(true, false);
    }
  });

  // ==================== INIT ====================
  selectBoxingPreset('full');
  renderAll();
  if (canUseCloudSync() && getSyncPin()) {
    pullFromCloud(true, false);
  } else {
    setSyncBadge('', canUseCloudSync() ? 'Setup Sync' : 'Sync: Local');
  }
})();
