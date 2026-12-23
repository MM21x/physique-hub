(() => {
  'use strict';

  const STORAGE_KEY = 'corner_and_cut_private_v1';
  const SYNC_PIN_KEY = 'corner_and_cut_sync_pin_v1';
  const SYNC_ENDPOINT = '/api/sync';
  const GARMIN_ENDPOINT = '/api/garmin';
  const GARMIN_CACHE_KEY = 'corner_and_cut_garmin_v1';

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

  // ==================== ANIMATED FORM DIAGRAMS ====================
  function renderFormAnimation(animKey) {
    const svgStart = '<svg viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
    const bg = '<rect width="220" height="130" rx="8" fill="#05040a"/>';

    switch (animKey) {
      case 'pullup-vs-chinup':
        return `${svgStart}${bg}
          <line x1="110" y1="8" x2="110" y2="122" stroke="#241c38" stroke-width="1" stroke-dasharray="3 3"/>
          <!-- Left: Overhand Pull-Up -->
          <text x="55" y="14" fill="#f5d87d" font-size="8.5" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">PULL-UP (OVERHAND)</text>
          <text x="55" y="23" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">Palms AWAY • Wide • Lats</text>
          <line x1="12" y1="32" x2="98" y2="32" stroke="#5b4d7d" stroke-width="3.5" stroke-linecap="round"/>
          <g class="svg-pullup">
            <circle cx="55" cy="44" r="6.5" fill="#f5d87d"/>
            <path d="M27 32 L36 52 L46 53 M83 32 L74 52 L64 53" fill="none" stroke="#c084fc" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="27" cy="32" r="2.8" fill="#f5d87d"/>
            <circle cx="83" cy="32" r="2.8" fill="#f5d87d"/>
            <path d="M46 53 L64 53 L60 80 L50 80 Z" fill="#7e22ce" stroke="#e5be53" stroke-width="1.2"/>
            <line x1="51" y1="80" x2="50" y2="104" stroke="#a855f7" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="59" y1="80" x2="60" y2="104" stroke="#a855f7" stroke-width="3.5" stroke-linecap="round"/>
          </g>
          <!-- Right: Underhand Chin-Up -->
          <text x="165" y="14" fill="#c084fc" font-size="8.5" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">CHIN-UP (UNDERHAND)</text>
          <text x="165" y="23" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">Palms IN • Shoulder-W • Biceps</text>
          <line x1="122" y1="32" x2="208" y2="32" stroke="#5b4d7d" stroke-width="3.5" stroke-linecap="round"/>
          <g class="svg-pullup">
            <circle cx="165" cy="44" r="6.5" fill="#f5d87d"/>
            <path d="M151 32 L147 52 L157 53 M179 32 L183 52 L173 53" fill="none" stroke="#f5d87d" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="151" cy="32" r="2.8" fill="#c084fc"/>
            <circle cx="179" cy="32" r="2.8" fill="#c084fc"/>
            <path d="M156 53 L174 53 L170 80 L160 80 Z" fill="#581c87" stroke="#c084fc" stroke-width="1.2"/>
            <line x1="161" y1="80" x2="160" y2="104" stroke="#a855f7" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="169" y1="80" x2="170" y2="104" stroke="#a855f7" stroke-width="3.5" stroke-linecap="round"/>
          </g>
        </svg>`;

      case 'pushup-elevated':
        return `${svgStart}${bg}
          <text x="110" y="15" fill="#f5d87d" font-size="8.5" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">FEET-ELEVATED PUSH-UP (UPPER CHEST)</text>
          <line x1="12" y1="112" x2="208" y2="112" stroke="#2c2444" stroke-width="2"/>
          <rect x="16" y="70" width="42" height="42" rx="4" fill="#171226" stroke="#4c3d75" stroke-width="1.5"/>
          <text x="37" y="94" fill="#9d95b8" font-size="7" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">BED/CHAIR</text>
          <g class="svg-pushup">
            <line x1="56" y1="68" x2="162" y2="80" stroke="#a855f7" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="120" y1="75" x2="162" y2="80" stroke="#f5d87d" stroke-width="5.5" stroke-linecap="round"/>
            <circle cx="176" cy="79" r="7" fill="#f5d87d"/>
            <line x1="158" y1="82" x2="164" y2="100" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
            <line x1="164" y1="100" x2="166" y2="110" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
            <circle cx="56" cy="68" r="3" fill="#c084fc"/>
          </g>
          <text x="128" y="42" fill="#9d95b8" font-size="7.2" text-anchor="middle" font-family="system-ui,sans-serif">Straight plank • Elbows 45° back</text>
        </svg>`;

      case 'pushup-standard':
        return `${svgStart}${bg}
          <text x="110" y="15" fill="#f5d87d" font-size="8.5" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">STANDARD / WEIGHTED PUSH-UP</text>
          <line x1="12" y1="112" x2="208" y2="112" stroke="#2c2444" stroke-width="2"/>
          <g class="svg-pushup">
            <line x1="42" y1="102" x2="160" y2="80" stroke="#a855f7" stroke-width="5.5" stroke-linecap="round"/>
            <rect x="108" y="69" width="28" height="12" rx="4" fill="none" stroke="#e5be53" stroke-width="1.3" stroke-dasharray="3 2" transform="rotate(-10 122 75)"/>
            <text x="121" y="64" fill="#e5be53" font-size="6.6" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">+pack opt</text>
            <circle cx="174" cy="76" r="7" fill="#f5d87d"/>
            <line x1="156" y1="82" x2="160" y2="108" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
            <circle cx="42" cy="105" r="3" fill="#c084fc"/>
          </g>
          <text x="110" y="34" fill="#9d95b8" font-size="7.2" text-anchor="middle" font-family="system-ui,sans-serif">Squeeze glutes &amp; abs • Chest near floor</text>
        </svg>`;

      case 'hammer-curl':
        return `${svgStart}${bg}
          <text x="110" y="15" fill="#f5d87d" font-size="8.5" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">HAMMER CURLS (NEUTRAL GRIP)</text>
          <circle cx="110" cy="30" r="8" fill="#f5d87d"/>
          <path d="M88 44 L132 44 L125 94 L95 94 Z" fill="#4c1d95" stroke="#a855f7" stroke-width="1.4"/>
          <line x1="101" y1="94" x2="99" y2="122" stroke="#7e22ce" stroke-width="5" stroke-linecap="round"/>
          <line x1="119" y1="94" x2="121" y2="122" stroke="#7e22ce" stroke-width="5" stroke-linecap="round"/>
          <!-- Pinned upper arms -->
          <line x1="88" y1="46" x2="76" y2="66" stroke="#c084fc" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="132" y1="46" x2="144" y2="66" stroke="#c084fc" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="76" cy="66" r="2.8" fill="#f5d87d"/>
          <circle cx="144" cy="66" r="2.8" fill="#f5d87d"/>
          <!-- Left curling forearm -->
          <g class="svg-curl-l">
            <line x1="76" y1="66" x2="76" y2="92" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
            <rect x="69" y="88" width="14" height="5" rx="2" fill="#e5be53"/>
            <rect x="73" y="84" width="6" height="13" rx="2" fill="#f5d87d"/>
          </g>
          <!-- Right curling forearm -->
          <g class="svg-curl-r">
            <line x1="144" y1="66" x2="144" y2="92" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
            <rect x="137" y="88" width="14" height="5" rx="2" fill="#e5be53"/>
            <rect x="141" y="84" width="6" height="13" rx="2" fill="#f5d87d"/>
          </g>
          <text x="34" y="68" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">Elbows</text>
          <text x="34" y="77" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">pinned</text>
          <text x="186" y="68" fill="#f5d87d" font-size="6.8" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">Thumbs</text>
          <text x="186" y="77" fill="#f5d87d" font-size="6.8" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">UP</text>
        </svg>`;

      case 'upright-row':
        return `${svgStart}${bg}
          <text x="110" y="14" fill="#f5d87d" font-size="8.2" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">WIDE-GRIP DB UPRIGHT ROW (SIDE DELTS)</text>
          <line x1="18" y1="49" x2="202" y2="49" stroke="#e5be53" stroke-width="1" stroke-dasharray="4 3" opacity="0.7"/>
          <text x="180" y="45" fill="#e5be53" font-size="6.4" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">SHOULDER CAP</text>
          <circle cx="110" cy="32" r="7.5" fill="#f5d87d"/>
          <path d="M90 46 L130 46 L124 92 L96 92 Z" fill="#4c1d95" stroke="#a855f7" stroke-width="1.4"/>
          <line x1="101" y1="92" x2="99" y2="122" stroke="#7e22ce" stroke-width="5" stroke-linecap="round"/>
          <line x1="119" y1="92" x2="121" y2="122" stroke="#7e22ce" stroke-width="5" stroke-linecap="round"/>
          <g class="svg-upright">
            <path d="M90 52 L58 56 L72 78 M130 52 L162 56 L148 78" fill="none" stroke="#c084fc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="60" y="75" width="24" height="6" rx="2.5" fill="#f5d87d"/>
            <rect x="136" y="75" width="24" height="6" rx="2.5" fill="#f5d87d"/>
            <circle cx="58" cy="56" r="3" fill="#e5be53"/>
            <circle cx="162" cy="56" r="3" fill="#e5be53"/>
          </g>
          <text x="110" y="124" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">Keep DBs wide • Lead with elbows • Stop at shoulder height</text>
        </svg>`;

      case 'flared-row':
        return `${svgStart}${bg}
          <text x="110" y="14" fill="#f5d87d" font-size="8.2" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">ELBOWS-FLARED BENT-OVER ROW (POSTURE)</text>
          <line x1="16" y1="116" x2="204" y2="116" stroke="#2c2444" stroke-width="2"/>
          <!-- Hinged lifter side view -->
          <path d="M74 114 L82 94 L78 76" fill="none" stroke="#7e22ce" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="78" y1="76" x2="136" y2="48" stroke="#a855f7" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="150" cy="41" r="7.5" fill="#f5d87d"/>
          <g class="svg-rowpull">
            <path d="M132 52 L116 74 L138 92" fill="none" stroke="#c084fc" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="116" cy="74" r="3" fill="#e5be53"/>
            <rect x="128" y="88" width="20" height="7" rx="3" fill="#f5d87d"/>
          </g>
          <text x="166" y="74" fill="#f5d87d" font-size="6.8" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">Flare ~60°</text>
          <text x="166" y="83" fill="#9d95b8" font-size="6.5" text-anchor="middle" font-family="system-ui,sans-serif">Squeeze back 1s</text>
          <text x="48" y="54" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">Flat 45° back</text>
        </svg>`;

      case 'bss':
        return `${svgStart}${bg}
          <text x="110" y="14" fill="#f5d87d" font-size="8.4" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">BULGARIAN SPLIT SQUAT</text>
          <line x1="14" y1="116" x2="206" y2="116" stroke="#2c2444" stroke-width="2"/>
          <rect x="18" y="78" width="44" height="38" rx="4" fill="#171226" stroke="#4c3d75" stroke-width="1.5"/>
          <text x="40" y="100" fill="#9d95b8" font-size="6.8" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">BED/CHAIR</text>
          <line x1="112" y1="26" x2="112" y2="112" stroke="#e5be53" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
          <g class="svg-squat">
            <circle cx="116" cy="32" r="7" fill="#f5d87d"/>
            <line x1="114" y1="40" x2="108" y2="70" stroke="#a855f7" stroke-width="6" stroke-linecap="round"/>
            <path d="M108 70 L144 76 L146 98" fill="none" stroke="#c084fc" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M108 70 L84 86 L58 78" fill="none" stroke="#7e22ce" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="113" y1="46" x2="115" y2="76" stroke="#d8b4fe" stroke-width="3.2" stroke-linecap="round"/>
            <rect x="108" y="74" width="14" height="6" rx="2.5" fill="#f5d87d"/>
          </g>
          <text x="176" y="56" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">Drop straight</text>
          <text x="176" y="65" fill="#f5d87d" font-size="6.8" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">down &amp; drive</text>
        </svg>`;

      case 'single-rdl':
        return `${svgStart}${bg}
          <text x="110" y="14" fill="#f5d87d" font-size="8.4" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">SINGLE-LEG DB RDL (SEESAW HINGE)</text>
          <line x1="16" y1="118" x2="204" y2="118" stroke="#2c2444" stroke-width="2"/>
          <!-- Standing leg fixed -->
          <line x1="108" y1="78" x2="108" y2="116" stroke="#7e22ce" stroke-width="5" stroke-linecap="round"/>
          <!-- Rotating seesaw torso + back leg -->
          <g class="svg-rdl">
            <line x1="108" y1="40" x2="108" y2="112" stroke="#a855f7" stroke-width="5.2" stroke-linecap="round"/>
            <circle cx="108" cy="30" r="7" fill="#f5d87d"/>
            <line x1="110" y1="46" x2="122" y2="76" stroke="#c084fc" stroke-width="3.4" stroke-linecap="round"/>
            <rect x="115" y="74" width="14" height="6" rx="2.5" fill="#f5d87d"/>
          </g>
          <circle cx="108" cy="78" r="3.5" fill="#e5be53"/>
          <text x="48" y="64" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">Back leg &amp; torso</text>
          <text x="48" y="73" fill="#f5d87d" font-size="6.8" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">1 straight line</text>
        </svg>`;

      case 'hanging-abs':
        return `${svgStart}${bg}
          <text x="110" y="14" fill="#f5d87d" font-size="8.4" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">HANGING KNEE / LEG RAISES</text>
          <line x1="56" y1="22" x2="164" y2="22" stroke="#5b4d7d" stroke-width="4" stroke-linecap="round"/>
          <line x1="108" y1="22" x2="108" y2="42" stroke="#c084fc" stroke-width="3.8" stroke-linecap="round"/>
          <circle cx="116" cy="40" r="6" fill="#f5d87d"/>
          <line x1="108" y1="42" x2="108" y2="66" stroke="#a855f7" stroke-width="6" stroke-linecap="round"/>
          <g class="svg-legraise">
            <line x1="108" y1="66" x2="108" y2="110" stroke="#f5d87d" stroke-width="4.8" stroke-linecap="round"/>
          </g>
          <circle cx="108" cy="66" r="3" fill="#e5be53"/>
          <text x="168" y="54" fill="#f5d87d" font-size="6.8" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">Curl pelvis up</text>
          <text x="168" y="64" fill="#9d95b8" font-size="6.6" text-anchor="middle" font-family="system-ui,sans-serif">Zero swinging</text>
        </svg>`;

      case 'floor-abs':
        return `${svgStart}${bg}
          <text x="110" y="14" fill="#f5d87d" font-size="8.4" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">FLOOR LEG RAISES / HOLLOW HOLD</text>
          <line x1="18" y1="74" x2="202" y2="74" stroke="#2c2444" stroke-width="2.5"/>
          <circle cx="44" cy="64" r="6.5" fill="#f5d87d"/>
          <line x1="52" y1="66" x2="108" y2="66" stroke="#a855f7" stroke-width="6" stroke-linecap="round"/>
          <g class="svg-legraise">
            <line x1="108" y1="66" x2="156" y2="66" stroke="#f5d87d" stroke-width="4.8" stroke-linecap="round"/>
          </g>
          <circle cx="108" cy="66" r="3" fill="#e5be53"/>
          <text x="110" y="96" fill="#f5d87d" font-size="7.2" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">Keep lower back GLUED to floor</text>
          <text x="110" y="108" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">Slow controlled lower • Never hold breath</text>
        </svg>`;

      case 'boxing-bag':
        return `${svgStart}${bg}
          <text x="110" y="14" fill="#f5d87d" font-size="8.4" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">BOXING STANCE &amp; SNAP PUNCH</text>
          <line x1="14" y1="118" x2="206" y2="118" stroke="#2c2444" stroke-width="2"/>
          <!-- Boxer -->
          <circle cx="72" cy="40" r="7.5" fill="#f5d87d"/>
          <line x1="72" y1="48" x2="68" y2="82" stroke="#a855f7" stroke-width="6" stroke-linecap="round"/>
          <path d="M68 82 L54 116 M68 82 L84 116" stroke="#7e22ce" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Guard hand -->
          <path d="M72 54 L84 58 L82 46" fill="none" stroke="#c084fc" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Punching arm -->
          <g class="svg-punch">
            <line x1="74" y1="54" x2="118" y2="54" stroke="#f5d87d" stroke-width="4" stroke-linecap="round"/>
            <circle cx="122" cy="54" r="6" fill="#e5be53"/>
          </g>
          <!-- Hanging Heavy Bag -->
          <g class="svg-bag">
            <line x1="162" y1="16" x2="162" y2="34" stroke="#5b4d7d" stroke-width="2"/>
            <rect x="148" y="34" width="28" height="68" rx="9" fill="#4c1d95" stroke="#e5be53" stroke-width="1.6"/>
            <line x1="148" y1="54" x2="176" y2="54" stroke="#e5be53" stroke-width="1.5" opacity="0.7"/>
          </g>
          <text x="72" y="127" fill="#9d95b8" font-size="6.6" text-anchor="middle" font-family="system-ui,sans-serif">Chin tucked • Exhale "TSSS" • Hands right back</text>
        </svg>`;

      case 'cindy':
        return `${svgStart}${bg}
          <text x="110" y="14" fill="#f5d87d" font-size="8.4" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">20-MIN "CINDY" AMRAP LOOP</text>
          <!-- Box 1 -->
          <rect x="10" y="26" width="60" height="72" rx="8" fill="#120d1f" stroke="#4c1d95" stroke-width="1.2"/>
          <line x1="20" y1="36" x2="60" y2="36" stroke="#5b4d7d" stroke-width="2.5" stroke-linecap="round"/>
          <g class="svg-pullup">
            <circle cx="40" cy="44" r="4" fill="#f5d87d"/>
            <line x1="40" y1="49" x2="40" y2="66" stroke="#a855f7" stroke-width="3.5" stroke-linecap="round"/>
          </g>
          <text x="40" y="92" fill="#f5d87d" font-size="8" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">5 PULL</text>
          <!-- Box 2 -->
          <rect x="80" y="26" width="60" height="72" rx="8" fill="#120d1f" stroke="#4c1d95" stroke-width="1.2"/>
          <line x1="88" y1="74" x2="132" y2="74" stroke="#2c2444" stroke-width="1.8"/>
          <g class="svg-pushup">
            <line x1="92" y1="62" x2="124" y2="54" stroke="#a855f7" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="128" cy="52" r="3.8" fill="#f5d87d"/>
          </g>
          <text x="110" y="92" fill="#f5d87d" font-size="8" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">10 PUSH</text>
          <!-- Box 3 -->
          <rect x="150" y="26" width="60" height="72" rx="8" fill="#120d1f" stroke="#4c1d95" stroke-width="1.2"/>
          <line x1="158" y1="78" x2="202" y2="78" stroke="#2c2444" stroke-width="1.8"/>
          <g class="svg-squat">
            <circle cx="180" cy="36" r="4" fill="#f5d87d"/>
            <line x1="180" y1="41" x2="180" y2="56" stroke="#a855f7" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M180 56 L172 64 M180 56 L188 64" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>
          </g>
          <text x="180" y="92" fill="#f5d87d" font-size="8" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">15 SQUAT</text>
          <text x="110" y="116" fill="#9d95b8" font-size="7" text-anchor="middle" font-family="system-ui,sans-serif">Repeat continuously for 20 min • Pace smooth, don't sprint min 1</text>
        </svg>`;

      case 'walk':
      default:
        return `${svgStart}${bg}
          <text x="110" y="15" fill="#f5d87d" font-size="8.4" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">BRISK ZONE-2 WALK &amp; NASAL RESET</text>
          <line x1="16" y1="106" x2="204" y2="106" stroke="#2c2444" stroke-width="2"/>
          <circle cx="72" cy="36" r="7.5" fill="#f5d87d"/>
          <line x1="72" y1="45" x2="70" y2="76" stroke="#a855f7" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M70 76 L54 104 M70 76 L88 104" stroke="#c084fc" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M72 52 L56 66 M72 52 L88 62" stroke="#d8b4fe" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Nasal rhythm wave -->
          <path d="M114 64 Q128 40 142 64 T170 64 T198 64" fill="none" stroke="#e5be53" stroke-width="2.4" stroke-linecap="round"/>
          <text x="156" y="42" fill="#f5d87d" font-size="7" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">3–4 steps IN / 3–4 OUT</text>
          <text x="156" y="84" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">100% nasal • Tall posture</text>
          <text x="110" y="121" fill="#9d95b8" font-size="6.8" text-anchor="middle" font-family="system-ui,sans-serif">Burns pure fat without spiking appetite or soreness</text>
        </svg>`;
    }
  }

  function getSessionDeck(dbWeight, debReady) {
    const w = dbWeight || 10;
    const w2 = +(w * 2).toFixed(1);
    return [
      {
        id: 'upper',
        short: 'BIG 3 UPPER',
        tag: '~30 min • 4 moves',
        type: 'STRENGTH',
        badgeClass: '',
        title: 'Big 3 Upper (Core Muscle Builder)',
        subtitle: 'Your guaranteed Pull-Ups, Push-Ups & Hammer Curls + 1 quick shoulder move — zero bloat',
        coachLink: false,
        exercises: [
          {
            id: 'up-pullups',
            kind: 'core',
            name: 'Pull-Ups (Overhand or Chin-Ups)',
            sets: 4,
            load: `Bodyweight (+${w}kg backpack @ 12+)`,
            reps: '6–12 strict reps',
            rest: '90–120s',
            breathe: 'Inhale at dead hang → brace core → exhale sharply pulling chin to bar → slow inhale lowering.',
            note: 'Guaranteed core lift #1. Builds the wide V-taper back & arms that make your waist look tighter.',
            guide: {
              anim: 'pullup-vs-chinup',
              caption: 'Overhand Pull-Up vs. Underhand Chin-Up',
              setup: '<strong>Pull-Up (Overhand):</strong> Palms facing AWAY, slightly wider than shoulders → hits wide lats (V-taper). <strong>Chin-Up (Underhand):</strong> Palms facing YOU, shoulder-width → hits biceps more + easier to get clean reps. Start with whichever lets you hit 6–12 strict reps (or alternate sets).',
              move: 'Pull shoulder blades down first, then drive elbows down toward your ribs until your chin clears the bar. Lower all the way back to a controlled dead hang.',
              avoid: 'Kipping/swinging your legs, stopping halfway down, or shrugging shoulders up to your ears.',
              ytQuery: 'pull up vs chin up proper form tutorial'
            }
          },
          {
            id: 'up-pushups',
            kind: 'choice',
            slotName: 'Push-Ups (Tighten & Lift Chest)',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Feet-Elevated Push-Ups',
                short: 'Best for pec shape',
                sets: 4,
                load: 'Bodyweight (feet on bed/chair)',
                reps: '10–15 reps',
                rest: '90s',
                breathe: 'Slow 2–3s inhale lowering chest to floor → sharp exhale pressing back up.',
                note: 'Guaranteed core lift #2. Targets upper chest so your pecs look flat, tight, and athletic as fat drops.',
                guide: {
                  anim: 'pushup-elevated',
                  caption: 'Decline Angle → Upper Chest',
                  setup: 'Place toes on a bed/chair/couch and hands slightly wider than shoulders on the floor. Squeeze glutes and abs so your body is one rigid line.',
                  move: 'Tuck elbows ~45° back (arrow shape, not a T), lower your upper chest close to the floor in 2–3 seconds, then press straight back up.',
                  avoid: 'Letting your lower back sag toward the floor, flaring elbows straight out at 90°, or dropping your head.',
                  ytQuery: 'decline feet elevated push up proper form tutorial'
                }
              },
              {
                key: 'B',
                name: 'Standard or Weighted Push-Ups',
                short: 'Classic / +backpack',
                sets: 4,
                load: `Bodyweight (or +${w}kg backpack)`,
                reps: '10–20 reps',
                rest: '90s',
                breathe: 'Inhale controlled on the descent → forceful exhale pushing up.',
                note: 'Great swap if you want pure volume or weighted overload.',
                guide: {
                  anim: 'pushup-standard',
                  caption: 'Strict Plank • Elbows 45°',
                  setup: 'Hands just outside shoulder width, fingers spread, glutes & abs braced tight. If wearing a backpack, tighten straps high on your upper back.',
                  move: 'Lower smoothly with elbows angled ~45° back until chest nearly taps the floor, then drive up to full lockout.',
                  avoid: 'Hips sagging or piking up, half-reps at the top, or elbows flaring wide.',
                  ytQuery: 'perfect push up form tutorial'
                }
              }
            ]
          },
          {
            id: 'up-hammer',
            kind: 'core',
            name: 'Hammer Curls',
            sets: 3,
            load: `2 × ${w}kg (${w}kg/arm)`,
            reps: '10–12 strict reps',
            rest: '60s',
            breathe: 'Exhale curling dumbbells up → slow 3-second nasal inhale while lowering.',
            note: 'Guaranteed core lift #3. Builds forearm/arm density and keeps elbows bulletproof for the heavy bag.',
            guide: {
              anim: 'hammer-curl',
              caption: 'Thumbs Up • Elbows Pinned',
              setup: 'Stand tall holding both 10 kg dumbbells at your sides with palms facing each other (thumbs pointing forward/up like holding hammers).',
              move: 'Keep elbows pinned tight to your ribs and curl up toward your shoulders without swinging. Squeeze 1s at the top, then lower slowly for 3 full seconds.',
              avoid: 'Swinging your lower back for momentum, drifting elbows forward, or dropping the weights fast.',
              ytQuery: 'dumbbell hammer curl proper form tutorial'
            }
          },
          {
            id: 'up-shoulders',
            kind: 'choice',
            slotName: 'Quick 10kg Shoulder / Posture Finisher',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Wide-Grip DB Upright Rows (Width)',
                short: `2 × ${w}kg`,
                sets: 3,
                load: `2 × ${w}kg (${w2}kg total)`,
                reps: '10–15 reps',
                rest: '60s',
                breathe: 'Exhale pulling elbows wide to shoulder height → slow nasal inhale lowering.',
                note: 'Caps your side delts so your shoulders look wider than your waist.',
                guide: {
                  anim: 'upright-row',
                  caption: 'Wide Path • Stop at Shoulder Height',
                  setup: 'Stand tall holding both 10 kg dumbbells in front of your thighs, hands spaced outside hip-width (NOT touching in the middle).',
                  move: 'Pull your elbows UP and OUT wide to the sides like a marionette until elbows reach shoulder height (keep dumbbells lower than elbows). Pause 1s, lower slowly.',
                  avoid: 'Pulling hands together under your chin or raising elbows above shoulder height (that pinches shoulders).',
                  ytQuery: 'wide grip dumbbell upright row side delts proper form'
                }
              },
              {
                key: 'B',
                name: 'Elbows-Flared Bent-Over DB Rows (Posture)',
                short: `2 × ${w}kg`,
                sets: 3,
                load: `2 × ${w}kg (${w2}kg total)`,
                reps: '10–15 reps',
                rest: '60s',
                breathe: 'Brace belly → exhale pulling elbows out ~60° & pause 1s → inhale lowering.',
                note: 'Balances push-ups & heavy bag so your shoulders stay pulled back and healthy.',
                guide: {
                  anim: 'flared-row',
                  caption: '45° Hinge • Flare Elbows ~60°',
                  setup: 'Hinge hips back ~45° with a flat back and soft knees, letting both 10 kg dumbbells hang straight down under your chest (palms facing behind you).',
                  move: 'Row the dumbbells up toward your chest/ribs while flaring elbows out ~60° from your torso to hit the back of your shoulders and upper back. Squeeze 1s at the top.',
                  avoid: 'Rounding your lower back, standing too upright, or jerking the weights up with momentum.',
                  ytQuery: 'rear delt dumbbell row elbows flared proper form'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'bag-legs',
        short: 'BAG + LEGS/ABS',
        tag: '~30 min • 3 moves',
        type: 'BOXING + LOWER',
        badgeClass: 'badge-red',
        title: 'Heavy Bag + Legs & Lower Abs',
        subtitle: 'Ideal middle day of your Thu–Fri–Sat run — burns fat & builds legs while resting pull-up/push-up tendons',
        coachLink: true,
        exercises: [
          {
            id: 'bl-bag',
            kind: 'choice',
            slotName: 'Boxing Block (Rotational)',
            defaultChoice: debReady ? 'B' : 'A',
            options: [
              {
                key: 'A',
                name: 'Heavy Bag Rounds (Video Coach)',
                short: '5–6 × 3:00 / 1:00',
                sets: 5,
                load: 'Gloves on (Video Coach tab)',
                reps: '3:00 work',
                rest: '1:00',
                breathe: 'Sharp "tsss" exhale on EVERY punch → 4s nose in / 6s mouth out during the 1m auto-paused rest.',
                note: 'Best fat-burner while your treadmill is down! Rotate heavy bag in whenever you want a sweat.',
                guide: {
                  anim: 'boxing-bag',
                  caption: 'Snap Punches • Hands Right Back',
                  setup: 'Stand at full arm extension from the bag, chin tucked, non-punching glove glued to your cheek, knees slightly bent.',
                  move: 'Pivot your hips/feet into crisp 2–4 punch combos (jab-cross-hook), snapping fists right back to your chin. Move around the bag instead of standing still.',
                  avoid: 'Pushing the bag instead of snapping, crowding too close, holding your breath, or dropping your guard hand.',
                  ytQuery: 'heavy bag boxing workout proper form beginner tips'
                }
              },
              {
                key: 'B',
                name: debReady ? 'Double-End (2 rds) + Heavy Bag (4 rds)' : 'Double-End + Heavy Bag (Once Mounted)',
                short: debReady ? 'Timing + power' : 'Mount DEB to unlock',
                sets: 6,
                load: 'Double-End first, then Heavy Bag',
                reps: '3:00 work',
                rest: '1:00',
                breathe: 'Light quick "shh-shh" exhales on double-end → sharp impact exhales on heavy bag.',
                note: debReady ? 'Always hit double-end bag fresh before heavy bag.' : 'Toggle "Double-End Bag" above once you mount it!',
                guide: {
                  anim: 'boxing-bag',
                  caption: 'Light Rhythm → Then Power',
                  setup: 'Start with 2 light rounds on the double-end bag at eye/chin height to wake up rhythm and head movement, then move to the heavy bag.',
                  move: 'Tap with fast, relaxed straight punches and slip/roll as the bag snaps back. Keep punches snappy—accuracy beats power.',
                  avoid: 'Swinging wildly at the double-end bag (makes it bounce unpredictably) or tensing your shoulders.',
                  ytQuery: 'double end bag boxing tutorial rhythm beginner'
                }
              }
            ]
          },
          {
            id: 'bl-legs',
            kind: 'choice',
            slotName: 'Athletic Legs (10kg DBs)',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Bulgarian Split Squats',
                short: `1×${w}kg → 2×${w}kg`,
                sets: 3,
                load: `1×${w}kg chest → 2×${w}kg (${w2}kg)`,
                reps: '8–12 / leg',
                rest: '90s',
                breathe: 'Deep nasal inhale & brace at top → controlled lower → strong exhale driving up.',
                note: 'Builds strong athletic legs and punching power without making thighs bulky.',
                guide: {
                  anim: 'bss',
                  caption: 'Back Foot Up • Drop Straight Down',
                  setup: 'Stand ~2–3 feet in front of a bed or chair and rest your back laces on top. Keep feet hip-width apart (like train tracks, not a tightrope) for balance.',
                  move: 'Lean torso slightly forward and drop straight down until your back knee nearly taps the floor. Drive hard through your whole front foot to stand.',
                  avoid: 'Standing on a tightrope (wobbling), pushing off your back foot, or letting your front knee cave inward.',
                  ytQuery: 'bulgarian split squat proper form setup tutorial'
                }
              },
              {
                key: 'B',
                name: 'Single-Leg DB RDLs',
                short: 'Glutes & hamstrings',
                sets: 3,
                load: `1×${w}kg → 2×${w}kg (${w2}kg)`,
                reps: '10–12 / leg',
                rest: '90s',
                breathe: 'Inhale hinging hips back → smooth exhale driving hips forward to stand.',
                note: 'Zero knee stress and huge hip snap for boxing.',
                guide: {
                  anim: 'single-rdl',
                  caption: 'Hinge Like a Straight Seesaw',
                  setup: 'Start with 1×10 kg DB in the OPPOSITE hand to your standing leg (touch a wall lightly with your free hand if needed). Unlock your standing knee slightly.',
                  move: 'Push hips straight back while extending your back leg behind you so head-to-heel moves as one straight seesaw. Stop at a deep hamstring stretch and drive hips forward.',
                  avoid: 'Rounding your lower back, twisting your hips open to the side, or turning it into a squat.',
                  ytQuery: 'single leg dumbbell rdl proper form balance tutorial'
                }
              }
            ]
          },
          {
            id: 'bl-abs',
            kind: 'choice',
            slotName: 'Lower-Ab Tightener',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Hanging Knee / Leg Raises',
                short: 'Pull-up bar',
                sets: 3,
                load: 'Bodyweight',
                reps: '10–15 reps',
                rest: '60s',
                breathe: 'Exhale ALL air as pelvis curls up → slow inhale lowering without swinging.',
                note: 'Directly strengthens the lower abdominal wall (pairs with fat loss to flatten the lower belly roll).',
                guide: {
                  anim: 'hanging-abs',
                  caption: 'Curl Pelvis Up • Zero Swing',
                  setup: 'Hang from the pull-up bar with shoulders gently engaged (not dead-slumped) and legs straight together.',
                  move: 'Exhale and CURL your pelvis/tailbone up toward your ribs as knees (easier) or straight legs (harder) rise past hip height. Lower slowly to a full stop.',
                  avoid: 'Just lifting legs with hip flexors without curling your lower back/pelvis, or swinging back and forth.',
                  ytQuery: 'hanging knee leg raise proper form pelvis tuck abs'
                }
              },
              {
                key: 'B',
                name: 'Slow Floor Leg Raises / Hollow Hold',
                short: 'Zero grip fatigue',
                sets: 3,
                load: 'Bodyweight (floor)',
                reps: '12–15 reps or 45s hold',
                rest: '45s',
                breathe: 'Steady exhales as legs lower/hold — keep lower back glued to the floor, never hold breath.',
                note: 'Pick this if your forearms/elbows want a full break.',
                guide: {
                  anim: 'floor-abs',
                  caption: 'Lower Back Glued Flat to Floor',
                  setup: 'Lie on your back, tuck your ribs down, and press your lower back flat into the floor (hands beside hips or tucked slightly under glutes).',
                  move: 'Raise straight legs to 90°, then lower slowly ONLY as low as you can keep your lower back glued flat. For Hollow Hold, lift shoulder blades slightly and hold legs at ~30–45°.',
                  avoid: 'Letting a gap arch under your lower back (bend knees slightly to fix it immediately) or holding your breath.',
                  ytQuery: 'lying leg raises hollow body hold proper form lower back flat'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'cindy',
        short: '20m CINDY',
        tag: '20 min • Fat Burn',
        type: 'AMRAP',
        badgeClass: 'badge-amber',
        title: '20-Min "Cindy" Fat-Burner',
        subtitle: 'Minimalist full-body conditioning (Pull-Ups + Push-Ups + Squats) — awesome while treadmill is down',
        coachLink: true,
        exercises: [
          {
            id: 'cn-main',
            kind: 'choice',
            slotName: 'Cindy AMRAP Circuit',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Full 20-Min "Cindy" AMRAP',
                short: '5 Pull / 10 Push / 15 Squat',
                sets: 1,
                load: 'Strict bodyweight',
                reps: '20 min (Goal: 10–12+ rds)',
                rest: 'Pace steady',
                breathe: '1 breath per rep (exhale on every rise) + 2 slow reset breaths between stations so you don’t redline at min 6.',
                note: 'Huge calorie burn + hits your guaranteed pull-ups and push-ups in just 20 mins. Open Cindy Counter in Video Coach tab.',
                guide: {
                  anim: 'cindy',
                  caption: '5 Pull → 10 Push → 15 Squat • Repeat',
                  setup: 'Open the Cindy Counter in Video Coach so your 20:00 clock runs hands-free. Clear space right under your pull-up bar.',
                  move: 'Do 5 strict pull-ups (or chin-ups), 10 clean push-ups, and 15 full-depth bodyweight squats (hips below knees). Repeat for 20 mins—start at 75% pace so you finish strong.',
                  avoid: 'Sprinting rounds 1–3 and burning out by minute 6, or rushing ugly half-reps when tired.',
                  ytQuery: 'crossfit cindy workout pacing tips bodyweight form'
                }
              },
              {
                key: 'B',
                name: 'Scaled 20-Min "Cindy"',
                short: '3 Pull / 6 Push / 9 Squat',
                sets: 1,
                load: 'Strict bodyweight',
                reps: '20 min continuous',
                rest: 'Pace steady',
                breathe: 'Use the squats for controlled nasal-in / mouth-out recovery before jumping back on the bar.',
                note: 'Keeps every single rep clean when upper body is slightly fatigued.',
                guide: {
                  anim: 'cindy',
                  caption: '3 Pull → 6 Push → 9 Squat • Clean Reps',
                  setup: 'Same 20-minute loop, scaled down so you never fail a rep or stall waiting for your arms to recover.',
                  move: 'Cycle smoothly through 3 strict pull-ups, 6 strict push-ups, and 9 full squats with minimal rest between stations.',
                  avoid: 'Sacrificing squat depth or push-up chest-to-floor range just to chase a higher round count.',
                  ytQuery: 'cindy amrap workout scaled form tips'
                }
              },
              {
                key: 'C',
                name: 'Short 12–15 Min "Cindy"',
                short: 'Quick energy version',
                sets: 1,
                load: 'Strict bodyweight',
                reps: '12–15 min (5 / 10 / 15)',
                rest: 'Pace steady',
                breathe: 'Exhale on every rep, keep jaw & shoulders loose.',
                note: 'Great fast session on a busy Tue/Wed or Saturday.',
                guide: {
                  anim: 'cindy',
                  caption: 'Fast 12–15 Min Conditioning',
                  setup: 'Set your timer for 12–15 mins and flow straight from pull-up bar to floor.',
                  move: 'Keep crisp rhythm: 5 pull-ups, 10 push-ups, 15 squats. Exhale on every rep to keep heart rate controlled.',
                  avoid: 'Stopping for long 2-minute phone breaks—take 2–3 slow breaths and keep moving.',
                  ytQuery: 'bodyweight amrap pull ups push ups squats form'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'cardio',
        short: 'WALK / LIGHT BAG',
        tag: '20–35m • No Treadmill',
        type: 'FAT LOSS / RECOVERY',
        badgeClass: 'badge-emerald',
        title: 'No-Treadmill Fat Burn & Reset',
        subtitle: 'Zero treadmill required — easiest way to drop stubborn lower-belly & chest fat on Tue/Wed or Sun',
        coachLink: true,
        exercises: [
          {
            id: 'ca-main',
            kind: 'choice',
            slotName: 'Cardio Choice (Treadmill Down Mode)',
            defaultChoice: 'A',
            options: [
              {
                key: 'A',
                name: 'Brisk Outdoor Walk (Podcast / TIDAL)',
                short: 'Easiest belly fat burner',
                sets: 1,
                load: 'Zero joint stress',
                reps: '30–45 min brisk pace',
                rest: 'None',
                breathe: '100% nasal breathing: 3–4 steps inhale / 3–4 steps exhale — fixes everyday breathing control fast.',
                note: 'Low-intensity walking burns pure fat without spiking appetite or soreness. Huge cheat code for lower belly & pecs.',
                guide: {
                  anim: 'walk',
                  caption: 'Brisk Zone-2 • 100% Nasal',
                  setup: 'Throw on a podcast or TIDAL, stand tall with shoulders relaxed back, and walk at a brisk "slightly late for class" pace.',
                  move: 'Keep mouth closed and breathe strictly through your nose (3–4 steps in, 3–4 steps out). You should feel warm but still able to speak a full sentence.',
                  avoid: 'Strolling too slowly while staring down at your phone, or walking so fast you have to gasp through your mouth.',
                  ytQuery: 'zone 2 brisk walking nasal breathing fat loss benefits'
                }
              },
              {
                key: 'B',
                name: 'Quick Heavy Bag Sweat',
                short: '4–5 × 3:00 / 1:00',
                sets: 4,
                load: 'Heavy bag',
                reps: '3:00 smooth tempo',
                rest: '1:00',
                breathe: 'Crisp "tsss" on every punch → 4s nose in / 6s mouth out during rests.',
                note: 'Fast 15-minute calorie torch when you don’t want to go outside.',
                guide: {
                  anim: 'boxing-bag',
                  caption: 'Smooth Flow • 70% Power',
                  setup: 'Open Video Coach, load a 15-min boxing video, wrap up, and focus on smooth rhythm rather than 100% knockout shots.',
                  move: 'Stay light on the balls of your feet, pop clean jabs and 1-2s, and practice active nasal-in / mouth-out recovery during the 1-min rests.',
                  avoid: 'Tensing up and throwing max-power haymakers every punch (drains your gas tank in 60 seconds).',
                  ytQuery: 'boxing heavy bag conditioning flow workout form'
                }
              },
              {
                key: 'C',
                name: 'Shadowboxing + Floor Core',
                short: '15 min at home',
                sets: 3,
                load: '3 rds shadow + 3×45s hollow/plank',
                reps: '15 min total',
                rest: '45s',
                breathe: 'Relaxed nasal inhales between combos, never hold breath on planks.',
                note: 'Super low-friction session to keep your streak alive on low-motivation days.',
                guide: {
                  anim: 'boxing-bag',
                  caption: 'Loose Shadowboxing + Core',
                  setup: 'No gloves needed. Picture an opponent in front of you in a mirror or empty room, hands high at cheekbones.',
                  move: 'Flow through 3 × 3-minute rounds of crisp footwork, slips, and straight punches, followed by 3 × 45s hollow holds or planks.',
                  avoid: 'Locking elbows hyper-straight on air punches (snap just shy of full snap-lock) or letting hips drop on planks.',
                  ytQuery: 'shadowboxing tutorial footwork form beginner'
                }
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
        dbWeight: 10,
        debReady: false
      },
      order: {
        delivered: false,
        deliveredDate: null,
        wheyStart: 80,
        creatineStart: 200,
        d3Start: 180
      },
      activeDay: 'upper',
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
      pm: { cleanser: false, toner: false, serum: false, moisturizer: false },
      faceMask: false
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
    if (typeof day.skincare.faceMask !== 'boolean') day.skincare.faceMask = false;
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

    // 4. Dedicated Skincare Card (AM x/5 & PM x/4 + Optional Face Mask)
    const skin = todayFuel.skincare || defaultSkincareDay();
    const amDone = SKINCARE_STEPS.am.filter((s) => skin.am[s.key]).length;
    const pmDone = SKINCARE_STEPS.pm.filter((s) => skin.pm[s.key]).length;
    const maskDone = !!skin.faceMask;
    const steps = SKINCARE_STEPS[activeSkinMode];
    const modeDone = activeSkinMode === 'am' ? amDone : pmDone;
    const modeTotal = steps.length;
    const skinPct = Math.round((modeDone / modeTotal) * 100);

    document.getElementById('snap-skin-count').textContent = String(modeDone);
    document.getElementById('snap-skin-goal').textContent = `/ ${modeTotal} ${activeSkinMode.toUpperCase()}`;
    document.getElementById('snap-skin-pill').textContent = `AM ${amDone}/5 • PM ${pmDone}/4${maskDone ? ' • Mask ✓' : ''}`;
    document.getElementById('snap-skin-bar').style.width = `${skinPct}%`;
    document.getElementById('skin-tab-am').classList.toggle('active', activeSkinMode === 'am');
    document.getElementById('skin-tab-pm').classList.toggle('active', activeSkinMode === 'pm');

    const maskBtn = document.getElementById('skin-face-mask-btn');
    maskBtn.classList.toggle('done', maskDone);
    document.getElementById('skin-face-mask-check').innerHTML = maskDone ? '&#9745;' : '&#9744;';

    let masksLast7 = 0;
    const todayStr = todayISO();
    for (let off = -6; off <= 0; off++) {
      const f = state.fuelByDate[shiftDate(todayStr, off)];
      if (f && f.skincare && f.skincare.faceMask) masksLast7++;
    }
    document.getElementById('skin-mask-week-count').textContent = `${masksLast7}× / 7d`;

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

    const deck = getSessionDeck(state.settings.dbWeight, !!state.settings.debReady);
    const recId = getRecommendedSessionId();
    const recSession = deck.find((s) => s.id === recId) || deck[0];
    document.getElementById('snap-today-focus').textContent = recSession.short;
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

  document.getElementById('skin-face-mask-btn').addEventListener('click', () => {
    const day = getFuelDay(todayISO());
    day.skincare.faceMask = !day.skincare.faceMask;
    saveState();
    renderCommandCenter();
    renderHistoryExplorer();
    showToast(day.skincare.faceMask ? 'Face mask logged for today!' : 'Face mask unchecked');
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

  // ==================== TAB 1: DYNAMIC SESSION DECK ====================
  function getRecommendedSessionId() {
    const last = state.workoutHistory && state.workoutHistory[0];
    if (!last) return 'upper';
    const lastKey = last.sessionId || '';
    const title = String(last.dayTitle || '').toLowerCase();
    if (lastKey === 'upper' || lastKey === 'cindy' || title.includes('upper') || title.includes('strength') || title.includes('cindy')) {
      return 'bag-legs';
    }
    if (lastKey === 'bag-legs' || title.includes('bag')) {
      // Alternate Upper and Cindy cleanly across the week
      const recentUppers = state.workoutHistory.slice(0, 4).filter((w) => w.sessionId === 'upper').length;
      return recentUppers >= 2 ? 'cindy' : 'upper';
    }
    return 'upper';
  }

  function ensureDayProgress(sessionId) {
    if (!state.workoutProgress[sessionId]) {
      state.workoutProgress[sessionId] = { sets: {}, reps: {}, choices: {}, notes: '' };
    }
    if (!state.workoutProgress[sessionId].choices) {
      state.workoutProgress[sessionId].choices = {};
    }
    return state.workoutProgress[sessionId];
  }

  function resolveExerciseSpec(ex, progress) {
    if (ex.kind === 'choice') {
      const chosenKey = progress.choices[ex.id] || ex.defaultChoice || 'A';
      const opt = ex.options.find((o) => o.key === chosenKey) || ex.options[0];
      return { ...opt, chosenKey };
    }
    return ex;
  }

  const openGuides = new Set();

  function renderTrainTab() {
    const deck = getSessionDeck(state.settings.dbWeight, !!state.settings.debReady);
    const recId = getRecommendedSessionId();
    if (!deck.some((s) => s.id === state.activeDay)) {
      state.activeDay = recId;
    }

    const debBtn = document.getElementById('deb-setup-toggle');
    debBtn.textContent = state.settings.debReady ? 'Double-End Bag: Ready ✓' : 'Double-End Bag: Not Set Up';
    debBtn.classList.toggle('active', !!state.settings.debReady);

    const lastWk = state.workoutHistory && state.workoutHistory[0];
    const recObj = deck.find((s) => s.id === recId) || deck[0];
    document.getElementById('rhythm-recommend-text').innerHTML = lastWk
      ? `Last done: <strong>${escapeHtml(lastWk.dayTitle)}</strong> (${lastWk.date}) &rarr; Next up: <strong>${recObj.short}</strong>.`
      : 'Suggested Thu–Fri–Sat lock-in: <strong>Big 3 Upper &rarr; Bag + Legs/Abs &rarr; Big 3 Upper or Cindy</strong> (rests elbows between upper days).';

    const tabsEl = document.getElementById('day-tabs');
    tabsEl.innerHTML = '';

    deck.forEach((sess) => {
      const btn = document.createElement('button');
      btn.className = 'day-tab';
      if (sess.id === state.activeDay) btn.classList.add('active');
      if (sess.id === recId) btn.classList.add('is-recommended');
      btn.innerHTML = `<span class="day-tab-short">${sess.short}</span><span class="day-tab-tag">${sess.tag}</span>`;
      btn.addEventListener('click', () => {
        state.activeDay = sess.id;
        saveState();
        renderTrainTab();
      });
      tabsEl.appendChild(btn);
    });

    const active = deck.find((d) => d.id === state.activeDay) || deck[0];
    const progress = ensureDayProgress(active.id);

    const badge = document.getElementById('day-type-badge');
    badge.textContent = active.type;
    badge.className = `badge-type ${active.badgeClass || ''}`.trim();
    document.getElementById('day-title').textContent = active.title;
    document.getElementById('day-subtitle').textContent = active.subtitle;

    const coachBtn = document.getElementById('open-coach-from-day');
    if (active.coachLink) {
      coachBtn.classList.remove('hidden');
      coachBtn.textContent = active.id === 'cindy' ? 'Open Cindy Counter' : 'Open Video Coach';
      coachBtn.onclick = () => {
        switchTab('coach');
        if (active.id === 'cindy') {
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

      const isRoundLabel = active.id === 'bag-legs' && ex.id === 'bl-bag';
      const setsHtml = Array.from({ length: spec.sets }, (_, idx) => {
        const key = `${ex.id}-${idx}`;
        const isDone = !!progress.sets[key];
        const label = isRoundLabel ? `Rd ${idx + 1}` : `Set ${idx + 1}`;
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
      const showRepsInput = active.id === 'upper' || active.id === 'cindy' || (active.id === 'bag-legs' && ex.id !== 'bl-bag');
      const guideKey = `${active.id}:${ex.id}`;
      const isGuideOpen = openGuides.has(guideKey);
      const guide = spec.guide;
      const ytUrl = guide && guide.ytQuery
        ? `https://www.youtube.com/results?search_query=${encodeURIComponent(guide.ytQuery)}`
        : '';

      const tutorialHtml = guide
        ? `<div class="tutorial-grid">
            <div class="tutorial-anim-box">
              ${renderFormAnimation(guide.anim)}
              <div class="tutorial-anim-caption">${guide.caption}</div>
            </div>
            <div class="tutorial-steps">
              <p><strong>Setup:</strong> ${guide.setup}</p>
              <p><strong>Move:</strong> ${guide.move}</p>
              <p class="tutorial-avoid"><strong>Avoid:</strong> ${guide.avoid}</p>
              <p><strong>Why:</strong> ${spec.note}</p>
              ${ytUrl ? `<a class="tutorial-yt-btn" href="${ytUrl}" target="_blank" rel="noopener noreferrer">&#9654; Watch Video Tutorial on YouTube &#8599;</a>` : ''}
            </div>
          </div>`
        : spec.note;

      card.innerHTML = `
        <div class="exercise-top">
          <div>
            <div class="exercise-title-row">
              <span class="slot-badge ${isChoice ? 'slot-choice' : 'slot-core'}">${isChoice ? 'CHOOSE ' + ex.options.map((o) => o.key).join('/') : 'CORE'}</span>
              <span class="exercise-name">${isChoice ? `${ex.slotName}: ${spec.name}` : spec.name}</span>
            </div>
            <div class="spec-strip">
              <span class="spec-chip"><strong>${spec.sets}</strong> ${isRoundLabel ? 'rds' : 'sets'}</span>
              <span class="spec-chip"><strong>${spec.reps}</strong></span>
              <span class="spec-chip">${spec.load}</span>
              <span class="spec-chip">Rest: ${spec.rest}</span>
            </div>
          </div>
          <button type="button" class="chip-btn form-guide-btn tip-toggle-btn">${isGuideOpen ? 'Hide Guide' : '&#9654; Form Guide'}</button>
        </div>
        ${choiceHtml}
        ${spec.breathe ? `<div class="breathe-box"><span class="breathe-tag">BREATHE</span><span>${spec.breathe}</span></div>` : ''}
        <div class="sets-row">
          ${setsHtml}
          ${showRepsInput ? `<input type="text" class="rep-input" data-rep-id="${ex.id}" value="${escapeHtml(savedReps)}" placeholder="Reps" title="Log reps (e.g. 10,10,9)" />` : ''}
        </div>
        <div class="exercise-tip ${isGuideOpen ? '' : 'hidden'}">${tutorialHtml}</div>
      `;

      card.querySelectorAll('.choice-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          progress.choices[ex.id] = btn.dataset.choiceKey;
          saveState();
          renderTrainTab();
        });
      });

      card.querySelectorAll('.set-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.setKey;
          progress.sets[k] = !progress.sets[k];
          saveState();
          renderTrainTab();
          if (progress.sets[k] && !isRoundLabel && active.id !== 'cardio') {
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
        const nowHidden = tipBox.classList.toggle('hidden');
        if (nowHidden) {
          openGuides.delete(guideKey);
          tipBtn.innerHTML = '&#9654; Form Guide';
        } else {
          openGuides.add(guideKey);
          tipBtn.textContent = 'Hide Guide';
        }
      });

      listEl.appendChild(card);
    });

    document.getElementById('day-notes').value = progress.notes || '';
  }

  document.getElementById('deb-setup-toggle').addEventListener('click', () => {
    state.settings.debReady = !state.settings.debReady;
    saveState();
    renderTrainTab();
    showToast(state.settings.debReady ? 'Double-End Bag enabled in Bag + Legs!' : 'Double-End Bag marked Not Set Up');
  });

  document.getElementById('day-notes').addEventListener('input', (e) => {
    ensureDayProgress(state.activeDay).notes = e.target.value;
    saveState();
  });

  document.getElementById('log-workout-btn').addEventListener('click', () => {
    const deck = getSessionDeck(state.settings.dbWeight, !!state.settings.debReady);
    const active = deck.find((d) => d.id === state.activeDay) || deck[0];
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
      sessionId: active.id,
      date: todayISO(),
      dayTitle: active.title,
      type: active.type,
      summary: `${doneSets}/${totalSets} sets checked${progress.notes ? ' • ' + progress.notes.slice(0, 60) : ''}`,
      exercises: exerciseDetails,
      notes: progress.notes || ''
    });

    progress.sets = {};
    state.activeDay = getRecommendedSessionId();
    saveState();
    renderTrainTab();
    renderCommandCenter();
    renderProgressTab();
    showToast(`Logged: ${active.short}! Next up auto-selected.`);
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
    const skinFaceMask = !!skin.faceMask;

    const winProtein = protein >= Math.round(proteinGoal * 0.8);
    const winWater = waterMl >= Math.round(waterGoalMl * 0.8);
    const winFruit = fruits.length >= fruitGoal;
    const winWorkout = workouts.length > 0;
    const wins = (winProtein ? 1 : 0) + (winWater ? 1 : 0) + (winFruit ? 1 : 0) + (winWorkout ? 1 : 0);
    const hasAnyData = protein > 0 || waterMl > 0 || fruits.length > 0 || workouts.length > 0 || cokeCount > 0 || supps.creatine || supps.d3k2 || skinAmDone > 0 || skinPmDone > 0 || skinFaceMask;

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
      skinFaceMask,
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

    const suppLine = `Skincare: <strong>AM ${sel.skinAmDone}/5 &bull; PM ${sel.skinPmDone}/4${sel.skinFaceMask ? ' &bull; Mask &#10003;' : ''}</strong> &bull; Creatine: <strong>${sel.supps.creatine ? 'Done' : 'No'}</strong> &bull; D3+K2: <strong>${sel.supps.d3k2 ? 'Done' : 'No'}</strong> &bull; Coke Zero: <strong>${sel.cokeCount}</strong>`;

    const gDay = garminCache.days && garminCache.days[historySelectedDate];
    let garminInspHtml = '';
    if (gDay) {
      const gParts = [];
      if (gDay.sleepSec) gParts.push(`Sleep: <strong>${formatDurationSec(gDay.sleepSec)}</strong>${gDay.sleepScore != null ? ` (Score ${gDay.sleepScore})` : ''}`);
      const bbVal = gDay.bodyBatteryHigh ?? gDay.bodyBatteryNow;
      if (bbVal != null) gParts.push(`Body Battery: <strong>${bbVal}/100</strong>`);
      if (gDay.hrvLastNight != null) gParts.push(`HRV: <strong>${gDay.hrvLastNight} ms</strong>`);
      if (gDay.rhr != null) gParts.push(`RHR: <strong>${gDay.rhr} bpm</strong>`);
      if (gDay.steps != null) gParts.push(`Steps: <strong>${Number(gDay.steps).toLocaleString()}</strong>`);
      if (gDay.activeKcal != null) gParts.push(`Active: <strong>${gDay.activeKcal} kcal</strong>`);
      if (gParts.length) {
        const evalRes = evaluateGarminReadiness(gDay);
        garminInspHtml = `
          <div class="inspector-garmin-strip">
            <span><strong>Garmin:</strong> ${gParts.join(' &bull; ')}</span>
            <span class="${evalRes.pillClass}">${evalRes.shortLabel}</span>
          </div>`;
      }
    }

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
      ${garminInspHtml}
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

  // ==================== LIVE GARMIN SYNC & READINESS ENGINE ====================
  let garminCache = loadGarminCache();
  let activeGarminView = Object.keys(garminCache.days || {}).length > 0 ? 'live' : 'peak';

  function loadGarminCache() {
    try {
      const raw = localStorage.getItem(GARMIN_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return { syncedAt: Number(parsed.syncedAt) || 0, days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {} };
        }
      }
    } catch {
      // ignore
    }
    return { syncedAt: 0, days: {} };
  }

  function saveGarminCache() {
    try {
      localStorage.setItem(GARMIN_CACHE_KEY, JSON.stringify(garminCache));
    } catch {
      // ignore
    }
  }

  function formatDurationSec(sec) {
    const s = Math.max(0, Number(sec) || 0);
    const h = Math.floor(s / 3600);
    const m = Math.round((s % 3600) / 60);
    return `${h}h ${String(m).padStart(2, '0')}m`;
  }

  function getLatestGarminEntry() {
    const days = garminCache.days || {};
    const today = todayISO();
    if (days[today]) return { date: today, data: days[today] };
    const sorted = Object.keys(days).sort();
    if (sorted.length === 0) return null;
    const latestDate = sorted[sorted.length - 1];
    return { date: latestDate, data: days[latestDate] };
  }

  function evaluateGarminReadiness(g) {
    const sleepHrs = g.sleepSec ? g.sleepSec / 3600 : null;
    const sleepScore = g.sleepScore ?? null;
    const bb = g.bodyBatteryHigh ?? g.bodyBatteryNow ?? null;
    const rhrDelta = g.rhr != null && g.rhr7dAvg != null ? g.rhr - g.rhr7dAvg : null;
    const hrvStatus = (g.hrvStatus || '').toUpperCase();
    const steps = Number(g.steps || 0);
    const kcal = Number(g.activeKcal || 0);

    // Count how many recovery signals we have
    let score = 0;
    let signals = 0;

    if (sleepScore != null) {
      signals++;
      score += sleepScore >= 78 ? 2 : sleepScore >= 60 ? 1 : 0;
    } else if (sleepHrs != null) {
      signals++;
      score += sleepHrs >= 7.5 ? 2 : sleepHrs >= 6.2 ? 1 : 0;
    }

    if (bb != null) {
      signals++;
      score += bb >= 75 ? 2 : bb >= 50 ? 1 : 0;
    }

    if (hrvStatus) {
      if (hrvStatus.includes('BALANCED')) {
        signals++;
        score += 2;
      } else if (hrvStatus.includes('UNBALANCED') || hrvStatus.includes('LOW') || hrvStatus.includes('POOR')) {
        signals++;
        score += 0;
      }
    }

    if (rhrDelta != null) {
      signals++;
      score += rhrDelta <= 1 ? 2 : rhrDelta <= 4 ? 1 : 0;
    }

    const avg = signals > 0 ? score / signals : -1;
    let tier = 'calibrating';
    if (avg >= 1.5) tier = 'peak';
    else if (avg >= 0.85) tier = 'normal';
    else if (avg >= 0) tier = 'low';

    const waterNeed = kcal >= 550 || steps >= 9500 ? '3.0 L' : '2.5 L';
    const stepAdvice =
      steps >= 9000
        ? `Steps are already strong (${steps.toLocaleString()}) — great baseline fat burn today.`
        : steps > 0
          ? `Steps at ${steps.toLocaleString()} so far — a brisk 30m outdoor nasal-breathing walk easily tops up daily fat loss.`
          : 'Wear the watch all day to track NEAT steps & active burn automatically.';

    if (tier === 'peak') {
      return {
        tier,
        shortLabel: 'GREEN LIGHT',
        pillClass: 'pill pill-emerald',
        verdict: 'GREEN LIGHT — PUSH PRs',
        advice: [
          '<strong>Strength / Cindy:</strong> Recovery looks strong — push for +1–2 clean reps on Pull-Ups, Feet-Elevated Push-Ups, or aim for a new 20m Cindy PB.',
          `<strong>Boxing &amp; Activity:</strong> Green light for 5–6 sharp heavy bag rounds. ${stepAdvice}`,
          `<strong>Fuel &amp; Hydration:</strong> Target <strong>145 g protein + ${waterNeed} water</strong> + 5 g Creatine + D3/K2.`
        ]
      };
    }

    if (tier === 'normal') {
      return {
        tier,
        shortLabel: 'STEADY DAY',
        pillClass: 'pill pill-gold',
        verdict: 'STEADY DAY — SMART VOLUME',
        advice: [
          '<strong>Strength:</strong> Hit your core Pull-Ups, Push-Ups &amp; Hammer Curls cleanly (leave 1–2 reps in reserve) instead of grinding ugly reps.',
          `<strong>Boxing &amp; Activity:</strong> Keep heavy bag at crisp 70% technique pace or choose the Brisk Outdoor Walk. ${stepAdvice}`,
          `<strong>Fuel &amp; Cravings:</strong> Sub-optimal sleep mildly bumps sweet cravings — hit <strong>145 g protein + ${waterNeed} water</strong> and lean on Whey 360 tonight.`
        ]
      };
    }

    if (tier === 'low') {
      return {
        tier,
        shortLabel: 'RECOVERY DAY',
        pillClass: 'pill pill-red',
        verdict: 'RECOVERY OVERRIDE — PROTECT JOINTS',
        advice: [
          '<strong>Train Adjustment:</strong> Low sleep / recovery spikes elbow &amp; shoulder tendon strain — skip Cindy &amp; max-power bag rounds today. Opt for a <strong>30–40m brisk walk</strong> or light shadowboxing.',
          '<strong>Sleep Reset:</strong> Cut Coke Zero / caffeine after <strong>2:00 PM</strong> and aim for lights out 30–45m earlier tonight so Body Battery rebounds.',
          `<strong>Fuel Anchor:</strong> Still nail <strong>145 g protein + ${waterNeed} water + 5 g Creatine</strong> (creatine specifically blunts fatigue on low-sleep days).`
        ]
      };
    }

    return {
      tier: 'calibrating',
      shortLabel: 'CALIBRATING',
      pillClass: 'pill pill-purple',
      verdict: 'WATCH CONNECTED — CALIBRATING BASELINE',
      advice: [
        '<strong>Nightly Wear:</strong> Sleep in your Garmin tonight to unlock Sleep Score, Body Battery recharge, and start your ~3-week HRV baseline.',
        `<strong>Today’s Activity:</strong> ${stepAdvice}`,
        `<strong>Fuel Anchor:</strong> Stick to <strong>145 g protein + ${waterNeed} water + 5 g Creatine + D3/K2</strong>.`
      ]
    };
  }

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
        '<strong>Strength / Cindy:</strong> Nervous system is fully recharged — push for +1–2 reps on Pull-Ups &amp; Push-Ups or aim for a new Cindy PB.',
        '<strong>Boxing &amp; Cardio:</strong> Ready for 5–6 crisp heavy bag rounds or a strong Bag + Legs session.',
        '<strong>Fuel &amp; Water:</strong> Higher active burn (680 kcal) — bump water to <strong>3.0 L</strong> and keep sweets timed right around training.'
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
        '<strong>Strength:</strong> Hit your core lifts cleanly (Pull-Ups, Push-Ups, Hammer Curls), leaving 1–2 reps in the tank.',
        '<strong>Boxing &amp; Cardio:</strong> Prioritize smooth heavy bag rhythm or swap to an easy 35m brisk outdoor walk.',
        '<strong>Craving Guard:</strong> Sub-7h sleep mildly raises hunger hormones — lean on Whey 360 + Greek yogurt tonight to stay lean.'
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
        '<strong>Train Adjustment:</strong> Skip Cindy &amp; heavy bag power rounds today — fatigue + low HRV spikes elbow/shoulder tendonitis risk. Swap to a 35m brisk walk.',
        '<strong>Caffeine Cutoff:</strong> Cut Coke Zero after <strong>2:00 PM</strong> today so tonight’s deep sleep rebounds back above 80.',
        '<strong>Fuel Anchor:</strong> Still hit <strong>145 g protein + 2.5 L water + 5g Creatine</strong> (creatine specifically helps strength &amp; focus on low-sleep days!).'
      ]
    }
  };

  function renderGarminCard(viewKey = activeGarminView) {
    activeGarminView = viewKey;
    const latest = getLatestGarminEntry();
    const hasLive = !!latest;
    const badgeEl = document.getElementById('garmin-mode-badge');
    const metaEl = document.getElementById('garmin-sync-meta');
    const subVerdictEl = document.getElementById('g-verdict-sub');

    // Update Train tab compact strip whenever live data exists
    const trainStrip = document.getElementById('train-garmin-strip');
    if (hasLive) {
      const ev = evaluateGarminReadiness(latest.data);
      const parts = [];
      if (latest.data.sleepSec) parts.push(`Sleep ${formatDurationSec(latest.data.sleepSec)}`);
      const bb = latest.data.bodyBatteryNow ?? latest.data.bodyBatteryHigh;
      if (bb != null) parts.push(`BB ${bb}/100`);
      if (latest.data.steps != null) parts.push(`${Number(latest.data.steps).toLocaleString()} steps`);
      document.getElementById('train-garmin-pill').textContent = `GARMIN • ${ev.shortLabel}`;
      document.getElementById('train-garmin-pill').className = ev.pillClass;
      document.getElementById('train-garmin-text').textContent = `${latest.date === todayISO() ? 'Today' : latest.date}: ${parts.join(' • ') || 'Connected'}`;
      trainStrip.classList.remove('hidden');
    } else {
      trainStrip.classList.add('hidden');
    }

    document.querySelectorAll('[data-garmin-demo]').forEach((b) => {
      b.classList.toggle('active', b.dataset.garminDemo === viewKey);
    });

    if (viewKey === 'live' && hasLive) {
      const g = latest.data;
      const ev = evaluateGarminReadiness(g);
      const isToday = latest.date === todayISO();
      badgeEl.textContent = `GARMIN LIVE SYNC • ${isToday ? 'TODAY' : latest.date}`;
      badgeEl.className = 'badge-type badge-emerald';

      const syncTime = garminCache.syncedAt
        ? new Date(garminCache.syncedAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
        : 'Saved locally';
      metaEl.textContent = `Last synced: ${syncTime} • Auto-syncs 4×/day via GitHub Actions`;

      // Sleep tile
      document.getElementById('g-sleep').textContent = g.sleepSec ? formatDurationSec(g.sleepSec) : '—';
      const sleepSubs = [];
      if (g.sleepScore != null) sleepSubs.push(`Score ${g.sleepScore}`);
      if (g.deepSec) sleepSubs.push(`${formatDurationSec(g.deepSec)} Deep`);
      if (g.remSec) sleepSubs.push(`${formatDurationSec(g.remSec)} REM`);
      document.getElementById('g-sleep-sub').textContent = sleepSubs.join(' • ') || 'Wear overnight to track';

      // Body Battery tile
      const bbMain = g.bodyBatteryNow ?? g.bodyBatteryHigh;
      document.getElementById('g-battery').textContent = bbMain != null ? `${bbMain} / 100` : '—';
      const bbSubs = [];
      if (g.bodyBatteryHigh != null && g.bodyBatteryNow != null && g.bodyBatteryHigh !== g.bodyBatteryNow) {
        bbSubs.push(`Peak ${g.bodyBatteryHigh}`);
      }
      if (g.bodyBatteryCharged != null) bbSubs.push(`+${g.bodyBatteryCharged} recharged`);
      if (g.bodyBatteryLow != null) bbSubs.push(`Low ${g.bodyBatteryLow}`);
      document.getElementById('g-battery-sub').textContent = bbSubs.join(' • ') || 'Updates throughout the day';

      // HRV tile
      document.getElementById('g-hrv').textContent = g.hrvLastNight != null ? `${g.hrvLastNight} ms` : 'Calibrating';
      const hrvSubs = [];
      if (g.hrvStatus) hrvSubs.push(g.hrvStatus.charAt(0) + g.hrvStatus.slice(1).toLowerCase());
      if (g.hrvBaseLow != null && g.hrvBaseHigh != null) hrvSubs.push(`base ${g.hrvBaseLow}–${g.hrvBaseHigh}`);
      else if (g.hrvWeeklyAvg != null) hrvSubs.push(`7d avg ${g.hrvWeeklyAvg} ms`);
      document.getElementById('g-hrv-sub').textContent = hrvSubs.join(' • ') || 'Needs ~19 nights for baseline';

      // Resting HR tile
      document.getElementById('g-rhr').textContent = g.rhr != null ? `${g.rhr} bpm` : '—';
      if (g.rhr != null && g.rhr7dAvg != null) {
        const diff = g.rhr - g.rhr7dAvg;
        document.getElementById('g-rhr-sub').textContent = `${diff > 0 ? '+' : ''}${diff} bpm vs 7d avg (${g.rhr7dAvg})`;
      } else {
        document.getElementById('g-rhr-sub').textContent = '7-day baseline building';
      }

      // Active Burn & Steps tile
      document.getElementById('g-burn').textContent = g.activeKcal != null ? `${g.activeKcal} kcal` : (g.steps != null ? `${Number(g.steps).toLocaleString()} steps` : '—');
      const burnSubs = [];
      if (g.steps != null) burnSubs.push(`${Number(g.steps).toLocaleString()} steps`);
      if (Array.isArray(g.activities) && g.activities.length) burnSubs.push(g.activities.slice(0, 2).join(', '));
      else if (g.stressAvg != null) burnSubs.push(`Stress ${g.stressAvg}`);
      document.getElementById('g-burn-sub').textContent = burnSubs.join(' • ') || 'Daily movement & workouts';

      const pill = document.getElementById('g-verdict-pill');
      pill.textContent = ev.verdict;
      pill.className = ev.pillClass;
      subVerdictEl.textContent = `Calculated live from your ${isToday ? "today's" : latest.date} Garmin data`;
      document.getElementById('g-advice-list').innerHTML = ev.advice.map((line) => `<li>${line}</li>`).join('');
      return;
    }

    // Fallback: Demo simulation view
    const demoKey = GARMIN_DEMOS[viewKey] ? viewKey : 'peak';
    const d = GARMIN_DEMOS[demoKey];
    badgeEl.textContent = hasLive ? 'GARMIN SIMULATOR PREVIEW' : 'GARMIN SYNC • READY TO CONNECT (SAMPLE)';
    badgeEl.className = 'badge-type badge-amber';
    metaEl.textContent = hasLive
      ? 'Viewing sample scenario — tap "Live" to jump back to your real watch data.'
      : 'Add GARMIN_EMAIL, GARMIN_PASSWORD & SYNC_PIN in GitHub Secrets to auto-sync 4×/day, or tap + Log Morning.';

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
    subVerdictEl.textContent = 'Sample preview — auto-updates from your real watch once synced';
    document.getElementById('g-advice-list').innerHTML = d.advice.map((line) => `<li>${line}</li>`).join('');
  }

  async function fetchGarminCloud(silent = false) {
    const pin = getSyncPin();
    if (!canUseCloudSync() || !pin) {
      if (!silent) showToast('Enter your Sync PIN first (top right button)');
      return false;
    }
    try {
      const res = await fetch(GARMIN_ENDPOINT, {
        method: 'GET',
        headers: { 'X-Sync-Pin': pin },
        cache: 'no-store'
      });
      if (!res.ok) {
        if (!silent) showToast('Garmin sync endpoint unavailable (check Sync PIN)');
        return false;
      }
      const data = await res.json();
      if (data && data.exists && data.days && Object.keys(data.days).length > 0) {
        garminCache = {
          syncedAt: Number(data.syncedAt) || Date.now(),
          days: { ...(garminCache.days || {}), ...data.days }
        };
        saveGarminCache();
        activeGarminView = 'live';
        renderGarminCard('live');
        renderHistoryExplorer();
        if (!silent) showToast(`Synced ${Object.keys(data.days).length} day(s) of Garmin data!`);
        return true;
      }
      if (!silent) showToast('No Garmin data in cloud yet — run GitHub Action or tap + Log Morning');
      return false;
    } catch {
      if (!silent) showToast('Offline — showing cached Garmin data');
      return false;
    }
  }

  async function pushGarminDay(dateStr, entry) {
    garminCache.days = garminCache.days || {};
    garminCache.days[dateStr] = { ...(garminCache.days[dateStr] || {}), ...entry };
    garminCache.syncedAt = Date.now();
    saveGarminCache();
    activeGarminView = 'live';
    renderGarminCard('live');
    renderHistoryExplorer();

    const pin = getSyncPin();
    if (canUseCloudSync() && pin) {
      try {
        await fetch(GARMIN_ENDPOINT, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'X-Sync-Pin': pin },
          body: JSON.stringify({ syncedAt: garminCache.syncedAt, days: { [dateStr]: garminCache.days[dateStr] } })
        });
      } catch {
        // cached locally
      }
    }
  }

  document.querySelectorAll('[data-garmin-demo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.garminDemo;
      if (target === 'live' && !getLatestGarminEntry()) {
        showToast('No live Garmin data yet — run GitHub Sync or tap + Log Morning');
        return;
      }
      renderGarminCard(target);
    });
  });

  document.getElementById('garmin-refresh-btn').addEventListener('click', () => {
    fetchGarminCloud(false);
  });

  document.getElementById('garmin-manual-toggle').addEventListener('click', () => {
    const form = document.getElementById('garmin-manual-form');
    const isNowOpen = !form.classList.toggle('hidden');
    if (isNowOpen) {
      const dt = todayISO();
      document.getElementById('gm-date').value = dt;
      const cur = (garminCache.days && garminCache.days[dt]) || {};
      document.getElementById('gm-sleep-hrs').value = cur.sleepSec ? (cur.sleepSec / 3600).toFixed(1) : '';
      document.getElementById('gm-sleep-score').value = cur.sleepScore ?? '';
      document.getElementById('gm-bb').value = cur.bodyBatteryHigh ?? cur.bodyBatteryNow ?? '';
      document.getElementById('gm-hrv').value = cur.hrvLastNight ?? '';
      document.getElementById('gm-rhr').value = cur.rhr ?? '';
      document.getElementById('gm-steps').value = cur.steps ?? '';
      document.getElementById('gm-kcal').value = cur.activeKcal ?? '';
    }
  });

  document.getElementById('garmin-manual-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const dt = document.getElementById('gm-date').value || todayISO();
    const entry = { source: 'manual' };
    const sleepHrs = Number(document.getElementById('gm-sleep-hrs').value);
    const sleepScore = document.getElementById('gm-sleep-score').value;
    const bb = document.getElementById('gm-bb').value;
    const hrv = document.getElementById('gm-hrv').value;
    const rhr = document.getElementById('gm-rhr').value;
    const steps = document.getElementById('gm-steps').value;
    const kcal = document.getElementById('gm-kcal').value;

    if (sleepHrs > 0) entry.sleepSec = Math.round(sleepHrs * 3600);
    if (sleepScore !== '') entry.sleepScore = Number(sleepScore);
    if (bb !== '') {
      entry.bodyBatteryHigh = Number(bb);
      entry.bodyBatteryNow = Number(bb);
    }
    if (hrv !== '') entry.hrvLastNight = Number(hrv);
    if (rhr !== '') entry.rhr = Number(rhr);
    if (steps !== '') entry.steps = Number(steps);
    if (kcal !== '') entry.activeKcal = Number(kcal);

    if (Object.keys(entry).length <= 1) {
      showToast('Enter at least one Garmin metric first');
      return;
    }
    await pushGarminDay(dt, entry);
    document.getElementById('garmin-manual-form').classList.add('hidden');
    showToast(`Saved Garmin morning stats (${dt})!`);
  });

  document.getElementById('train-garmin-open').addEventListener('click', () => {
    switchTab('progress');
    document.getElementById('garmin-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    fetchGarminCloud(true);
    if (ok) closeSyncModal();
  });

  document.getElementById('sync-pull-btn').addEventListener('click', async () => {
    const pin = document.getElementById('sync-pin-input').value.trim();
    if (pin) setSyncPin(pin);
    const ok = await pullFromCloud(false, true);
    fetchGarminCloud(true);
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
      fetchGarminCloud(true);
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
  renderGarminCard(activeGarminView);
  renderAll();
  if (canUseCloudSync() && getSyncPin()) {
    pullFromCloud(true, false);
    fetchGarminCloud(true);
  } else {
    setSyncBadge('', canUseCloudSync() ? 'Setup Sync' : 'Sync: Local');
  }
})();
