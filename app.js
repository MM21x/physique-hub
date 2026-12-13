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

  const SKINCARE_STEPS = {
    am: [
      { key: 'cleanser', label: 'Cleanser' },
      { key: 'toner', label: 'Toner' },
      { key: 'serum', label: 'Serum' },
      { key: 'moisturizer', label: 'Moisturizer' },
      { key: 'sunscreen', label: 'Sunscreen' }
    ],
    pm: [
      { key: 'cleanser', label: 'Cleanser' },
      { key: 'toner', label: 'Toner' },
      { key: 'serum', label: 'Serum' },
      { key: 'moisturizer', label: 'Moisturizer' }
    ]
  };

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
        coachLink: false,
        exercises: [
          {
            id: 'mon-pullups',
            kind: 'core',
            name: 'Pull-Ups (Overhand)',
            sets: 4,
            load: `Bodyweight (+${w}kg backpack @ 12+)`,
            reps: '6–12 strict reps',
            rest: '90–120s',
            breathe: 'Inhale at dead hang → brace core → exhale sharply as you pull chin to bar → slow inhale lowering down.',
            note: 'Undroppable V-taper builder. Full dead hang, chest toward bar, zero kipping.'
          },
          {
            id: 'mon-bss',
            kind: 'core',
            name: 'Bulgarian Split Squats',
            sets: 3,
            load: `1×${w}kg chest → 2×${w}kg (${w2}kg)`,
            reps: '8–12 reps / leg',
            rest: '90s',
            breathe: 'Deep nasal inhale & brace at top → control lowering down → exhale forcefully as you drive up out of the bottom.',
            note: 'Undroppable leg power for punching snap & athletic legs. Start with 1 DB goblet-style, progress to 2 DBs.'
          },
          {
            id: 'mon-push-slot',
            kind: 'choice',
            slotName: 'Upper Chest & Push',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Feet-Elevated Push-Ups',
                short: 'Upper chest focus',
                sets: 4,
                load: 'Bodyweight (feet on chair/bed)',
                reps: '10–15 reps',
                rest: '90s',
                breathe: 'Inhale slowly lowering chest to floor (2–3s) → exhale sharply as you press back up.',
                note: 'Targets upper chest & front delts for the crisp Tom Holland / Jungkook torso.'
              },
              {
                key: 'B',
                name: 'Weighted Push-Ups',
                short: 'Backpack load',
                sets: 4,
                load: `+${w}kg in backpack`,
                reps: '8–12 reps',
                rest: '90s',
                breathe: 'Inhale & brace core at the top → controlled descent → forceful exhale pushing through the sticking point.',
                note: 'Best when bodyweight push-ups pass 20 clean reps.'
              },
              {
                key: 'C',
                name: 'Slow-Tempo / Archer Push-Ups',
                short: 'No gear progression',
                sets: 4,
                load: 'Bodyweight (3s down, 1s pause)',
                reps: '8–12 reps',
                rest: '90s',
                breathe: 'Smooth 3s inhale lowering → brief brace at bottom → sharp exhale driving up.',
                note: 'Harder unilateral leverage without needing a backpack.'
              }
            ]
          },
          {
            id: 'mon-shoulder-slot',
            kind: 'choice',
            slotName: 'Vertical Shoulder Push',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Standing DB Overhead Press',
                short: `2 × ${w}kg strict`,
                sets: 3,
                load: `2 × ${w}kg (${w2}kg total)`,
                reps: '8–12 reps',
                rest: '90s',
                breathe: 'Inhale & tuck ribs down at shoulders → exhale as you press overhead → inhale lowering smoothly.',
                note: 'Ribs tucked, squeeze glutes, zero lower-back arch.'
              },
              {
                key: 'B',
                name: 'Floor Seated Z-Press',
                short: 'Harder + core',
                sets: 3,
                load: `2 × ${w}kg (${w2}kg total)`,
                reps: '6–10 reps',
                rest: '90s',
                breathe: 'Deep belly inhale to lock torso upright → tight exhale pressing up → re-breathe at shoulders.',
                note: 'Seated on the floor with legs straight — removes all momentum and torches core.'
              },
              {
                key: 'C',
                name: 'Pike Push-Ups',
                short: 'Bodyweight option',
                sets: 3,
                load: 'Bodyweight (feet flat or elevated)',
                reps: '8–12 reps',
                rest: '90s',
                breathe: 'Inhale lowering head toward floor → exhale steadily pushing back to pike.',
                note: 'Great vertical press option if you want a pure calisthenics day.'
              }
            ]
          },
          {
            id: 'mon-arm-slot',
            kind: 'choice',
            slotName: 'Biceps & Forearms',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Hammer Curls',
                short: 'Best for heavy bag elbows',
                sets: 3,
                load: `2 × ${w}kg (${w}kg/arm)`,
                reps: '10–12 reps',
                rest: '60s',
                breathe: 'Exhale as you curl dumbbells up → slow 3-second nasal inhale while lowering.',
                note: '3-second controlled lowering phase, no back swing. Bulletproofs forearms/elbows.'
              },
              {
                key: 'B',
                name: 'Alternating Supinated DB Curls',
                short: 'Bicep peak focus',
                sets: 3,
                load: `2 × ${w}kg (${w}kg/arm)`,
                reps: '8–12 reps / arm',
                rest: '60s',
                breathe: 'Exhale on each curl squeeze → steady inhale lowering down (never hold breath).',
                note: 'Palms up with full squeeze at the top for arm definition.'
              }
            ]
          },
          {
            id: 'mon-abs-slot',
            kind: 'choice',
            slotName: 'Abs & Core',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Hanging Leg / Knee Raises',
                short: 'Pull-up bar',
                sets: 3,
                load: 'Bodyweight',
                reps: '8–15 reps',
                rest: '60s',
                breathe: 'Exhale ALL air out as knees/legs rise (crunches abs harder) → inhale controlled on the way down.',
                note: 'Curl pelvis slightly at the top instead of swinging.'
              },
              {
                key: 'B',
                name: 'Hollow Body Holds',
                short: 'Saves grip/elbows',
                sets: 3,
                load: 'Bodyweight',
                reps: '45–60 sec hold',
                rest: '45s',
                breathe: 'Never hold your breath! Take short, steady nasal inhales & tight exhales behind a braced core.',
                note: 'Pick this if your grip is cooked from pull-ups and hammer curls.'
              },
              {
                key: 'C',
                name: 'Weighted Dead Bugs',
                short: `1 × ${w}kg overhead`,
                sets: 3,
                load: `1 × ${w}kg (held overhead)`,
                reps: '10–12 / side',
                rest: '60s',
                breathe: 'Long slow exhale as leg extends out (glues lower back to floor) → inhale returning knee in.',
                note: 'Great anti-extension core strength for boxing.'
              }
            ]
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
        subtitle: 'Double-End Bag BEFORE Heavy Bag while timing is fresh • Use Video Coach for hands-free rounds',
        coachLink: true,
        exercises: [
          {
            id: 'tue-shadow',
            kind: 'core',
            name: 'Shadowboxing Warm-Up',
            sets: 2,
            load: 'Bodyweight / Hands up',
            reps: '3:00 work',
            rest: '1:00',
            breathe: 'Sharp "tsss" exhale on EVERY punch → relaxed nasal inhale while moving feet. 4s in / 6s out during the 1m rest.',
            note: 'Loosen shoulders, drill crisp jab-cross footwork and head movement.'
          },
          {
            id: 'tue-deb',
            kind: 'core',
            name: 'Double-End Bag (Timing & Rhythm)',
            sets: 4,
            load: 'Fresh arms first',
            reps: '3:00 work',
            rest: '1:00',
            breathe: 'Quick rhythmic "shh-shh" exhales matching each tap/combo — jaw relaxed, never hold breath while slipping.',
            note: 'Always before heavy bag! Focus on rhythm, snap, and slipping after combinations.'
          },
          {
            id: 'tue-heavy',
            kind: 'core',
            name: 'Heavy Bag (Combos & Power)',
            sets: 5,
            load: 'Gloves on',
            reps: '3:00 work',
            rest: '1:00',
            breathe: 'Forceful "tsss" exhale on impact (prevents gassing out & snaps punches) → deep nasal reset every time you step out.',
            note: 'Pivot back foot, snap hips, step off centerline after every 2–4 punch combo. Use Video Coach tab for hands-free callouts!'
          },
          {
            id: 'tue-cardio-slot',
            kind: 'choice',
            slotName: 'Post-Boxing Cardio Cooldown',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Easy Zone 2 Treadmill Jog',
                short: 'Aerobic base',
                sets: 1,
                load: 'Conversational pace',
                reps: '15–20 min',
                rest: 'None',
                breathe: 'Calm nasal rhythm: 3 steps inhale / 3 steps exhale. If you start mouth-gasping, slow the belt down!',
                note: 'Flushes fatigue and builds the fight-round aerobic engine.'
              },
              {
                key: 'B',
                name: 'Brisk Incline Treadmill Walk',
                short: 'Zero knee impact',
                sets: 1,
                load: '8–12% incline',
                reps: '20 min',
                rest: 'None',
                breathe: '100% nasal breathing — 4 steps inhale / 4 steps exhale to train CO2 tolerance & aerobic efficiency.',
                note: 'Same Zone 2 heart rate & calorie burn with zero joint pounding.'
              },
              {
                key: 'C',
                name: 'Skip Cooldown Today',
                short: 'Short on time',
                sets: 1,
                load: 'Stretch 5 min',
                reps: '5 min cooldown',
                rest: 'None',
                breathe: '10 slow down-regulation breaths: 4s inhale through nose → 6–8s slow exhale to calm heart rate.',
                note: 'Completely fine if the 11 boxing rounds already smoked you.'
              }
            ]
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
        coachLink: false,
        exercises: [
          {
            id: 'wed-chinups',
            kind: 'core',
            name: 'Chin-Ups (Palms Facing You)',
            sets: 4,
            load: 'Bodyweight',
            reps: '6–12 strict reps',
            rest: '90–120s',
            breathe: 'Inhale at dead hang → brace core → exhale sharply pulling chin over bar → slow inhale lowering.',
            note: 'Undroppable biceps + lower-lat builder. Full stretch at the bottom, chin cleanly over bar.'
          },
          {
            id: 'wed-rdl',
            kind: 'core',
            name: 'Single-Leg DB RDLs',
            sets: 3,
            load: `1×${w}kg → 2×${w}kg (${w2}kg)`,
            reps: '10–12 reps / leg',
            rest: '90s',
            breathe: 'Inhale & brace core as you hinge hips back → smooth exhale driving hips forward to stand tall.',
            note: 'Undroppable posterior chain (glutes & hamstrings) for punching power and treadmill injury prevention.'
          },
          {
            id: 'wed-tricep-slot',
            kind: 'choice',
            slotName: 'Triceps & Arm Definition',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Diamond Push-Ups',
                short: 'Compound + triceps',
                sets: 3,
                load: 'Bodyweight',
                reps: '8–15 reps',
                rest: '90s',
                breathe: 'Inhale controlled on the way down → sharp exhale pushing up through triceps.',
                note: 'Triceps are ~2/3 of your arm size. Keep elbows tucked ~45°.'
              },
              {
                key: 'B',
                name: 'Two-Handed Overhead DB Tricep Extension',
                short: `1 × ${w}kg stretch`,
                sets: 3,
                load: `1 × ${w}kg (both hands)`,
                reps: '12–15 reps',
                rest: '60s',
                breathe: 'Slow inhale lowering dumbbell behind head → crisp exhale extending arms overhead.',
                note: 'Huge stretch on the long head of the tricep; zero wrist strain.'
              },
              {
                key: 'C',
                name: 'Diamond Push-Ups + 1 Extension Drop Set',
                short: 'Max arm pump',
                sets: 3,
                load: `Bodyweight + 1×${w}kg`,
                reps: '10–12 + burnout',
                rest: '90s',
                breathe: 'Exhale on every press/extension — take 2 steady breaths before starting the burnout drop set.',
                note: 'Do 3 sets of diamonds, then 1 slow burnout set of overhead extensions.'
              }
            ]
          },
          {
            id: 'wed-sidedelt-slot',
            kind: 'choice',
            slotName: 'Side Delts (V-Taper Width)',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Wide-Grip DB Upright Rows',
                short: `Best at 2 × ${w}kg`,
                sets: 3,
                load: `2 × ${w}kg (${w2}kg total)`,
                reps: '10–15 reps',
                rest: '60s',
                breathe: 'Exhale pulling elbows wide to shoulder height (brief pause) → slow nasal inhale lowering.',
                note: 'Pull elbows out wide to shoulder height, pause 1s. Solves 10 kg being too heavy for strict lateral raises.'
              },
              {
                key: 'B',
                name: 'Light Band / 2L Bottle Lateral Raises',
                short: 'Strict isolation',
                sets: 3,
                load: 'Light band or 2L bottles',
                reps: '15–20 reps',
                rest: '45s',
                breathe: 'Steady exhale lifting arms to side → smooth inhale lowering (keep neck & traps relaxed).',
                note: 'Pure side-delt burn with zero trap takeover.'
              },
              {
                key: 'C',
                name: 'Single-Arm Leaning Bent-Arm Lateral Raise',
                short: `1 × ${w}kg`,
                sets: 3,
                load: `1 × ${w}kg (90° bent elbow)`,
                reps: '10–12 / arm',
                rest: '60s',
                breathe: 'Exhale raising elbow to shoulder height → 2–3s inhale lowering smoothly.',
                note: 'Bending the elbow shortens the lever so 10 kg hits side delts cleanly.'
              }
            ]
          },
          {
            id: 'wed-reardelt-slot',
            kind: 'choice',
            slotName: 'Rear Delts & Shoulder Health',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Elbows-Flared Bent-Over DB Rows',
                short: `2 × ${w}kg`,
                sets: 3,
                load: `2 × ${w}kg (${w2}kg total)`,
                reps: '10–15 reps',
                rest: '60s',
                breathe: 'Brace belly → exhale pulling elbows wide & squeezing upper back 1s → inhale lowering.',
                note: 'Hinge forward, pull elbows out ~60° toward chest, pause 1s at top. Balances boxing/push-ups.'
              },
              {
                key: 'B',
                name: 'Single-Arm Supported High DB Rows',
                short: `1 × ${w}kg strict`,
                sets: 3,
                load: `1 × ${w}kg (hand on bed/bench)`,
                reps: '12–15 / arm',
                rest: '60s',
                breathe: 'Exhale pulling elbow high & back → slow inhale letting shoulder blade stretch forward.',
                note: 'Takes lower-back fatigue out so you isolate rear delts and mid-back cleanly.'
              },
              {
                key: 'C',
                name: 'Band Pull-Aparts / Bottle Rear Flyes',
                short: 'High-rep posture',
                sets: 3,
                load: 'Light band or water bottles',
                reps: '18–25 reps',
                rest: '45s',
                breathe: 'Exhale opening chest & squeezing shoulder blades → calm inhale returning.',
                note: 'Zero joint stress, awesome shoulder prehab.'
              }
            ]
          },
          {
            id: 'wed-core-slot',
            kind: 'choice',
            slotName: 'Core Bracing',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Hollow Body Hold',
                short: 'Boxing trunk brace',
                sets: 3,
                load: 'Bodyweight',
                reps: '45–60 sec',
                rest: '45s',
                breathe: 'Steady shallow breaths behind a tight core — never hold breath or puff stomach out.',
                note: 'Press lower back flat into the floor.'
              },
              {
                key: 'B',
                name: 'Weighted Plank',
                short: `+${w}kg backpack`,
                sets: 3,
                load: `Bodyweight or +${w}kg`,
                reps: '45–60 sec',
                rest: '45s',
                breathe: 'Slow nasal inhale (3s) → tight pursed-lip exhale (4s) squeezing abs harder on every exhale.',
                note: 'Squeeze glutes & abs hard — don’t let hips sag.'
              }
            ]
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
        subtitle: 'Sharp technical hands + high-output heavy bag rounds • Follow along in Video Coach',
        coachLink: true,
        exercises: [
          {
            id: 'thu-shadow',
            kind: 'core',
            name: 'Shadowboxing (Defense & Angles)',
            sets: 2,
            load: 'Bodyweight',
            reps: '3:00 work',
            rest: '1:00',
            breathe: 'Sharp "tsss" on every punch & slip → quiet nasal inhales on footwork resets.',
            note: 'Slip-counter, roll-under, pivot out after every 3-punch combo.'
          },
          {
            id: 'thu-deb',
            kind: 'core',
            name: 'Double-End Bag (Speed & Counters)',
            sets: 4,
            load: 'Fresh arms',
            reps: '3:00 work',
            rest: '1:00',
            breathe: 'Keep breath rhythmic and light — tiny sharp exhales on each strike so shoulders stay loose, never tense.',
            note: 'Stay light on the balls of your feet, chin tucked, non-punching hand glued to cheek.'
          },
          {
            id: 'thu-heavy-slot',
            kind: 'choice',
            slotName: 'Heavy Bag Main Block',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Video Coach Callout Rounds',
                short: 'Hands-free drill',
                sets: 5,
                load: 'Gloves on (Video Coach tab)',
                reps: '3:00 work',
                rest: '1:00',
                breathe: 'Exhale sharply on every called punch → during the 1m auto-paused rest, do 4s nose in / 6s mouth out to drop HR fast.',
                note: 'Play a callout boxing video with auto-pause rest so you never touch the screen.'
              },
              {
                key: 'B',
                name: 'Freestyle Power + 30s Burnout Finisher',
                short: 'Self-paced',
                sets: 5,
                load: 'Heavy bag',
                reps: '3:00 work (final 30s nonstop 1–2s)',
                rest: '1:00',
                breathe: 'During the final 30s burnout, exhale fast on every 2nd punch ("tsss-tsss") — holding breath here is what causes sudden exhaustion.',
                note: 'Crisp combos for 2:30, then high-tempo straight punches for the final 30s.'
              }
            ]
          }
        ]
      },
      {
        id: 'fri',
        short: 'FRI',
        tag: 'Cindy AMRAP',
        type: 'AMRAP BENCHMARK',
        badgeClass: 'badge-amber',
        title: 'Friday — "Cindy" Conditioning Benchmark',
        subtitle: 'Tom Holland circuit • 48h clear of Mon & Wed pull-ups',
        coachLink: true,
        exercises: [
          {
            id: 'fri-cindy-slot',
            kind: 'choice',
            slotName: 'Cindy AMRAP Circuit',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Full 20-Min "Cindy" AMRAP',
                short: '5 Pull / 10 Push / 15 Squat',
                sets: 1,
                load: 'Strict bodyweight (no kipping)',
                reps: '20 min (Goal: 10–12+ rds)',
                rest: 'Pace steady',
                breathe: '1 breath per rep (exhale on every pull-up/push-up/squat rise) + 2 slow reset breaths between stations so you don’t redline at min 6.',
                note: 'Start slower than you think for the first 5 mins! Use the Cindy counter drawer in the Video Coach tab.'
              },
              {
                key: 'B',
                name: 'Scaled 20-Min "Cindy"',
                short: '3 Pull / 6 Push / 9 Squat',
                sets: 1,
                load: 'Strict bodyweight',
                reps: '20 min continuous',
                rest: 'Pace steady',
                breathe: 'Stay in nasal-in / mouth-out rhythm during squats to recover your lungs before jumping back on the bar.',
                note: 'Same ratio — keeps every pull-up and push-up crisp if 5s stall mid-workout.'
              },
              {
                key: 'C',
                name: 'Short 12–15 Min "Cindy"',
                short: 'Busy-day version',
                sets: 1,
                load: 'Strict bodyweight',
                reps: '12–15 min (5 / 10 / 15)',
                rest: 'Pace steady',
                breathe: 'Exhale cleanly on every rep; use the 15 air squats as active breathing recovery.',
                note: 'Great option when energy is lower or you are short on time.'
              }
            ]
          },
          {
            id: 'fri-finisher-slot',
            kind: 'choice',
            slotName: 'Optional 5-Min Finisher',
            defaultChoice: 'B',
            options: [
              {
                key: 'A',
                name: 'Hammer Curls or Hanging Leg Raises',
                short: 'Only if fresh',
                sets: 2,
                load: `2 × ${w}kg or bar`,
                reps: '12–15 reps',
                rest: '60s',
                breathe: 'Wait until breathing is fully calm after Cindy, then exhale on effort / slow inhale lowering.',
                note: 'Catch your breath 3 mins after Cindy first.'
              },
              {
                key: 'B',
                name: 'Skip Finisher (Recommended)',
                short: 'Protect recovery',
                sets: 1,
                load: 'Cool down + Whey 360',
                reps: '5 min stretch',
                rest: 'None',
                breathe: 'Walk slowly for 3 mins doing 4s nose inhale → 6s slow mouth exhale to switch into recovery mode.',
                note: 'Cindy already gives huge upper-body volume — save your elbows.'
              }
            ]
          }
        ]
      },
      {
        id: 'sat',
        short: 'SAT',
        tag: 'Cardio / Z2',
        type: 'ENDURANCE',
        badgeClass: 'badge-emerald',
        title: 'Saturday — Aerobic Engine',
        subtitle: 'Pick whichever option matches how your legs feel today',
        coachLink: false,
        exercises: [
          {
            id: 'sat-cardio-slot',
            kind: 'choice',
            slotName: 'Saturday Conditioning Choice',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Zone 2 Treadmill Run',
                short: 'Best all-rounder',
                sets: 1,
                load: 'Conversational pace',
                reps: '30–40 min steady',
                rest: 'None',
                breathe: 'Best workout to fix poor breathing! Stick to 3 steps inhale / 3 steps exhale through your nose (slow down if you gasp).',
                note: 'Builds deep cardio endurance and burns fat without spiking fatigue.'
              },
              {
                key: 'B',
                name: 'Fight-Pace Treadmill Intervals',
                short: 'High intensity (1×/wk max)',
                sets: 8,
                load: 'Hard run / brisk walk',
                reps: '1:00 hard',
                rest: '1:00 walk',
                breathe: 'Hard minute: deep rhythmic 2 steps in / 2 steps out. Walk minute: immediately switch to 4s nose in / 6s mouth out to train fast HR recovery.',
                note: 'Pick this only if legs feel springy and rested.'
              },
              {
                key: 'C',
                name: 'Light Double-End Bag + Incline Walk',
                short: 'Skill + low impact',
                sets: 4,
                load: '4 light rds + 20m walk',
                reps: '3:00 light rds',
                rest: '1:00',
                breathe: 'Light "tsss" exhales on the bag, then 100% nasal breathing during the 20m incline walk.',
                note: 'Great active-recovery boxing touch without heavy bag wear.'
              }
            ]
          }
        ]
      },
      {
        id: 'sun',
        short: 'SUN',
        tag: 'Reset / Z2',
        type: 'RECOVERY',
        badgeClass: 'badge-emerald',
        title: 'Sunday — Upper-Body Reset & Recovery',
        subtitle: 'Zero pull-ups, push-ups, curls, or heavy bag — recharge fresh for Monday Strength A',
        coachLink: false,
        exercises: [
          {
            id: 'sun-reset-slot',
            kind: 'choice',
            slotName: 'Sunday Reset Choice',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Easy Zone 2 Walk/Jog + Floor Core + Mobility',
                short: 'Active recovery',
                sets: 1,
                load: '25–30m easy + 3×45s plank',
                reps: 'Light flush',
                rest: 'Relaxed',
                breathe: '100% relaxed nasal breathing on the walk, and finish with 2 mins of box breathing (4s in / 4s hold / 4s out / 4s hold).',
                note: 'Floor core only (no hanging bar) so forearms/elbows get a full 48h reset.'
              },
              {
                key: 'B',
                name: 'Full Rest Day',
                short: '100% off training',
                sets: 1,
                load: 'Sleep, 145g protein, 2.5L water',
                reps: 'Full recovery',
                rest: 'All day',
                breathe: 'Optional 3 mins before bed: 4s nasal inhale → 6s slow exhale to improve deep sleep.',
                note: 'Muscle grows when you rest. Come into Monday Strength A 100% fresh.'
              }
            ]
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

  // ==================== STATE & CLOUD SYNC ====================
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
        fruitGoal: 3,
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
      workoutProgress: {}, // { mon: { sets: {}, reps: {}, choices: {}, notes: '' } }
      workoutHistory: [],
      fuelByDate: {},
      savedVideos: [], // [{ id, title, ytId, url }]
      checkins: [
        { id: 'init-1', date: todayISO(), weight: 68.5, waist: null, pullups: null, pushups: null, dbWeight: 10 }
      ],
      cindyPB: 0,
      updatedAt: 0
    };
  }

  function mergeImportedState(rawObj) {
    return {
      ...defaultState(),
      ...rawObj,
      settings: { ...defaultState().settings, ...(rawObj.settings || {}) },
      order: { ...defaultState().order, ...(rawObj.order || {}) },
      savedVideos: Array.isArray(rawObj.savedVideos) ? rawObj.savedVideos : []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return mergeImportedState(JSON.parse(raw));
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let fuelDate = todayISO();
  let historySelectedDate = todayISO();
  let activeSkinMode = new Date().getHours() >= 17 ? 'pm' : 'am';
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
      // ignore
    }
  }

  function setSyncBadge(mode, label, detailText) {
    const btn = document.getElementById('header-sync-btn');
    if (btn) {
      btn.className = `pill pill-sync ${mode || ''}`.trim();
      btn.textContent = label;
    }
    const detail = document.getElementById('sync-status-detail');
    if (detail && detailText) detail.textContent = detailText;
  }

  function saveState(skipRemote = false) {
    if (!skipRemote) state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Could not save state:', e);
    }
    if (!skipRemote && canUseCloudSync() && getSyncPin()) {
      clearTimeout(syncDebounce);
      setSyncBadge('syncing', 'Syncing…');
      syncDebounce = setTimeout(() => pushToCloud(true), 700);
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
        headers: { 'Content-Type': 'application/json', 'X-Sync-Pin': pin },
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

  function defaultSkincareDay() {
    return {
      am: { cleanser: false, toner: false, serum: false, moisturizer: false, sunscreen: false },
      pm: { cleanser: false, toner: false, serum: false, moisturizer: false }
    };
  }

  function getFuelDay(dateStr) {
    if (!state.fuelByDate[dateStr]) {
      state.fuelByDate[dateStr] = {
        items: [],
        waterMl: 0,
        waterHabits: { morning: false, training: false, craving: false },
        fruitItems: [],
        skincare: defaultSkincareDay(),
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
    if (!Array.isArray(day.fruitItems)) day.fruitItems = [];
    if (!day.skincare) day.skincare = defaultSkincareDay();
    if (!day.skincare.am) day.skincare.am = defaultSkincareDay().am;
    if (!day.skincare.pm) day.skincare.pm = defaultSkincareDay().pm;
    if (!day.supps) day.supps = { creatine: false, d3k2: false };
    return day;
  }

  function computeStashRemaining() {
    let wheyUsed = 0;
    let creatineUsed = 0;
    let d3Used = 0;
    const startDate = state.order?.deliveredDate || '';
    Object.entries(state.fuelByDate).forEach(([dt, dObj]) => {
      if (startDate && dt < startDate) return;
      if (dObj.items) {
        wheyUsed += dObj.items.filter((x) => x.usesWhey || /Whey 360/i.test(x.name || '')).length;
      }
      if (dObj.supps?.creatine) creatineUsed++;
      if (dObj.supps?.d3k2) d3Used++;
    });
    return {
      whey: Math.max(0, (state.order?.wheyStart || 80) - wheyUsed),
      creatine: Math.max(0, (state.order?.creatineStart || 200) - creatineUsed),
      d3: Math.max(0, (state.order?.d3Start || 180) - d3Used)
    };
  }

  // ==================== WEB AUDIO (BELL, CLAPPER, CHIME) ====================
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playBoxingBell(strikes = 3) {
    const soundOn = document.getElementById('coach-sound-toggle')?.checked ?? true;
    if (!soundOn) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    for (let i = 0; i < strikes; i++) {
      const start = ctx.currentTime + i * 0.22;
      [880, 1318, 1760, 2489].forEach((f, idx) => {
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
    const soundOn = document.getElementById('coach-sound-toggle')?.checked ?? true;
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

  function playSoftChime(freq = 659.25) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const start = ctx.currentTime;
    [freq * 0.8, freq].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start + i * 0.08);
      gain.gain.setValueAtTime(0.11, start + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, start + i * 0.08 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start + i * 0.08);
      osc.stop(start + i * 0.08 + 0.4);
    });
  }

  // ==================== TOAST & NAV ====================
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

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

  // ==================== FRONT & CENTRE DAILY COMMAND CENTER ====================
  function renderCommandCenter() {
    const today = todayISO();
    const todayFuel = getFuelDay(today);

    // Header DB badge
    document.getElementById('header-db-badge').textContent = `DB: ${state.settings.dbWeight} kg`;

    // 1. Protein Card
    const pGoal = state.settings.proteinGoal || 145;
    const pTotal = todayFuel.items.reduce((sum, x) => sum + Number(x.grams || 0), 0);
    const pLeft = Math.max(0, pGoal - pTotal);
    const pPct = Math.min(100, Math.round((pTotal / pGoal) * 100));

    document.getElementById('snap-protein').textContent = String(pTotal);
    document.getElementById('snap-protein-goal').textContent = `/ ${pGoal} g`;
    document.getElementById('snap-protein-left').textContent = pLeft === 0 ? 'Goal hit!' : `${pLeft}g left`;
    document.getElementById('snap-protein-bar').style.width = `${pPct}%`;

    // 2. Water Card
    const wGoalL = state.settings.waterGoalL || 2.5;
    const wGoalMl = Math.round(wGoalL * 1000);
    const wMl = todayFuel.waterMl || 0;
    const wLeftMl = Math.max(0, wGoalMl - wMl);
    const wPct = Math.min(100, Math.round((wMl / wGoalMl) * 100));

    document.getElementById('snap-water').textContent = (wMl / 1000).toFixed(2);
    document.getElementById('snap-water-goal').textContent = `/ ${wGoalL.toFixed(1)} L`;
    document.getElementById('snap-water-left').textContent = wLeftMl === 0 ? 'Hydrated!' : `${(wLeftMl / 1000).toFixed(2)}L left`;
    document.getElementById('snap-water-bar').style.width = `${wPct}%`;

    const cmdSliderMax = Math.max(3500, wGoalMl + 1000, Math.ceil(wMl / 250) * 250);
    const cmdSlider = document.getElementById('snap-water-slider');
    cmdSlider.max = String(cmdSliderMax);
    cmdSlider.value = String(Math.min(cmdSliderMax, wMl));

    // 3. Dedicated Fruit Card
    const fGoal = state.settings.fruitGoal || 3;
    const fCount = (todayFuel.fruitItems || []).length;
    const fLeft = Math.max(0, fGoal - fCount);
    const fPct = Math.min(100, Math.round((fCount / fGoal) * 100));
    document.getElementById('snap-fruit').textContent = String(fCount);
    document.getElementById('snap-fruit-goal').textContent = `/ ${fGoal} servings`;
    document.getElementById('snap-fruit-left').textContent = fLeft === 0 ? 'Goal hit!' : `${fLeft} left`;
    document.getElementById('snap-fruit-bar').style.width = `${fPct}%`;

    // 4. Dedicated Skincare Card (AM x/5 & PM x/4)
    const skin = todayFuel.skincare || defaultSkincareDay();
    const amDone = SKINCARE_STEPS.am.filter((s) => skin.am[s.key]).length;
    const pmDone = SKINCARE_STEPS.pm.filter((s) => skin.pm[s.key]).length;
    const steps = SKINCARE_STEPS[activeSkinMode];
    const modeDone = activeSkinMode === 'am' ? amDone : pmDone;
    const modeTotal = steps.length;
    const skinPct = Math.round((modeDone / modeTotal) * 100);

    document.getElementById('snap-skin-count').textContent = String(modeDone);
    document.getElementById('snap-skin-goal').textContent = `/ ${modeTotal} ${activeSkinMode.toUpperCase()}`;
    document.getElementById('snap-skin-pill').textContent = `AM ${amDone}/5 • PM ${pmDone}/4`;
    document.getElementById('snap-skin-bar').style.width = `${skinPct}%`;
    document.getElementById('skin-tab-am').classList.toggle('active', activeSkinMode === 'am');
    document.getElementById('skin-tab-pm').classList.toggle('active', activeSkinMode === 'pm');

    const skinListEl = document.getElementById('skin-steps-list');
    skinListEl.innerHTML = '';
    steps.forEach((step, idx) => {
      const checked = !!skin[activeSkinMode][step.key];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `skin-step-btn ${checked ? 'done' : ''}`;
      btn.innerHTML = `<span class="skin-step-num">${checked ? '&#10003;' : `${idx + 1}.`}</span><span>${step.label}</span>`;
      btn.addEventListener('click', () => {
        skin[activeSkinMode][step.key] = !skin[activeSkinMode][step.key];
        saveState();
        renderCommandCenter();
        renderHistoryExplorer();
        const nowDone = steps.filter((s) => skin[activeSkinMode][s.key]).length;
        if (nowDone === modeTotal && skin[activeSkinMode][step.key]) {
          showToast(`${activeSkinMode === 'am' ? 'Morning' : 'Night'} skincare complete (${modeTotal}/${modeTotal})!`);
        }
      });
      skinListEl.appendChild(btn);
    });

    // 5. Daily Stack & Coke Card
    const delivered = !!(state.order && state.order.delivered);
    document.getElementById('cmd-stack-pending').classList.toggle('hidden', delivered);
    document.getElementById('cmd-stack-active').classList.toggle('hidden', !delivered);
    const cmdPill = document.getElementById('cmd-stack-pill');
    const cmdTitle = document.getElementById('cmd-stack-title');

    if (!delivered) {
      cmdTitle.textContent = 'Protein Works Order';
      cmdPill.textContent = 'In Transit';
      cmdPill.className = 'pill pill-amber';
    } else {
      const done = (todayFuel.supps.creatine ? 1 : 0) + (todayFuel.supps.d3k2 ? 1 : 0);
      cmdTitle.textContent = 'Daily Supplements';
      cmdPill.textContent = done === 2 ? 'Done 2/2' : `${done}/2 Today`;
      cmdPill.className = `pill ${done === 2 ? 'pill-emerald' : 'pill-amber'}`;

      const stash = computeStashRemaining();
      const cBtn = document.getElementById('cmd-toggle-creatine');
      const dBtn = document.getElementById('cmd-toggle-d3');
      cBtn.classList.toggle('checked', !!todayFuel.supps.creatine);
      dBtn.classList.toggle('checked', !!todayFuel.supps.d3k2);
      document.getElementById('cmd-check-creatine').innerHTML = todayFuel.supps.creatine ? '&#9745;' : '&#9744;';
      document.getElementById('cmd-check-d3').innerHTML = todayFuel.supps.d3k2 ? '&#9745;' : '&#9744;';
      document.getElementById('cmd-rem-creatine').textContent = `${stash.creatine} scoops left`;
      document.getElementById('cmd-rem-d3').textContent = `${stash.d3} caps left`;
    }
    document.getElementById('cmd-coke-count').textContent = String(todayFuel.cokeCount || 0);

    // 5. Bodyweight & Today's Focus
    const latestCheckin = state.checkins[state.checkins.length - 1];
    const weightVal = latestCheckin ? Number(latestCheckin.weight) : 68.5;
    document.getElementById('snap-weight').textContent = weightVal.toFixed(1);
    const wInput = document.getElementById('snap-weight-input');
    if (document.activeElement !== wInput) {
      wInput.value = weightVal.toFixed(1);
    }

    const plan = getWeeklyPlan(state.settings.dbWeight);
    const todayPlan = plan.find((d) => d.id === todayDayId()) || plan[0];
    document.getElementById('snap-today-focus').textContent = todayPlan.tag;
    const cindyTxt = state.cindyPB > 0 ? `Cindy PB: ${state.cindyPB} rds` : 'Cindy PB: —';
    document.getElementById('snap-sessions-meta').textContent = `${state.workoutHistory.length} logged • ${cindyTxt}`;
    document.getElementById('cindy-pb-pill').textContent = `PB: ${state.cindyPB} rds`;

    renderStreakBar();
  }

  // Front Protein Quick-Adds & Undo
  document.querySelectorAll('[data-quick-protein]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const grams = Number(btn.dataset.quickProtein);
      const name = btn.dataset.quickName || 'Protein';
      const usesWhey = btn.dataset.quickWhey === 'true';
      const day = getFuelDay(todayISO());
      day.items.unshift({ id: `f-${Date.now()}-${Math.random()}`, name, grams, usesWhey });
      saveState();
      renderCommandCenter();
      if (fuelDate === todayISO()) renderFuelTab();
      showToast(`+${grams}g ${name}`);
    });
  });

  document.getElementById('snap-protein-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('snap-food-name');
    const gramsEl = document.getElementById('snap-food-grams');
    const name = nameEl.value.trim();
    const grams = Number(gramsEl.value);
    if (!name || !grams) return;
    getFuelDay(todayISO()).items.unshift({
      id: `f-${Date.now()}-${Math.random()}`,
      name,
      grams,
      usesWhey: /whey\s*360/i.test(name)
    });
    nameEl.value = '';
    gramsEl.value = '';
    saveState();
    renderCommandCenter();
    if (fuelDate === todayISO()) renderFuelTab();
    showToast(`Added ${name} (+${grams}g)`);
  });

  document.getElementById('snap-protein-undo').addEventListener('click', () => {
    const day = getFuelDay(todayISO());
    if (day.items.length === 0) {
      showToast('Nothing to undo today');
      return;
    }
    const removed = day.items.shift();
    saveState();
    renderCommandCenter();
    if (fuelDate === todayISO()) renderFuelTab();
    showToast(`Removed ${removed.name} (-${removed.grams}g)`);
  });

  // Front Water Controls + Slider
  function adjustTodayWater(deltaMl) {
    const day = getFuelDay(todayISO());
    day.waterMl = Math.max(0, (day.waterMl || 0) + deltaMl);
    saveState();
    renderCommandCenter();
    if (fuelDate === todayISO()) renderFuelTab();
    showToast(`${deltaMl > 0 ? '+' : ''}${deltaMl}ml (${(day.waterMl / 1000).toFixed(2)} L)`);
  }

  document.getElementById('snap-water-quick').addEventListener('click', () => adjustTodayWater(250));
  document.getElementById('snap-water-500').addEventListener('click', () => adjustTodayWater(500));
  document.getElementById('snap-water-minus').addEventListener('click', () => adjustTodayWater(-250));

  document.getElementById('snap-water-slider').addEventListener('input', (e) => {
    const day = getFuelDay(todayISO());
    day.waterMl = Number(e.target.value) || 0;
    saveState();
    renderCommandCenter();
    if (fuelDate === todayISO()) renderFuelTab();
  });

  document.querySelectorAll('[data-skin-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSkinMode = btn.dataset.skinMode;
      renderCommandCenter();
    });
  });

  // Front Stack & Coke Controls
  document.getElementById('cmd-stack-activate').addEventListener('click', () => {
    state.order.delivered = true;
    state.order.deliveredDate = todayISO();
    saveState();
    renderCommandCenter();
    renderFuelTab();
    showToast('Stack activated! Tick Creatine + D3 daily.');
  });

  document.querySelectorAll('[data-cmd-supp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.cmdSupp;
      const day = getFuelDay(todayISO());
      day.supps[key] = !day.supps[key];
      saveState();
      renderCommandCenter();
      if (fuelDate === todayISO()) renderFuelTab();
      if (day.supps.creatine && day.supps.d3k2) showToast('Daily supplement stack complete!');
    });
  });

  document.querySelectorAll('[data-cmd-fruit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.cmdFruit || 'Fruit';
      const day = getFuelDay(todayISO());
      day.fruitItems.push({ id: `fr-${Date.now()}-${Math.random()}`, name });
      saveState();
      renderCommandCenter();
      if (fuelDate === todayISO()) renderFuelTab();
      renderHistoryExplorer();
      const goal = state.settings.fruitGoal || 3;
      showToast(day.fruitItems.length >= goal ? `Fruit goal hit (${day.fruitItems.length}/${goal})!` : `Added ${name} (${day.fruitItems.length}/${goal})`);
    });
  });

  document.getElementById('cmd-fruit-minus').addEventListener('click', () => {
    const day = getFuelDay(todayISO());
    if (day.fruitItems.length === 0) return;
    const removed = day.fruitItems.pop();
    saveState();
    renderCommandCenter();
    if (fuelDate === todayISO()) renderFuelTab();
    renderHistoryExplorer();
    showToast(`Removed ${removed.name}`);
  });

  document.getElementById('cmd-coke-plus').addEventListener('click', () => {
    const day = getFuelDay(todayISO());
    day.cokeCount = (day.cokeCount || 0) + 1;
    saveState();
    renderCommandCenter();
    if (fuelDate === todayISO()) renderFuelTab();
    if (day.cokeCount > 1) showToast('Tip: swap extra cans to cold sparkling water');
  });

  document.getElementById('cmd-coke-minus').addEventListener('click', () => {
    const day = getFuelDay(todayISO());
    day.cokeCount = Math.max(0, (day.cokeCount || 0) - 1);
    saveState();
    renderCommandCenter();
    if (fuelDate === todayISO()) renderFuelTab();
  });

  // Front Bodyweight Quick Controls
  document.getElementById('snap-weight-minus').addEventListener('click', () => {
    const inp = document.getElementById('snap-weight-input');
    inp.value = Math.max(40, +(Number(inp.value || 68.5) - 0.1).toFixed(1)).toFixed(1);
  });

  document.getElementById('snap-weight-plus').addEventListener('click', () => {
    const inp = document.getElementById('snap-weight-input');
    inp.value = Math.min(150, +(Number(inp.value || 68.5) + 0.1).toFixed(1)).toFixed(1);
  });

  document.getElementById('snap-weight-save').addEventListener('click', () => {
    const val = +(Number(document.getElementById('snap-weight-input').value) || 0).toFixed(1);
    if (!val || val < 40 || val > 150) return;
    const today = todayISO();
    const existing = state.checkins.find((c) => c.date === today);
    if (existing) {
      existing.weight = val;
    } else {
      state.checkins.push({
        id: `ci-${Date.now()}`,
        date: today,
        weight: val,
        waist: null,
        pullups: null,
        pushups: null,
        dbWeight: state.settings.dbWeight
      });
    }
    saveState();
    renderCommandCenter();
    renderProgressTab();
    showToast(`Logged bodyweight: ${val.toFixed(1)} kg`);
  });

  // ==================== TAB 1: TRAIN (CORE + A/B/C CHOICE CARDS) ====================
  function ensureDayProgress(dayId) {
    if (!state.workoutProgress[dayId]) {
      state.workoutProgress[dayId] = { sets: {}, reps: {}, choices: {}, notes: '' };
    }
    if (!state.workoutProgress[dayId].choices) {
      state.workoutProgress[dayId].choices = {};
    }
    return state.workoutProgress[dayId];
  }

  function resolveExerciseSpec(ex, progress) {
    if (ex.kind === 'choice') {
      const chosenKey = progress.choices[ex.id] || ex.defaultChoice || 'A';
      const opt = ex.options.find((o) => o.key === chosenKey) || ex.options[0];
      return { ...opt, chosenKey };
    }
    return ex;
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

    const coachBtn = document.getElementById('open-coach-from-day');
    if (active.coachLink) {
      coachBtn.classList.remove('hidden');
      coachBtn.textContent = active.id === 'fri' ? 'Open Cindy Counter' : 'Open Video Coach';
      coachBtn.onclick = () => {
        switchTab('coach');
        if (active.id === 'fri') {
          const drawer = document.querySelector('.cindy-drawer');
          if (drawer) drawer.open = true;
        }
      };
    } else {
      coachBtn.classList.add('hidden');
    }

    const listEl = document.getElementById('workout-list');
    listEl.innerHTML = '';

    active.exercises.forEach((ex) => {
      const spec = resolveExerciseSpec(ex, progress);
      const isChoice = ex.kind === 'choice';

      let doneCount = 0;
      for (let i = 0; i < spec.sets; i++) {
        if (progress.sets[`${ex.id}-${i}`]) doneCount++;
      }
      const allDone = doneCount === spec.sets;

      const card = document.createElement('div');
      card.className = `exercise-card ${allDone ? 'all-done' : ''}`;

      const setsHtml = Array.from({ length: spec.sets }, (_, idx) => {
        const key = `${ex.id}-${idx}`;
        const isDone = !!progress.sets[key];
        const label = active.type === 'BOXING' ? `Rd ${idx + 1}` : `Set ${idx + 1}`;
        return `<button type="button" class="set-pill ${isDone ? 'done' : ''}" data-set-key="${key}">${isDone ? '&#10003; ' : ''}${label}</button>`;
      }).join('');

      const choiceHtml = isChoice
        ? `<div class="choice-bar">
            ${ex.options
              .map(
                (o) => `
                <button type="button" class="choice-pill ${o.key === spec.chosenKey ? 'active' : ''}" data-choice-key="${o.key}">
                  <span class="choice-letter">OPTION ${o.key}</span>
                  <span class="choice-title">${o.name}</span>
                  <span class="choice-sub">${o.short}</span>
                </button>`
              )
              .join('')}
          </div>`
        : '';

      const savedReps = progress.reps[ex.id] || '';
      const showRepsInput = active.type === 'STRENGTH' || active.id === 'fri';

      card.innerHTML = `
        <div class="exercise-top">
          <div>
            <div class="exercise-title-row">
              <span class="slot-badge ${isChoice ? 'slot-choice' : 'slot-core'}">${isChoice ? 'CHOOSE ' + ex.options.map((o) => o.key).join('/') : 'CORE'}</span>
              <span class="exercise-name">${isChoice ? `${ex.slotName}: ${spec.name}` : spec.name}</span>
            </div>
            <div class="spec-strip">
              <span class="spec-chip"><strong>${spec.sets}</strong> ${active.type === 'BOXING' ? 'rds' : 'sets'}</span>
              <span class="spec-chip"><strong>${spec.reps}</strong></span>
              <span class="spec-chip">${spec.load}</span>
              <span class="spec-chip">Rest: ${spec.rest}</span>
            </div>
          </div>
          <button type="button" class="chip-btn chip-ghost tip-toggle-btn">Note</button>
        </div>
        ${choiceHtml}
        ${spec.breathe ? `<div class="breathe-box"><span class="breathe-tag">BREATHE</span><span>${spec.breathe}</span></div>` : ''}
        <div class="sets-row">
          ${setsHtml}
          ${showRepsInput ? `<input type="text" class="rep-input" data-rep-id="${ex.id}" value="${escapeHtml(savedReps)}" placeholder="Reps" title="Log reps (e.g. 10,10,9)" />` : ''}
        </div>
        <div class="exercise-tip hidden">${spec.note}</div>
      `;

      // Choice selection
      card.querySelectorAll('.choice-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          progress.choices[ex.id] = btn.dataset.choiceKey;
          saveState();
          renderTrainTab();
        });
      });

      // Set completion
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
      tipBtn.addEventListener('click', () => tipBox.classList.toggle('hidden'));

      listEl.appendChild(card);
    });

    document.getElementById('day-notes').value = progress.notes || '';
  }

  document.getElementById('day-notes').addEventListener('input', (e) => {
    ensureDayProgress(state.activeDay).notes = e.target.value;
    saveState();
  });

  document.getElementById('log-workout-btn').addEventListener('click', () => {
    const plan = getWeeklyPlan(state.settings.dbWeight);
    const active = plan.find((d) => d.id === state.activeDay) || plan[0];
    const progress = ensureDayProgress(active.id);
    const doneSets = Object.values(progress.sets).filter(Boolean).length;
    const totalSets = active.exercises.reduce((sum, ex) => sum + resolveExerciseSpec(ex, progress).sets, 0);

    const exerciseDetails = active.exercises.map((ex) => {
      const spec = resolveExerciseSpec(ex, progress);
      let exDone = 0;
      for (let i = 0; i < spec.sets; i++) {
        if (progress.sets[`${ex.id}-${i}`]) exDone++;
      }
      return {
        name: spec.name,
        setsDone: exDone,
        setsTotal: spec.sets,
        load: spec.load,
        reps: progress.reps[ex.id] || spec.reps
      };
    });

    state.workoutHistory.unshift({
      id: `wk-${Date.now()}`,
      date: todayISO(),
      dayTitle: active.title,
      type: active.type,
      summary: `${doneSets}/${totalSets} sets checked${progress.notes ? ' • ' + progress.notes.slice(0, 60) : ''}`,
      exercises: exerciseDetails,
      notes: progress.notes || ''
    });

    progress.sets = {};
    saveState();
    renderTrainTab();
    renderCommandCenter();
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

  // ==================== TAB 2: HANDS-FREE BOXING VIDEO COACH ====================
  function formatMMSS(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function extractYouTubeId(url) {
    const clean = String(url || '').trim();
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
      /^([A-Za-z0-9_-]{11})$/
    ];
    for (const re of patterns) {
      const m = clean.match(re);
      if (m) return m[1];
    }
    return null;
  }

  let ytApiLoaded = false;
  let ytApiReadyCallbacks = [];
  let ytPlayer = null;
  let localObjectUrl = null;

  function ensureYouTubeAPI(cb) {
    if (window.YT && window.YT.Player) {
      cb();
      return;
    }
    ytApiReadyCallbacks.push(cb);
    if (!ytApiLoaded) {
      ytApiLoaded = true;
      window.onYouTubeIframeAPIReady = () => {
        ytApiReadyCallbacks.forEach((fn) => fn());
        ytApiReadyCallbacks = [];
      };
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
  }

  const coach = {
    sourceType: 'none', // 'none' | 'local' | 'youtube'
    rounds: 6,
    workSec: 180,
    restSec: 60,
    currentRound: 1,
    phase: 'idle', // 'idle' | 'leadin' | 'work' | 'rest'
    remaining: 180,
    totalPhase: 180,
    running: false,
    interval: null
  };

  function playActiveVideo() {
    if (coach.sourceType === 'local') {
      const vid = document.getElementById('coach-local-video');
      vid.muted = false;
      vid.play().catch(() => {});
    } else if (coach.sourceType === 'youtube' && ytPlayer && typeof ytPlayer.playVideo === 'function') {
      try {
        ytPlayer.unMute();
        ytPlayer.playVideo();
      } catch {
        // ignore if player still initializing
      }
    }
  }

  function pauseActiveVideo() {
    if (coach.sourceType === 'local') {
      const vid = document.getElementById('coach-local-video');
      vid.pause();
    } else if (coach.sourceType === 'youtube' && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
      try {
        ytPlayer.pauseVideo();
      } catch {
        // ignore
      }
    }
  }

  function primeVideoForMobileAutoplay() {
    // Unlock iOS Safari programmatic play/pause inside the user's initial Start tap
    if (coach.sourceType === 'local') {
      const vid = document.getElementById('coach-local-video');
      vid.muted = true;
      vid.play().then(() => {
        vid.pause();
        vid.muted = false;
      }).catch(() => {});
    } else if (coach.sourceType === 'youtube' && ytPlayer && typeof ytPlayer.playVideo === 'function') {
      try {
        ytPlayer.mute();
        ytPlayer.playVideo();
        setTimeout(() => {
          if (coach.phase === 'leadin') {
            ytPlayer.pauseVideo();
            ytPlayer.unMute();
          }
        }, 250);
      } catch {
        // ignore
      }
    }
  }

  function syncCoachSettingsFromInputs() {
    coach.rounds = Math.max(1, Math.min(20, Number(document.getElementById('coach-rounds').value) || 6));
    coach.workSec = Math.max(30, Math.min(600, Math.round((Number(document.getElementById('coach-work-min').value) || 3) * 60)));
    coach.restSec = Math.max(10, Math.min(180, Number(document.getElementById('coach-rest-sec').value) || 60));
    if (coach.phase === 'idle') {
      coach.remaining = coach.workSec;
      coach.totalPhase = coach.workSec;
      coach.currentRound = 1;
    }
    renderCoachUI();
  }

  function renderCoachUI() {
    const hud = document.getElementById('coach-hud');
    const pill = document.getElementById('coach-phase-pill');
    const roundLbl = document.getElementById('coach-round-label');
    const digits = document.getElementById('coach-digits');
    const bar = document.getElementById('coach-progress-bar');
    const overlay = document.getElementById('video-rest-overlay');
    const ovTag = document.getElementById('rest-ov-tag');
    const ovDigits = document.getElementById('rest-ov-digits');
    const ovSub = document.getElementById('rest-ov-sub');

    hud.classList.remove('state-work', 'state-rest', 'state-leadin', 'state-warn');

    if (coach.phase === 'leadin') {
      hud.classList.add('state-leadin');
      pill.textContent = 'GLOVES ON';
      roundLbl.textContent = `Step back to the bag — Round 1 starts in ${coach.remaining}s`;
      overlay.classList.remove('hidden');
      ovTag.textContent = 'GLOVES ON — GET IN STANCE';
      ovDigits.textContent = `00:${String(coach.remaining).padStart(2, '0')}`;
      ovSub.textContent = 'Bell & video start automatically at 0';
    } else if (coach.phase === 'work') {
      hud.classList.add(coach.remaining <= 10 ? 'state-warn' : 'state-work');
      pill.textContent = coach.running ? `ROUND ${coach.currentRound} — FIGHT` : `PAUSED (RD ${coach.currentRound})`;
      roundLbl.textContent = `Round ${coach.currentRound} of ${coach.rounds} • Video playing hands-free`;
      overlay.classList.add('hidden');
    } else if (coach.phase === 'rest') {
      hud.classList.add('state-rest');
      pill.textContent = `REST — PAUSED`;
      roundLbl.textContent = `Next: Round ${coach.currentRound + 1} of ${coach.rounds}`;
      overlay.classList.remove('hidden');
      ovTag.textContent = 'REST — VIDEO PAUSED';
      ovDigits.textContent = formatMMSS(coach.remaining);
      ovSub.textContent = `Breathe & sip water — Round ${coach.currentRound + 1} resumes automatically`;
    } else {
      pill.textContent = 'READY';
      roundLbl.textContent = `Round 1 of ${coach.rounds} • ${formatMMSS(coach.workSec)} Work / ${formatMMSS(coach.restSec)} Rest`;
      overlay.classList.add('hidden');
    }

    digits.textContent = formatMMSS(coach.remaining);
    const pct = coach.totalPhase > 0
      ? Math.min(100, ((coach.totalPhase - coach.remaining) / coach.totalPhase) * 100)
      : 0;
    bar.style.width = `${pct}%`;

    const startBtn = document.getElementById('coach-start-btn');
    if (coach.running) startBtn.textContent = 'Pause Session';
    else if (coach.phase === 'idle') startBtn.textContent = 'Start Hands-Free Session';
    else startBtn.textContent = 'Resume Session';
  }

  function advanceCoachPhase() {
    if (coach.phase === 'leadin') {
      coach.phase = 'work';
      coach.currentRound = 1;
      coach.remaining = coach.workSec;
      coach.totalPhase = coach.workSec;
      playBoxingBell(1);
      playActiveVideo();
    } else if (coach.phase === 'work') {
      pauseActiveVideo();
      if (coach.currentRound >= coach.rounds) {
        clearInterval(coach.interval);
        coach.running = false;
        coach.phase = 'idle';
        coach.currentRound = 1;
        coach.remaining = coach.workSec;
        coach.totalPhase = coach.workSec;
        playBoxingBell(3);
        showToast(`Boxing session complete (${coach.rounds} rounds)!`);
      } else {
        coach.phase = 'rest';
        coach.remaining = coach.restSec;
        coach.totalPhase = coach.restSec;
        playBoxingBell(2);
      }
    } else if (coach.phase === 'rest') {
      coach.currentRound++;
      coach.phase = 'work';
      coach.remaining = coach.workSec;
      coach.totalPhase = coach.workSec;
      playBoxingBell(1);
      playActiveVideo();
    }
    renderCoachUI();
  }

  function startCoachTicker() {
    clearInterval(coach.interval);
    coach.interval = setInterval(() => {
      coach.remaining--;
      if (coach.phase === 'leadin' && coach.remaining > 0 && coach.remaining <= 3) {
        playSoftChime(520);
      }
      if (coach.phase === 'work' && coach.remaining === 10) {
        playClapper();
      }
      if (coach.remaining <= 0) {
        advanceCoachPhase();
      } else {
        renderCoachUI();
      }
    }, 1000);
  }

  document.getElementById('coach-start-btn').addEventListener('click', () => {
    ensureAudio();
    if (coach.running) {
      clearInterval(coach.interval);
      coach.running = false;
      pauseActiveVideo();
      renderCoachUI();
      return;
    }

    syncCoachSettingsFromInputs();
    coach.running = true;

    if (coach.phase === 'idle') {
      const useLeadIn = document.getElementById('coach-leadin-toggle').checked;
      if (useLeadIn) {
        coach.phase = 'leadin';
        coach.remaining = 10;
        coach.totalPhase = 10;
        primeVideoForMobileAutoplay();
      } else {
        coach.phase = 'work';
        coach.currentRound = 1;
        coach.remaining = coach.workSec;
        coach.totalPhase = coach.workSec;
        playBoxingBell(1);
        playActiveVideo();
      }
    } else if (coach.phase === 'work') {
      playActiveVideo();
    }

    renderCoachUI();
    startCoachTicker();
  });

  document.getElementById('coach-skip-btn').addEventListener('click', () => {
    if (coach.phase === 'idle') return;
    advanceCoachPhase();
  });

  document.getElementById('coach-reset-btn').addEventListener('click', () => {
    clearInterval(coach.interval);
    coach.running = false;
    coach.phase = 'idle';
    coach.currentRound = 1;
    pauseActiveVideo();
    syncCoachSettingsFromInputs();
  });

  // Load Local Video File
  document.getElementById('coach-file-input').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localObjectUrl) URL.revokeObjectURL(localObjectUrl);
    localObjectUrl = URL.createObjectURL(file);

    pauseActiveVideo();
    coach.sourceType = 'local';
    document.getElementById('video-placeholder').classList.add('hidden');
    document.getElementById('coach-yt-wrap').classList.add('hidden');
    const vid = document.getElementById('coach-local-video');
    vid.classList.remove('hidden');
    vid.src = localObjectUrl;
    vid.load();
    document.getElementById('coach-file-name').textContent = `Loaded: ${file.name}`;
    showToast('Local boxing video ready!');
  });

  // Load YouTube Video
  function loadYouTubeVideo(ytId, title = 'YouTube Boxing Drill') {
    pauseActiveVideo();
    coach.sourceType = 'youtube';
    document.getElementById('video-placeholder').classList.add('hidden');
    document.getElementById('coach-local-video').classList.add('hidden');
    document.getElementById('coach-yt-wrap').classList.remove('hidden');

    ensureYouTubeAPI(() => {
      if (ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
        ytPlayer.cueVideoById(ytId);
      } else {
        ytPlayer = new window.YT.Player('coach-yt-player', {
          videoId: ytId,
          playerVars: { playsinline: 1, rel: 0, modestbranding: 1, controls: 1 }
        });
      }
      showToast(`Loaded: ${title}`);
    });
  }

  function renderSavedVideos() {
    const list = document.getElementById('saved-videos-list');
    if (!state.savedVideos || state.savedVideos.length === 0) {
      list.innerHTML = '<p class="muted small">Paste any YouTube boxing callout drill above to save it here (syncs across PC &amp; iPhone).</p>';
      return;
    }
    list.innerHTML = '';
    state.savedVideos.forEach((v) => {
      const row = document.createElement('div');
      row.className = 'saved-video-item';
      row.innerHTML = `
        <button type="button" class="saved-video-load">&#9654; ${escapeHtml(v.title)}</button>
        <button type="button" class="del-btn" aria-label="Delete drill">&times;</button>
      `;
      row.querySelector('.saved-video-load').addEventListener('click', () => loadYouTubeVideo(v.ytId, v.title));
      row.querySelector('.del-btn').addEventListener('click', () => {
        state.savedVideos = state.savedVideos.filter((x) => x.id !== v.id);
        saveState();
        renderSavedVideos();
      });
      list.appendChild(row);
    });
  }

  document.getElementById('coach-yt-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const urlEl = document.getElementById('coach-yt-url');
    const titleEl = document.getElementById('coach-yt-title');
    const ytId = extractYouTubeId(urlEl.value);
    if (!ytId) {
      showToast('Paste a valid YouTube link (youtube.com or youtu.be)');
      return;
    }
    const title = titleEl.value.trim() || `Boxing Drill (${ytId.slice(0, 5)})`;
    if (!state.savedVideos.some((v) => v.ytId === ytId)) {
      state.savedVideos.unshift({ id: `vid-${Date.now()}`, title, ytId, url: urlEl.value.trim() });
      saveState();
      renderSavedVideos();
    }
    loadYouTubeVideo(ytId, title);
    urlEl.value = '';
    titleEl.value = '';
  });

  // Coach Presets
  document.querySelectorAll('[data-coach-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-coach-preset]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const p = btn.dataset.coachPreset;
      if (p === 'pro') {
        document.getElementById('coach-rounds').value = '6';
        document.getElementById('coach-work-min').value = '3';
        document.getElementById('coach-rest-sec').value = '60';
      } else if (p === 'double') {
        document.getElementById('coach-rounds').value = '4';
        document.getElementById('coach-work-min').value = '3';
        document.getElementById('coach-rest-sec').value = '60';
      } else if (p === 'short') {
        document.getElementById('coach-rounds').value = '6';
        document.getElementById('coach-work-min').value = '2';
        document.getElementById('coach-rest-sec').value = '45';
      } else if (p === 'full') {
        document.getElementById('coach-rounds').value = '11';
        document.getElementById('coach-work-min').value = '3';
        document.getElementById('coach-rest-sec').value = '60';
      }
      if (!coach.running) {
        coach.phase = 'idle';
        syncCoachSettingsFromInputs();
      }
    });
  });

  ['coach-rounds', 'coach-work-min', 'coach-rest-sec'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      if (!coach.running) {
        coach.phase = 'idle';
        syncCoachSettingsFromInputs();
      }
    });
  });

  // ==================== COLLAPSIBLE CINDY COUNTER ====================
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
    document.getElementById('cindy-clock-face').classList.toggle('state-work', cindyState.running);

    const totalSec = cindyState.minutes * 60;
    const elapsed = totalSec - cindyState.remaining;
    const paceEl = document.getElementById('cindy-pace');
    if (cindyState.rounds > 0 && elapsed > 15) {
      const secPerRd = Math.round(elapsed / cindyState.rounds);
      const projected = Math.round((cindyState.rounds / elapsed) * totalSec);
      paceEl.textContent = `Avg ${formatMMSS(secPerRd)} / rd • Projected: ~${projected} rds`;
    } else {
      paceEl.textContent = cindyState.scaled
        ? '3 Pull-ups • 6 Push-ups • 9 Squats'
        : '5 Pull-ups • 10 Push-ups • 15 Squats';
    }
    document.getElementById('cindy-scale-btn').textContent = cindyState.scaled ? 'Scale: 3 / 6 / 9' : 'Scale: 5 / 10 / 15';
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
    renderCommandCenter();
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
    document.getElementById('fuel-protein-remaining').textContent = left === 0 ? 'Goal hit! Nice work.' : `${left} g left`;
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
          showToast('Order still in transit — mark delivered once it arrives!');
        }
        day.items.unshift({
          id: `f-${Date.now()}-${Math.random()}`,
          name: item.name,
          grams: item.grams,
          usesWhey: !!item.usesWhey
        });
        saveState();
        renderFuelTab();
        renderCommandCenter();
        if (!item.usesWhey || state.order.delivered) showToast(`+${item.grams}g protein added`);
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
          renderCommandCenter();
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
        renderCommandCenter();
      });
      glassesEl.appendChild(btn);
    }

    document.querySelectorAll('[data-water-habit]').forEach((cb) => {
      cb.checked = !!(day.waterHabits && day.waterHabits[cb.dataset.waterHabit]);
    });

    // Protein Works Stack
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
      const stash = computeStashRemaining();
      document.getElementById('stash-whey').textContent = String(stash.whey);
      document.getElementById('stash-creatine').textContent = String(stash.creatine);
      document.getElementById('stash-d3').textContent = String(stash.d3);
      const startDate = state.order.deliveredDate || '';
      document.getElementById('stack-delivered-date').textContent = startDate
        ? `Delivered ${startDate} • +0.5–1 kg early scale bump is normal muscle water`
        : 'Active stack • +0.5–1 kg early scale bump is normal muscle water';
    }

    // Fruit tracker
    const fGoal = state.settings.fruitGoal || 3;
    const fItems = day.fruitItems || [];
    const fCount = fItems.length;
    const fLeft = Math.max(0, fGoal - fCount);
    const fPct = Math.min(100, Math.round((fCount / fGoal) * 100));

    document.getElementById('fruit-goal-input').value = fGoal;
    document.getElementById('fuel-fruit-total').textContent = `${fCount} / ${fGoal}`;
    document.getElementById('fuel-fruit-remaining').textContent =
      fLeft === 0 ? 'Fruit goal hit!' : `${fLeft} serving${fLeft === 1 ? '' : 's'} left`;
    document.getElementById('fuel-fruit-bar').style.width = `${fPct}%`;

    const fruitLogEl = document.getElementById('fuel-fruit-log');
    if (fCount === 0) {
      fruitLogEl.innerHTML = '<span class="muted small">Tap a fruit above (e.g. banana pre-boxing or berries w/ yogurt).</span>';
    } else {
      fruitLogEl.innerHTML = '';
      fItems.forEach((fr) => {
        const tag = document.createElement('span');
        tag.className = 'fruit-tag';
        tag.innerHTML = `${escapeHtml(fr.name)} <button type="button" class="del-btn" aria-label="Remove">&times;</button>`;
        tag.querySelector('.del-btn').addEventListener('click', () => {
          day.fruitItems = day.fruitItems.filter((x) => x.id !== fr.id);
          saveState();
          renderFuelTab();
          renderCommandCenter();
        });
        fruitLogEl.appendChild(tag);
      });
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
    state.settings.proteinGoal = Math.max(80, Math.min(250, Number(e.target.value) || 145));
    saveState();
    renderFuelTab();
    renderCommandCenter();
  });

  document.getElementById('custom-protein-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('custom-food-name');
    const gramsEl = document.getElementById('custom-food-grams');
    const name = nameEl.value.trim();
    const grams = Number(gramsEl.value);
    if (!name || !grams) return;
    getFuelDay(fuelDate).items.unshift({ id: `f-${Date.now()}`, name, grams });
    nameEl.value = '';
    gramsEl.value = '';
    saveState();
    renderFuelTab();
    renderCommandCenter();
    showToast(`Added ${name} (+${grams}g)`);
  });

  document.getElementById('water-slider').addEventListener('input', (e) => {
    getFuelDay(fuelDate).waterMl = Number(e.target.value) || 0;
    saveState();
    renderFuelTab();
    renderCommandCenter();
  });

  document.getElementById('water-goal-input').addEventListener('change', (e) => {
    state.settings.waterGoalL = Math.max(1.5, Math.min(6, Number(e.target.value) || 2.5));
    saveState();
    renderFuelTab();
    renderCommandCenter();
  });

  document.querySelectorAll('[data-water-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const add = Number(btn.dataset.waterAdd);
      const day = getFuelDay(fuelDate);
      day.waterMl = (day.waterMl || 0) + add;
      saveState();
      renderFuelTab();
      renderCommandCenter();
      const goalMl = Math.round((state.settings.waterGoalL || 2.5) * 1000);
      showToast(day.waterMl >= goalMl && day.waterMl - add < goalMl ? 'Daily hydration goal hit!' : `+${add}ml water logged`);
    });
  });

  document.getElementById('water-minus-btn').addEventListener('click', () => {
    const day = getFuelDay(fuelDate);
    day.waterMl = Math.max(0, (day.waterMl || 0) - 250);
    saveState();
    renderFuelTab();
    renderCommandCenter();
  });

  document.getElementById('water-reset-btn').addEventListener('click', () => {
    const day = getFuelDay(fuelDate);
    day.waterMl = 0;
    day.waterHabits = { morning: false, training: false, craving: false };
    saveState();
    renderFuelTab();
    renderCommandCenter();
  });

  document.querySelectorAll('[data-water-habit]').forEach((cb) => {
    cb.addEventListener('change', () => {
      getFuelDay(fuelDate).waterHabits[cb.dataset.waterHabit] = cb.checked;
      saveState();
    });
  });

  document.getElementById('stack-delivered-btn').addEventListener('click', () => {
    state.order.delivered = true;
    state.order.deliveredDate = todayISO();
    saveState();
    renderFuelTab();
    renderCommandCenter();
    showToast('Protein Works stack activated! Take 5g creatine + 1 D3/K2 daily.');
  });

  document.getElementById('stack-toggle-pending-btn').addEventListener('click', () => {
    state.order.delivered = false;
    saveState();
    renderFuelTab();
    renderCommandCenter();
    showToast('Switched back to In Transit');
  });

  document.querySelectorAll('[data-supp]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const day = getFuelDay(fuelDate);
      day.supps[cb.dataset.supp] = cb.checked;
      saveState();
      renderFuelTab();
      renderCommandCenter();
      if (day.supps.creatine && day.supps.d3k2) showToast('Daily supplement stack complete!');
    });
  });

  document.getElementById('fruit-goal-input').addEventListener('change', (e) => {
    state.settings.fruitGoal = Math.max(1, Math.min(8, Number(e.target.value) || 3));
    saveState();
    renderFuelTab();
    renderCommandCenter();
  });

  document.querySelectorAll('[data-fruit-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.fruitAdd;
      const day = getFuelDay(fuelDate);
      day.fruitItems.push({ id: `fr-${Date.now()}-${Math.random()}`, name });
      saveState();
      renderFuelTab();
      renderCommandCenter();
      const goal = state.settings.fruitGoal || 3;
      showToast(day.fruitItems.length >= goal ? `Fruit goal hit (${day.fruitItems.length}/${goal})!` : `Added ${name}`);
    });
  });

  document.getElementById('fruit-reset-btn').addEventListener('click', () => {
    getFuelDay(fuelDate).fruitItems = [];
    saveState();
    renderFuelTab();
    renderCommandCenter();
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
    getFuelDay(fuelDate).sweetTimed = e.target.checked;
    saveState();
  });

  document.getElementById('coke-plus').addEventListener('click', () => {
    const day = getFuelDay(fuelDate);
    day.cokeCount = (day.cokeCount || 0) + 1;
    saveState();
    renderFuelTab();
    renderCommandCenter();
    if (day.cokeCount > 1) showToast('Tip: swap extra cans to cold sparkling water');
  });

  document.getElementById('coke-minus').addEventListener('click', () => {
    const day = getFuelDay(fuelDate);
    day.cokeCount = Math.max(0, (day.cokeCount || 0) - 1);
    saveState();
    renderFuelTab();
    renderCommandCenter();
  });

  document.querySelectorAll('[data-enamel]').forEach((cb) => {
    cb.addEventListener('change', () => {
      getFuelDay(fuelDate).enamel[cb.dataset.enamel] = cb.checked;
      saveState();
    });
  });

  // ==================== TAB 4: PROGRESS & BACKUP ====================
  function renderTrendSVG() {
    const box = document.getElementById('trend-chart-box');
    const entries = [...state.checkins].sort((a, b) => a.date.localeCompare(b.date));
    if (entries.length < 2) {
      box.innerHTML = '<p class="muted small" style="text-align:center;padding:24px;">Log at least 2 check-ins (or log your weight from the top card) to see your trend line.</p>';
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

    const yTopBand = yFor(72);
    const yBotBand = yFor(68);
    const pts = entries.map((e, i) => `${xFor(i).toFixed(1)},${yFor(e.weight).toFixed(1)}`).join(' ');

    const circles = entries
      .map((e, i) => {
        const cx = xFor(i).toFixed(1);
        const cy = yFor(e.weight).toFixed(1);
        return `
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#e8c55a" stroke="#000000" stroke-width="2" />
          <text x="${cx}" y="${Number(cy) - 9}" fill="#f7f7fb" font-size="10" text-anchor="middle">${e.weight}</text>
          <text x="${cx}" y="${H - 8}" fill="#9b96b0" font-size="9" text-anchor="middle">${e.date.slice(5)}</text>
        `;
      })
      .join('');

    box.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="185" role="img" aria-label="Weight trend chart">
        <rect x="${padL}" y="${yTopBand.toFixed(1)}" width="${W - padL - padR}" height="${Math.max(4, yBotBand - yTopBand).toFixed(1)}" fill="rgba(147,51,234,0.16)" rx="4" />
        <text x="${W - padR - 4}" y="${(yTopBand + 12).toFixed(1)}" fill="#e8c55a" font-size="9" text-anchor="end">Lean zone (68–72 kg)</text>
        <polyline fill="none" stroke="#a855f7" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
        ${circles}
      </svg>
    `;
  }

  function renderProgressTab() {
    document.getElementById('ci-date').value = todayISO();
    document.getElementById('ci-db-weight').value = state.settings.dbWeight;
    const latest = state.checkins[state.checkins.length - 1];
    if (latest) document.getElementById('ci-weight').value = latest.weight;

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
        renderCommandCenter();
      });
      ciHist.appendChild(div);
    });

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

    document.getElementById('matrix-weight-pill').textContent = `Locked at ${state.settings.dbWeight} kg / hand`;
    document.getElementById('db-matrix-body').innerHTML = getMatrixRows(state.settings.dbWeight)
      .map(
        (r) => `
          <tr>
            <td><strong>${r.ex}</strong></td>
            <td><span class="exercise-load">${r.mode}</span></td>
            <td>${r.target}</td>
            <td class="muted">${r.rule}</td>
          </tr>`
      )
      .join('');

    renderTrendSVG();
    renderHistoryExplorer();
  }

  // ==================== DUOLINGO STREAK & PAST DAYS EXPLORER ====================
  function getDaySummary(dateStr) {
    const fuel = state.fuelByDate[dateStr] || null;
    const workouts = state.workoutHistory.filter((w) => w.date === dateStr);
    const proteinGoal = state.settings.proteinGoal || 145;
    const waterGoalMl = Math.round((state.settings.waterGoalL || 2.5) * 1000);
    const fruitGoal = state.settings.fruitGoal || 3;

    const protein = fuel ? (fuel.items || []).reduce((s, x) => s + Number(x.grams || 0), 0) : 0;
    const waterMl = fuel ? Number(fuel.waterMl || 0) : 0;
    const fruits = fuel && Array.isArray(fuel.fruitItems) ? fuel.fruitItems : [];
    const cokeCount = fuel ? Number(fuel.cokeCount || 0) : 0;
    const supps = fuel && fuel.supps ? fuel.supps : { creatine: false, d3k2: false };
    const skin = fuel && fuel.skincare ? fuel.skincare : defaultSkincareDay();
    const skinAmDone = SKINCARE_STEPS.am.filter((s) => skin.am && skin.am[s.key]).length;
    const skinPmDone = SKINCARE_STEPS.pm.filter((s) => skin.pm && skin.pm[s.key]).length;

    const winProtein = protein >= Math.round(proteinGoal * 0.8);
    const winWater = waterMl >= Math.round(waterGoalMl * 0.8);
    const winFruit = fruits.length >= fruitGoal;
    const winWorkout = workouts.length > 0;
    const wins = (winProtein ? 1 : 0) + (winWater ? 1 : 0) + (winFruit ? 1 : 0) + (winWorkout ? 1 : 0);
    const hasAnyData = protein > 0 || waterMl > 0 || fruits.length > 0 || workouts.length > 0 || cokeCount > 0 || supps.creatine || supps.d3k2 || skinAmDone > 0 || skinPmDone > 0;

    return {
      date: dateStr,
      protein,
      proteinGoal,
      proteinItems: fuel ? fuel.items || [] : [],
      waterMl,
      waterGoalMl,
      fruits,
      fruitGoal,
      cokeCount,
      supps,
      skinAmDone,
      skinPmDone,
      workouts,
      wins,
      lit: wins >= 2,
      hasAnyData
    };
  }

  function getAllLoggedDates() {
    const set = new Set([todayISO()]);
    Object.keys(state.fuelByDate || {}).forEach((d) => set.add(d));
    (state.workoutHistory || []).forEach((w) => {
      if (w.date) set.add(w.date);
    });
    return [...set].sort((a, b) => b.localeCompare(a));
  }

  function computeStreaks() {
    const today = todayISO();
    const todaySum = getDaySummary(today);

    // Current streak: if today is lit, count back from today; else count back from yesterday
    let current = 0;
    let cursor = todaySum.lit ? today : shiftDate(today, -1);
    for (let i = 0; i < 365; i++) {
      if (getDaySummary(cursor).lit) {
        current++;
        cursor = shiftDate(cursor, -1);
      } else {
        break;
      }
    }

    // Best streak across all logged dates
    const ascDates = getAllLoggedDates().filter((d) => getDaySummary(d).lit).sort();
    let best = current;
    let run = 0;
    let prev = null;
    ascDates.forEach((d) => {
      if (prev && shiftDate(prev, 1) === d) {
        run++;
      } else {
        run = 1;
      }
      if (run > best) best = run;
      prev = d;
    });

    return { current, best, todayLit: todaySum.lit, todayWins: todaySum.wins };
  }

  function renderStreakBar() {
    const st = computeStreaks();
    const flame = document.getElementById('streak-flame');
    flame.classList.toggle('lit', st.todayLit || st.current > 0);
    document.getElementById('streak-count').textContent = `${st.current} Day Streak`;
    document.getElementById('streak-best').textContent = `Best: ${st.best}`;

    const msgEl = document.getElementById('streak-status-msg');
    if (st.todayLit) {
      msgEl.textContent = `Today's flame is lit (${st.todayWins}/4 daily wins)! Keep stacking days.`;
    } else if (st.todayWins === 1) {
      msgEl.textContent = '1/4 wins today — hit 1 more target (Protein 80%, Water 80%, 3 Fruit, or Workout) to light today!';
    } else {
      msgEl.textContent = 'Hit any 2 daily wins (Protein 80%, Water 80%, 3 Fruit, or Workout) to light today\'s flame.';
    }

    const dotsEl = document.getElementById('streak-week-dots');
    dotsEl.innerHTML = '';
    const today = todayISO();
    const dayLetters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    for (let offset = -6; offset <= 0; offset++) {
      const iso = shiftDate(today, offset);
      const [y, m, d] = iso.split('-').map(Number);
      const letter = dayLetters[new Date(y, m - 1, d).getDay()];
      const sum = getDaySummary(iso);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `week-dot ${sum.lit ? 'lit' : (sum.wins === 1 ? 'partial' : '')} ${offset === 0 ? 'is-today' : ''}`.trim();
      btn.title = `${iso}: ${sum.wins}/4 wins (click to inspect)`;
      btn.innerHTML = `<span>${letter}</span><span>${sum.lit ? '&#128293;' : d}</span>`;
      btn.addEventListener('click', () => {
        historySelectedDate = iso;
        switchTab('progress');
        renderHistoryExplorer();
        document.getElementById('history-explorer-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      dotsEl.appendChild(btn);
    }
  }

  function renderHistoryExplorer() {
    const today = todayISO();
    const dateInput = document.getElementById('history-date-input');
    dateInput.value = historySelectedDate;

    // 30-day heatmap
    const hmEl = document.getElementById('history-heatmap-30');
    hmEl.innerHTML = '';
    for (let offset = -29; offset <= 0; offset++) {
      const iso = shiftDate(today, offset);
      const sum = getDaySummary(iso);
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = `hm-tile hm-${sum.wins} ${iso === historySelectedDate ? 'selected' : ''}`;
      tile.title = `${iso} • ${sum.wins}/4 wins • ${sum.protein}g protein • ${(sum.waterMl / 1000).toFixed(1)}L water • ${sum.fruits.length} fruit`;
      tile.innerHTML = `<span>${iso.slice(8)}</span><small>${sum.lit ? '&#128293;' : `${sum.wins}/4`}</small>`;
      tile.addEventListener('click', () => {
        historySelectedDate = iso;
        renderHistoryExplorer();
      });
      hmEl.appendChild(tile);
    }

    // Selected Day Inspector
    const sel = getDaySummary(historySelectedDate);
    const inspEl = document.getElementById('history-day-inspector');
    const mealsHtml = sel.proteinItems.length
      ? `<ul>${sel.proteinItems.map((m) => `<li>${escapeHtml(m.name)} <strong>(${m.grams}g)</strong></li>`).join('')}</ul>`
      : '<p class="muted small">No meals logged on this day.</p>';

    const fruitsHtml = sel.fruits.length
      ? `<p class="small" style="margin:6px 0 0;color:#f5d87d;">${sel.fruits.map((f) => escapeHtml(f.name)).join(' &bull; ')}</p>`
      : '<p class="muted small">No fruits logged.</p>';

    const suppLine = `Skincare: <strong>AM ${sel.skinAmDone}/5 &bull; PM ${sel.skinPmDone}/4</strong> &bull; Creatine: <strong>${sel.supps.creatine ? 'Done' : 'No'}</strong> &bull; D3+K2: <strong>${sel.supps.d3k2 ? 'Done' : 'No'}</strong> &bull; Coke Zero: <strong>${sel.cokeCount}</strong>`;

    let workoutsHtml = '<p class="muted small">No workout completed on this day.</p>';
    if (sel.workouts.length) {
      workoutsHtml = sel.workouts
        .map((w) => {
          const exList = Array.isArray(w.exercises) && w.exercises.length
            ? `<ul>${w.exercises.map((e) => `<li>${escapeHtml(e.name)} — ${e.setsDone}/${e.setsTotal} sets ${e.reps ? `(${escapeHtml(e.reps)})` : ''}</li>`).join('')}</ul>`
            : `<p class="muted small">${escapeHtml(w.summary)}</p>`;
          return `<div style="margin-top:6px;"><strong>${escapeHtml(w.dayTitle)}</strong>${exList}</div>`;
        })
        .join('');
    }

    inspEl.innerHTML = `
      <div class="inspector-head">
        <div>
          <strong>${historySelectedDate === today ? `Today (${historySelectedDate})` : historySelectedDate}</strong>
          <div class="muted small">${suppLine}</div>
        </div>
        <span class="pill ${sel.lit ? 'pill-emerald' : 'pill-gold'}">${sel.lit ? `Streak Lit • ${sel.wins}/4 Wins` : `${sel.wins}/4 Wins`}</span>
      </div>
      <div class="inspector-grid">
        <div class="inspector-stat"><span class="stash-label">Protein</span><strong>${sel.protein} / ${sel.proteinGoal}g</strong></div>
        <div class="inspector-stat"><span class="stash-label">Water</span><strong>${(sel.waterMl / 1000).toFixed(2)} / ${(sel.waterGoalMl / 1000).toFixed(1)}L</strong></div>
        <div class="inspector-stat"><span class="stash-label">Fruit</span><strong>${sel.fruits.length} / ${sel.fruitGoal}</strong></div>
        <div class="inspector-stat"><span class="stash-label">Workouts</span><strong>${sel.workouts.length}</strong></div>
      </div>
      <div class="inspector-details">
        <div class="inspector-box">
          <strong>Meals &amp; Fruit</strong>
          ${mealsHtml}
          ${fruitsHtml}
        </div>
        <div class="inspector-box">
          <strong>Exercises Done</strong>
          ${workoutsHtml}
        </div>
      </div>
    `;

    // All Previous Days Chronological Feed
    const feedEl = document.getElementById('all-days-feed');
    const loggedDates = getAllLoggedDates().filter((d) => getDaySummary(d).hasAnyData || d === today);
    feedEl.innerHTML = '';
    loggedDates.forEach((iso) => {
      const s = getDaySummary(iso);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `day-feed-card ${iso === historySelectedDate ? 'selected' : ''}`;
      const wkLabel = s.workouts.length ? s.workouts.map((w) => w.type).join(', ') : 'Rest / None';
      btn.innerHTML = `
        <div>
          <strong>${iso === today ? `Today (${iso})` : iso}</strong>
          <span class="muted small" style="margin-left:8px;">${s.lit ? '&#128293; Lit' : `${s.wins}/4 wins`}</span>
        </div>
        <div class="day-feed-pills">
          <span class="spec-chip"><strong>${s.protein}g</strong> prot</span>
          <span class="spec-chip"><strong>${(s.waterMl / 1000).toFixed(1)}L</strong> H2O</span>
          <span class="spec-chip"><strong>${s.fruits.length}/${s.fruitGoal}</strong> fruit</span>
          <span class="spec-chip">${escapeHtml(wkLabel)}</span>
        </div>
      `;
      btn.addEventListener('click', () => {
        historySelectedDate = iso;
        renderHistoryExplorer();
      });
      feedEl.appendChild(btn);
    });
  }

  document.getElementById('open-history-btn').addEventListener('click', () => {
    switchTab('progress');
    renderHistoryExplorer();
    document.getElementById('history-explorer-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('history-date-input').addEventListener('change', (e) => {
    if (e.target.value) {
      historySelectedDate = e.target.value;
      renderHistoryExplorer();
    }
  });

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
    state.checkins.push({ id: `ci-${Date.now()}`, date, weight, waist, pullups, pushups, dbWeight });
    saveState();
    renderProgressTab();
    renderTrainTab();
    renderCommandCenter();
    showToast('Check-in saved!');
  });

  document.getElementById('clear-history-btn').addEventListener('click', () => {
    if (state.workoutHistory.length === 0) return;
    if (!confirm('Clear all completed workout history?')) return;
    state.workoutHistory = [];
    saveState();
    renderProgressTab();
    renderCommandCenter();
    showToast('Workout history cleared');
  });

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
        state = mergeImportedState(imported);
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

  // ==================== GARMIN PREVIEW SIMULATOR ====================
  const GARMIN_DEMOS = {
    peak: {
      sleep: '8h 12m',
      sleepSub: 'Score 88 • 1h 52m Deep • 2h 04m REM',
      battery: '91 / 100',
      batterySub: '+64 overnight recharge',
      hrv: '72 ms',
      hrvSub: 'Balanced (baseline 64–78)',
      rhr: '50 bpm',
      rhrSub: '-2 bpm vs 7-day avg',
      burn: '680 kcal',
      burnSub: '10,400 steps • Boxing + Z2',
      pillClass: 'pill pill-emerald',
      verdict: 'GREEN LIGHT — PUSH PRs',
      advice: [
        '<strong>Strength / Cindy:</strong> Nervous system is fully recharged — push for +1–2 reps on Pull-Ups & Split Squats or aim for a new Cindy PB.',
        '<strong>Boxing & Cardio:</strong> Ready for 5 intense heavy bag rounds or Saturday fight-pace treadmill intervals.',
        '<strong>Fuel & Water:</strong> Higher active burn (680 kcal) — bump water to <strong>3.0 L</strong> and keep sweets timed right around training.'
      ]
    },
    normal: {
      sleep: '6h 48m',
      sleepSub: 'Score 71 • 1h 10m Deep • 1h 25m REM',
      battery: '67 / 100',
      batterySub: '+44 overnight recharge',
      hrv: '61 ms',
      hrvSub: 'Slightly dipped (normal after bag work)',
      rhr: '54 bpm',
      rhrSub: '+2 bpm vs 7-day avg',
      burn: '490 kcal',
      burnSub: '7,800 steps • Campus day',
      pillClass: 'pill pill-gold',
      verdict: 'STEADY DAY — SMART OPTIONS',
      advice: [
        '<strong>Strength:</strong> Hit your undroppable <strong>CORE</strong> lifts cleanly (Pull-Ups / RDLs), then pick moderate Option A/B on accessory slots.',
        '<strong>Boxing & Cardio:</strong> Prioritize crisp Double-End Bag timing and swap treadmill intervals for an easy 20m Zone 2 incline walk.',
        '<strong>Craving Guard:</strong> Sub-7h sleep mildly raises hunger hormones — lean on Whey 360 + Lidl protein pudding tonight to stay lean.'
      ]
    },
    low: {
      sleep: '5h 14m',
      sleepSub: 'Score 49 • Low deep sleep',
      battery: '36 / 100',
      batterySub: '+19 overnight recharge',
      hrv: '48 ms',
      hrvSub: 'Strained (below baseline)',
      rhr: '59 bpm',
      rhrSub: '+7 bpm vs 7-day avg',
      burn: '310 kcal',
      burnSub: '4,900 steps • High stress',
      pillClass: 'pill pill-red',
      verdict: 'RECOVERY OVERRIDE — PROTECT JOINTS',
      advice: [
        '<strong>Train Adjustment:</strong> Skip Cindy & heavy bag power rounds today — fatigue + low HRV spikes elbow/shoulder tendonitis risk. Swap to 25m easy Zone 2 walk + mobility.',
        '<strong>Caffeine Cutoff:</strong> Cut Coke Zero after <strong>2:00 PM</strong> today so tonight’s deep sleep rebounds back above 80.',
        '<strong>Fuel Anchor:</strong> Still hit <strong>145 g protein + 2.5 L water + 5g Creatine</strong> (creatine specifically helps brain/strength performance on low-sleep days!).'
      ]
    }
  };

  function renderGarminDemo(key = 'peak') {
    const d = GARMIN_DEMOS[key] || GARMIN_DEMOS.peak;
    document.getElementById('g-sleep').textContent = d.sleep;
    document.getElementById('g-sleep-sub').textContent = d.sleepSub;
    document.getElementById('g-battery').textContent = d.battery;
    document.getElementById('g-battery-sub').textContent = d.batterySub;
    document.getElementById('g-hrv').textContent = d.hrv;
    document.getElementById('g-hrv-sub').textContent = d.hrvSub;
    document.getElementById('g-rhr').textContent = d.rhr;
    document.getElementById('g-rhr-sub').textContent = d.rhrSub;
    document.getElementById('g-burn').textContent = d.burn;
    document.getElementById('g-burn-sub').textContent = d.burnSub;

    const pill = document.getElementById('g-verdict-pill');
    pill.textContent = d.verdict;
    pill.className = d.pillClass;

    document.getElementById('g-advice-list').innerHTML = d.advice.map((line) => `<li>${line}</li>`).join('');
    document.querySelectorAll('[data-garmin-demo]').forEach((b) => {
      b.classList.toggle('active', b.dataset.garminDemo === key);
    });
  }

  document.querySelectorAll('[data-garmin-demo]').forEach((btn) => {
    btn.addEventListener('click', () => renderGarminDemo(btn.dataset.garminDemo));
  });

  // ==================== CLOUD SYNC MODAL ====================
  function openSyncModal() {
    document.getElementById('sync-pin-input').value = getSyncPin();
    if (!canUseCloudSync()) {
      setSyncBadge('', 'Sync: Local', 'Opened as a local file. Deploy to Netlify to enable PC ↔ iPhone cloud sync.');
    }
    document.getElementById('sync-modal').classList.remove('hidden');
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderAll() {
    renderCommandCenter();
    renderTrainTab();
    renderFuelTab();
    renderProgressTab();
    renderSavedVideos();
    renderCindyTimer();
    renderCoachUI();
  }

  // ==================== INIT ====================
  syncCoachSettingsFromInputs();
  renderGarminDemo('peak');
  renderAll();
  if (canUseCloudSync() && getSyncPin()) {
    pullFromCloud(true, false);
  } else {
    setSyncBadge('', canUseCloudSync() ? 'Setup Sync' : 'Sync: Local');
  }
})();
