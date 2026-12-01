import { useId } from 'react'

/*
  Hand-drawn style SVG illustrations of Kerala homes.
  Used wherever a real photo has not been added yet.
  Variants: traditional · nalukettu · contemporary · heritage · villa · cottage
*/

const C = {
  // palette drawn from the Findland logo: forest green #0C2D1A, gold #C49A55, ivory #EFEDE0
  hillFar: '#D4DDCD',
  hillNear: '#B3C4AE',
  ground: '#C5D3BF',
  leaf: '#2F5B3F',
  leafDark: '#0C2D1A',
  leafSoft: '#5F8066',
  trunk: '#6B5A45',
  wall: '#F6F3E8',
  wallShade: '#E4DDCB',
  clay: '#B48B50',
  clayDark: '#866438',
  roofGrey: '#1E3B2A',
  roofGreyDark: '#0C2D1A',
  charcoal: '#0C2D1A',
  wood: '#4E3B28',
  woodDark: '#37291C',
  glass: '#A8B9AC',
  glow: '#E4C88C',
  laterite: '#BE9270',
  lateriteDark: '#9A7056',
  path: '#EAE3D2',
  water: '#C6D5CB',
}

/* ── Nature ─────────────────────────────────────────────── */

const FROND = 'M0 0 C 22 -16, 56 -12, 80 10 C 52 -1, 24 -2, 0 0 Z'

function Palm({ x, y, h = 200, lean = 12, s = 1, tone = C.leaf }) {
  const tx = x + lean
  const ty = y - h
  const angles = [-52, -20, 10, 36]
  return (
    <g>
      <path
        d={`M${x - 3.5 * s} ${y} Q${x + lean * 0.2} ${y - h * 0.55} ${tx - 1.6 * s} ${ty} L${tx + 1.6 * s} ${ty} Q${x + lean * 0.2 + 6 * s} ${y - h * 0.55} ${x + 3.5 * s} ${y} Z`}
        fill={C.trunk}
      />
      {angles.map((a) => (
        <path key={`r${a}`} d={FROND} fill={tone} transform={`translate(${tx} ${ty}) rotate(${a}) scale(${s})`} />
      ))}
      {angles.map((a) => (
        <path key={`l${a}`} d={FROND} fill={tone} transform={`translate(${tx} ${ty}) scale(-1 1) rotate(${a}) scale(${s})`} />
      ))}
      <path d={FROND} fill={tone} transform={`translate(${tx} ${ty}) rotate(-96) scale(${s * 0.7})`} />
      <circle cx={tx} cy={ty + 4 * s} r={4.5 * s} fill={C.trunk} />
    </g>
  )
}

function Bush({ x, y, r = 24, tone = C.leaf }) {
  return (
    <g fill={tone}>
      <circle cx={x - r * 0.85} cy={y - r * 0.45} r={r * 0.72} />
      <circle cx={x + r * 0.85} cy={y - r * 0.42} r={r * 0.68} />
      <circle cx={x} cy={y - r * 0.75} r={r} />
    </g>
  )
}

function Tree({ x, y, s = 1 }) {
  return (
    <g>
      <rect x={x - 4 * s} y={y - 90 * s} width={8 * s} height={90 * s} fill={C.trunk} />
      <g fill={C.leaf}>
        <circle cx={x} cy={y - 120 * s} r={42 * s} />
        <circle cx={x - 36 * s} cy={y - 96 * s} r={30 * s} />
        <circle cx={x + 36 * s} cy={y - 100 * s} r={32 * s} />
      </g>
      <circle cx={x + 14 * s} cy={y - 136 * s} r={22 * s} fill={C.leafSoft} opacity="0.55" />
    </g>
  )
}

function Topiary({ x, y }) {
  return (
    <g>
      <path d={`M${x} ${y} L${x} ${y - 40} M${x} ${y - 22} L${x - 18} ${y - 34} M${x} ${y - 30} L${x + 16} ${y - 46}`} stroke={C.trunk} strokeWidth="3" fill="none" />
      <g fill={C.leafDark}>
        <ellipse cx={x} cy={y - 50} rx={22} ry={11} />
        <ellipse cx={x - 22} cy={y - 38} rx={15} ry={8} />
        <ellipse cx={x + 20} cy={y - 54} rx={13} ry={7} />
      </g>
    </g>
  )
}

/* ── Architecture ───────────────────────────────────────── */

function HipRoof({ x, y, w, h, ov = 24, color = C.clay, dark = C.clayDark, gables = [], lines = 4 }) {
  const inset = h * 1.15
  const l0 = x - ov
  const r0 = x + w + ov
  const l1 = x + inset
  const r1 = x + w - inset
  const courses = Array.from({ length: lines }, (_, i) => (i + 1) / (lines + 1))
  return (
    <g>
      <polygon points={`${l0},${y} ${r0},${y} ${r1},${y - h} ${l1},${y - h}`} fill={color} />
      {courses.map((t) => (
        <line
          key={t}
          x1={l0 + (l1 - l0) * t}
          x2={r0 + (r1 - r0) * t}
          y1={y - h * t}
          y2={y - h * t}
          stroke={dark}
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      ))}
      <line x1={l1} x2={r1} y1={y - h} y2={y - h} stroke={dark} strokeWidth="3" strokeLinecap="round" />
      <polygon points={`${l0},${y} ${r0},${y} ${r0 - 4},${y + 6} ${l0 + 4},${y + 6}`} fill={dark} />
      {gables.map((cx) => {
        const gw = h * 0.55
        const gh = h * 0.34
        const base = y - h * 0.42
        const apex = y - h - gh
        const innerApex = y - h - gh * 0.3
        const iw = gw * 0.62
        return (
          <g key={cx}>
            <polygon points={`${cx - gw},${base} ${cx + gw},${base} ${cx},${apex}`} fill={color} />
            <polyline points={`${cx - gw},${base} ${cx},${apex} ${cx + gw},${base}`} fill="none" stroke={dark} strokeWidth="2.5" />
            <polygon points={`${cx - iw},${base} ${cx + iw},${base} ${cx},${innerApex}`} fill={C.wood} />
            {[-2, -1, 0, 1, 2].map((i) => (
              <line
                key={i}
                x1={cx + i * iw * 0.3}
                x2={cx + i * iw * 0.3}
                y1={base}
                y2={base - (base - innerApex) * (1 - Math.abs(i) * 0.34) * 0.85}
                stroke={C.woodDark}
                strokeWidth="1.5"
              />
            ))}
          </g>
        )
      })}
    </g>
  )
}

function WoodWindow({ x, y, w = 40, h = 34, lit = true }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={C.wood} />
      <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} fill={lit ? C.glow : C.wallShade} opacity={lit ? 0.9 : 1} />
      <line x1={x + w / 2} x2={x + w / 2} y1={y + 4} y2={y + h - 4} stroke={C.wood} strokeWidth="2" />
      <line x1={x + 4} x2={x + w - 4} y1={y + h / 2} y2={y + h / 2} stroke={C.wood} strokeWidth="1.5" />
    </g>
  )
}

function Door({ x, y, w = 44, h = 58 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={C.wood} />
      <line x1={x + w / 2} x2={x + w / 2} y1={y} y2={y + h} stroke={C.woodDark} strokeWidth="2" />
      <rect x={x + 5} y={y + 6} width={w / 2 - 9} height={h / 2 - 9} fill="none" stroke={C.woodDark} strokeWidth="1.2" />
      <rect x={x + w / 2 + 4} y={y + 6} width={w / 2 - 9} height={h / 2 - 9} fill="none" stroke={C.woodDark} strokeWidth="1.2" />
    </g>
  )
}

function Pillars({ xs, y, h, w = 8 }) {
  return (
    <g fill={C.wood}>
      {xs.map((px) => (
        <g key={px}>
          <rect x={px} y={y} width={w} height={h} />
          <rect x={px - 2} y={y + h - 6} width={w + 4} height={6} fill={C.lateriteDark} />
        </g>
      ))}
    </g>
  )
}

/* The classic single-storey Kerala home with veranda (also reused, scaled, in the cottage scene). */
function TraditionalHouse() {
  return (
    <g>
      <rect x="188" y="452" width="424" height="22" fill={C.laterite} />
      <rect x="188" y="452" width="424" height="3" fill={C.lateriteDark} />
      <rect x="204" y="374" width="392" height="80" fill={C.wallShade} />
      <rect x="224" y="386" width="352" height="66" fill={C.wall} />
      <WoodWindow x={256} y={402} w={44} h={36} />
      <WoodWindow x={500} y={402} w={44} h={36} />
      <Door x={378} y={396} />
      <rect x="212" y="432" width="110" height="5" fill={C.wood} />
      <rect x="478" y="432" width="110" height="5" fill={C.wood} />
      <Pillars xs={[212, 316, 476, 580]} y={380} h={74} />
      <circle cx="334" cy="394" r="4" fill={C.glow} />
      <circle cx="466" cy="394" r="4" fill={C.glow} />
      <HipRoof x={204} y={382} w={392} h={112} ov={38} gables={[400]} />
      <rect x="372" y="474" width="56" height="6" fill={C.lateriteDark} />
      <rect x="364" y="480" width="72" height="6" fill={C.laterite} />
    </g>
  )
}

/* ── Scenes ─────────────────────────────────────────────── */

function Traditional() {
  return (
    <>
      <Palm x={64} y={474} h={190} lean={-8} s={1} tone={C.leafSoft} />
      <Palm x={112} y={470} h={250} lean={14} s={1.1} />
      <Palm x={690} y={466} h={270} lean={-18} s={1.15} />
      <Palm x={738} y={470} h={200} lean={10} s={0.95} tone={C.leafSoft} />
      <TraditionalHouse />
      <polygon points="364,486 436,486 540,600 260,600" fill={C.path} />
      <Bush x={168} y={480} r={28} />
      <Bush x={252} y={484} r={18} tone={C.leafSoft} />
      <Bush x={556} y={486} r={20} tone={C.leafSoft} />
      <Bush x={642} y={480} r={32} />
      <Palm x={790} y={620} h={360} lean={-40} s={1.5} tone={C.leafDark} />
    </>
  )
}

function Nalukettu() {
  return (
    <>
      <Palm x={330} y={440} h={300} lean={6} s={1.05} tone={C.leafSoft} />
      <Palm x={520} y={440} h={280} lean={-10} s={1} tone={C.leafSoft} />
      <Palm x={66} y={470} h={240} lean={10} s={1.1} />
      <Palm x={742} y={468} h={260} lean={-14} s={1.1} />
      <rect x="104" y="452" width="592" height="22" fill={C.laterite} />
      <rect x="104" y="452" width="592" height="3" fill={C.lateriteDark} />
      <rect x="120" y="380" width="560" height="74" fill={C.wallShade} />
      <rect x="140" y="390" width="520" height="62" fill={C.wall} />
      <WoodWindow x={168} y={404} w={40} h={32} />
      <WoodWindow x={280} y={404} w={40} h={32} />
      <WoodWindow x={476} y={404} w={40} h={32} />
      <WoodWindow x={588} y={404} w={40} h={32} />
      <Door x={378} y={398} h={56} />
      <Pillars xs={[128, 240, 352, 440, 552, 664]} y={386} h={68} />
      <HipRoof x={120} y={388} w={560} h={104} ov={36} gables={[268, 532]} />
      <rect x="370" y="474" width="60" height="6" fill={C.lateriteDark} />
      <polygon points="362,480 438,480 560,600 240,600" fill={C.path} />
      {/* well */}
      <g>
        <line x1="624" y1="506" x2="624" y2="470" stroke={C.wood} strokeWidth="4" />
        <line x1="666" y1="506" x2="666" y2="470" stroke={C.wood} strokeWidth="4" />
        <polygon points="612,474 678,474 645,452" fill={C.clay} />
        <rect x="616" y="504" width="58" height="30" fill={C.laterite} />
        <ellipse cx="645" cy="504" rx="29" ry="6" fill={C.lateriteDark} />
      </g>
      <Bush x={150} y={486} r={30} />
      <Bush x={220} y={500} r={18} tone={C.leafSoft} />
      <Bush x={720} y={496} r={26} />
    </>
  )
}

function Contemporary() {
  return (
    <>
      <Palm x={88} y={470} h={230} lean={10} s={1.05} />
      <Palm x={700} y={466} h={262} lean={-12} s={1.1} />
      <Palm x={746} y={470} h={196} lean={8} s={0.9} tone={C.leafSoft} />
      <rect x="0" y="470" width="800" height="130" fill={C.path} />
      {[520, 560].map((yy) => (
        <line key={yy} x1="0" x2="800" y1={yy} y2={yy} stroke={C.wallShade} strokeWidth="2" />
      ))}
      {/* upper floor */}
      <rect x="210" y="318" width="290" height="70" fill={C.wall} />
      <rect x="236" y="332" width="122" height="44" fill={C.glass} />
      <rect x="236" y="332" width="122" height="44" fill={C.glow} opacity="0.25" />
      <line x1="297" x2="297" y1="332" y2="376" stroke={C.charcoal} strokeWidth="2" />
      <rect x="396" y="334" width="76" height="34" fill={C.glass} />
      <HipRoof x={210} y={322} w={290} h={58} ov={30} color={C.roofGrey} dark={C.roofGreyDark} lines={3} />
      {/* ground floor */}
      <rect x="150" y="392" width="360" height="78" fill={C.wall} />
      <rect x="176" y="404" width="152" height="66" fill={C.glass} />
      <rect x="176" y="404" width="152" height="66" fill={C.glow} opacity="0.32" />
      {[214, 252, 290].map((lx) => (
        <line key={lx} x1={lx} x2={lx} y1="404" y2="470" stroke={C.charcoal} strokeWidth="2" />
      ))}
      <rect x="344" y="404" width="146" height="66" fill={C.wood} />
      {Array.from({ length: 15 }, (_, i) => 352 + i * 9).map((lx) => (
        <line key={lx} x1={lx} x2={lx} y1="404" y2="470" stroke={C.woodDark} strokeWidth="1.2" />
      ))}
      <rect x="134" y="384" width="394" height="10" fill={C.charcoal} />
      {/* annexe */}
      <rect x="530" y="408" width="142" height="62" fill={C.wall} />
      <rect x="548" y="420" width="106" height="50" fill={C.wood} />
      {Array.from({ length: 7 }, (_, i) => 426 + i * 7).map((ly) => (
        <line key={ly} x1="548" x2="654" y1={ly} y2={ly} stroke={C.woodDark} strokeWidth="1.2" />
      ))}
      <HipRoof x={530} y={412} w={142} h={42} ov={18} color={C.roofGrey} dark={C.roofGreyDark} lines={2} />
      {/* garden */}
      <rect x="60" y="506" width="290" height="34" rx="4" fill={C.ground} />
      <Topiary x={118} y={526} />
      <Topiary x={290} y={524} />
      <Bush x={200} y={530} r={16} />
      <Bush x={112} y={474} r={22} />
      <Bush x={706} y={478} r={26} />
    </>
  )
}

function Heritage() {
  return (
    <>
      <Tree x={110} y={476} s={1.15} />
      <Palm x={720} y={468} h={268} lean={-12} s={1.1} />
      <Palm x={180} y={468} h={240} lean={14} s={1} tone={C.leafSoft} />
      {/* laterite house */}
      <rect x="210" y="368" width="270" height="104" fill={C.laterite} />
      {Array.from({ length: 10 }, (_, i) => 378 + i * 10).map((ly) => (
        <line key={ly} x1="210" x2="480" y1={ly} y2={ly} stroke={C.lateriteDark} strokeOpacity="0.45" strokeWidth="1" />
      ))}
      {[240, 404].map((wx) => (
        <g key={wx}>
          <path d={`M${wx} 452 V404 a23 23 0 0 1 46 0 V452 Z`} fill={C.wood} />
          <path d={`M${wx + 5} 452 V406 a18 18 0 0 1 36 0 V452 Z`} fill={C.glow} opacity="0.85" />
          <line x1={wx + 23} x2={wx + 23} y1="388" y2="452" stroke={C.wood} strokeWidth="2" />
        </g>
      ))}
      <Door x={320} y={398} w={50} h={74} />
      <HipRoof x={210} y={372} w={270} h={92} ov={30} gables={[345]} />
      {/* pergola */}
      <rect x="480" y="378" width="220" height="8" fill={C.charcoal} />
      {[506, 566, 626, 686].map((px) => (
        <rect key={px} x={px} y="386" width="6" height="86" fill={C.charcoal} />
      ))}
      <g fill={C.leaf}>
        {[490, 520, 552, 584, 616, 648, 680, 706].map((cx, i) => (
          <circle key={cx} cx={cx} cy={372 + (i % 2) * 4} r={14 + (i % 3) * 3} />
        ))}
      </g>
      <g stroke={C.leaf} strokeWidth="3" strokeLinecap="round">
        <line x1="528" y1="386" x2="530" y2="414" />
        <line x1="598" y1="386" x2="596" y2="426" />
        <line x1="660" y1="386" x2="662" y2="408" />
      </g>
      {/* low compound wall */}
      <rect x="0" y="490" width="350" height="26" fill={C.wallShade} />
      <rect x="450" y="490" width="350" height="26" fill={C.wallShade} />
      <rect x="0" y="486" width="350" height="6" fill={C.charcoal} />
      <rect x="450" y="486" width="350" height="6" fill={C.charcoal} />
      <polygon points="350,492 450,492 520,600 280,600" fill={C.path} />
      <Bush x={60} y={490} r={22} />
      <Bush x={760} y={490} r={24} />
    </>
  )
}

function Villa() {
  return (
    <>
      <Palm x={84} y={470} h={260} lean={12} s={1.1} />
      <Palm x={718} y={466} h={280} lean={-16} s={1.15} />
      <Palm x={40} y={474} h={190} lean={-6} s={0.95} tone={C.leafSoft} />
      {/* upper floor */}
      <rect x="250" y="296" width="300" height="72" fill={C.wall} />
      <WoodWindow x={286} y={312} w={40} h={34} />
      <WoodWindow x={474} y={312} w={40} h={34} />
      <rect x="360" y="310" width="80" height="44" fill={C.wallShade} />
      <rect x="352" y="338" width="96" height="4" fill={C.wood} />
      {[360, 372, 384, 396, 408, 420, 432, 444].map((bx) => (
        <line key={bx} x1={bx} x2={bx} y1="342" y2="356" stroke={C.wood} strokeWidth="2" />
      ))}
      <HipRoof x={250} y={300} w={300} h={86} ov={34} gables={[400]} />
      {/* ground floor */}
      <rect x="170" y="392" width="460" height="80" fill={C.wall} />
      <WoodWindow x={206} y={410} w={44} h={36} />
      <WoodWindow x={280} y={410} w={44} h={36} />
      <WoodWindow x={476} y={410} w={44} h={36} />
      <WoodWindow x={550} y={410} w={44} h={36} />
      <Door x={378} y={414} />
      <HipRoof x={170} y={398} w={460} h={40} ov={32} lines={2} />
      {/* porch */}
      <Pillars xs={[352, 440]} y={404} h={68} />
      <polygon points="340,408 460,408 400,372" fill={C.clay} />
      <polyline points="340,408 400,372 460,408" fill="none" stroke={C.clayDark} strokeWidth="3" />
      <polygon points="372,404 428,404 400,386" fill={C.wood} />
      <rect x="160" y="472" width="480" height="10" fill={C.laterite} />
      <polygon points="362,482 438,482 540,600 260,600" fill={C.path} />
      <Bush x={180} y={490} r={28} />
      <Bush x={620} y={490} r={28} />
      <Bush x={266} y={494} r={16} tone={C.leafSoft} />
      <Bush x={534} y={494} r={16} tone={C.leafSoft} />
    </>
  )
}

function Cottage() {
  const vp = 400
  return (
    <>
      {[110, 168, 226, 590, 640, 696].map((px, i) => (
        <Palm key={px} x={px} y={424} h={130 + (i % 3) * 22} lean={i % 2 ? -8 : 8} s={0.62} tone={i % 2 ? C.leafSoft : C.leaf} />
      ))}
      <g transform="translate(180 168) scale(0.55)">
        <TraditionalHouse />
      </g>
      {/* paddy fields */}
      <rect x="0" y="434" width="800" height="166" fill="#BFD0B6" />
      {Array.from({ length: 19 }, (_, i) => i - 9).map((i) => (
        <line key={i} x1={vp + i * 16} y1="434" x2={vp + i * 120} y2="600" stroke="#A9BE9F" strokeWidth="2" />
      ))}
      {[462, 506, 566].map((ly) => (
        <line key={ly} x1="0" x2="800" y1={ly} y2={ly} stroke="#E2E7D6" strokeWidth={ly / 150} />
      ))}
      <path d="M0 528 C 160 516 280 540 420 530 C 560 520 680 536 800 526 V546 C 680 556 560 540 420 550 C 280 560 160 536 0 548 Z" fill={C.water} />
      <Palm x={34} y={620} h={380} lean={36} s={1.5} tone={C.leafDark} />
    </>
  )
}

const SCENES = {
  traditional: Traditional,
  nalukettu: Nalukettu,
  contemporary: Contemporary,
  heritage: Heritage,
  villa: Villa,
  cottage: Cottage,
}

export default function PropertyArt({ variant = 'traditional', title, mood = 'day', className }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const Scene = SCENES[variant] || Traditional
  const skyTop = mood === 'dusk' ? '#EEE3C8' : '#E3EADF'
  return (
    <svg
      className={className}
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={`sky${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={skyTop} />
          <stop offset="1" stopColor="#F7F5EE" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#sky${uid})`} />
      <circle cx="606" cy="148" r="46" fill="#EFDDB2" />
      <path d="M0 360 C 120 300 220 320 320 345 C 430 372 520 300 640 310 C 720 316 770 340 800 350 V600 H0Z" fill={C.hillFar} />
      <path d="M0 410 C 140 380 260 400 380 412 C 520 426 640 392 800 400 V600 H0Z" fill={C.hillNear} />
      <path d="M0 462 C 200 452 600 452 800 462 V600 H0Z" fill={C.ground} />
      <Scene />
    </svg>
  )
}
