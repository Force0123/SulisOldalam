import { useId } from 'react'
import type { CSSProperties } from 'react'
import './Vilagok.css'

// A kódból rajzolt témák díszlete és a háttéreffektek. A díszlet a főoldal és a
// bolt előnézetének hátterében ül, a méretek a tárolóhoz igazodnak (cqw, cqh).

const v = (vars: Record<string, number | string>) => vars as CSSProperties

function UrDiszlet() {
  const id = 'u' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <div className="diszlet diszlet-ur" aria-hidden="true">
      <svg className="ur-bolygo" viewBox="0 0 200 200">
        <defs>
          <radialGradient id={id + 't'} cx="0.36" cy="0.32" r="0.75">
            <stop offset="0" stopColor="#ffd59a" />
            <stop offset="0.55" stopColor="#e0704e" />
            <stop offset="1" stopColor="#5e1f4c" />
          </radialGradient>
          <radialGradient id={id + 'g'}>
            <stop offset="0.55" stopColor="#ff9a6a" stopOpacity="0.35" />
            <stop offset="1" stopColor="#ff9a6a" stopOpacity="0" />
          </radialGradient>
          <clipPath id={id + 'c'}>
            <circle cx="100" cy="100" r="62" />
          </clipPath>
        </defs>
        <circle cx="100" cy="100" r="96" fill={`url(#${id}g)`} />
        <ellipse cx="100" cy="100" rx="98" ry="22" transform="rotate(-18 100 100)" fill="none" stroke="#f6d7a7" strokeWidth="7" opacity="0.45" />
        <circle cx="100" cy="100" r="62" fill={`url(#${id}t)`} />
        <g clipPath={`url(#${id}c)`} opacity="0.35">
          <g className="ur-savok">
            {[62, 80, 96, 112, 128].map((y, i) => (
              <g key={y} transform={`rotate(-18 100 100)`}>
                <path d={`M-100 ${y} Q-50 ${y - 4} 0 ${y} T100 ${y} T200 ${y} T300 ${y}`} stroke={i % 2 ? '#ffe2b0' : '#8a2f4f'} strokeWidth={i % 2 ? 6 : 4} fill="none" />
              </g>
            ))}
          </g>
        </g>
        <path d="M8.8 129.7 A98 22 -18 0 0 191.2 70.3" fill="none" stroke="#f8e2b8" strokeWidth="7" strokeLinecap="round" />
        <path d="M16 124 A90 18 -18 0 0 184 76" fill="none" stroke="#c9a46e" strokeWidth="2" opacity="0.8" />
      </svg>

      <svg className="ur-hold" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="#cfd5e2" />
        <circle cx="50" cy="50" r="46" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" />
        <circle cx="34" cy="38" r="9" fill="#aeb5c6" />
        <circle cx="62" cy="60" r="13" fill="#b4bbcb" />
        <circle cx="64" cy="28" r="5" fill="#aeb5c6" />
        <circle cx="32" cy="70" r="6" fill="#b9c0cf" />
        <path d="M14 66 A46 46 0 0 0 86 72 A40 40 0 0 1 14 66Z" fill="#00000022" />
      </svg>

      <svg className="ur-muhold" viewBox="0 0 120 60">
        <line x1="60" y1="18" x2="60" y2="6" stroke="#c9d2e3" strokeWidth="1.5" />
        <circle className="ur-led" cx="60" cy="5" r="2.4" />
        <rect x="4" y="22" width="38" height="16" fill="#2b5fb3" stroke="#9fb7e3" strokeWidth="1" />
        <rect x="78" y="22" width="38" height="16" fill="#2b5fb3" stroke="#9fb7e3" strokeWidth="1" />
        <path d="M13.5 22 V38 M23 22 V38 M32.5 22 V38 M87.5 22 V38 M97 22 V38 M106.5 22 V38 M4 30 H42 M78 30 H116" stroke="#9fb7e3" strokeWidth="0.7" />
        <rect x="42" y="28" width="36" height="4" fill="#8d96a8" />
        <rect x="48" y="17" width="24" height="26" rx="3" fill="#e8b54a" stroke="#b5841f" />
        <circle cx="60" cy="30" r="5" fill="#40485c" />
      </svg>

      <svg className="ur-urhajos" viewBox="0 0 100 120">
        <rect x="26" y="50" width="48" height="40" rx="12" fill="#9aa3b5" />
        <g className="ur-kez">
          <path d="M70 60 C84 52 90 40 88 30" stroke="#f2f4f8" strokeWidth="11" fill="none" strokeLinecap="round" />
          <circle cx="88" cy="28" r="6.5" fill="#d9dde6" />
        </g>
        <path d="M30 62 C18 70 16 82 20 90" stroke="#f2f4f8" strokeWidth="11" fill="none" strokeLinecap="round" />
        <rect x="30" y="52" width="40" height="44" rx="14" fill="#f2f4f8" />
        <rect x="40" y="62" width="20" height="12" rx="3" fill="#cdd3df" />
        <circle cx="45" cy="68" r="2" fill="#ff5d8f" />
        <circle cx="53" cy="68" r="2" fill="#3bceac" />
        <path d="M38 94 L34 112 M62 94 L66 112" stroke="#f2f4f8" strokeWidth="11" strokeLinecap="round" />
        <circle cx="50" cy="34" r="24" fill="#f2f4f8" />
        <ellipse cx="50" cy="35" rx="17" ry="14" fill="#1d2a5c" />
        <path d="M38 30 Q44 24 52 25" stroke="#8fb6ff" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>

      {[
        { x: 72, y: 10, k: 2, t: 9 },
        { x: 44, y: 26, k: 5.5, t: 11 },
        { x: 30, y: 6, k: 8, t: 13 },
      ].map((h, i) => (
        <i key={i} className="ur-hullo" style={v({ '--x': h.x, '--y': h.y, '--k': h.k, '--t': h.t })} />
      ))}
    </div>
  )
}

function KozepkorDiszlet() {
  const ablakok = [
    [868, 150], [1018, 145], [1028, 168], [941, 84], [915, 132], [965, 132], [950, 152], [882, 175], [1050, 178],
  ]
  return (
    <div className="diszlet diszlet-kozepkor" aria-hidden="true">
      <svg className="kk-hold" viewBox="0 0 100 100">
        <circle className="kk-holdfeny" cx="50" cy="50" r="48" fill="#fff3c455" />
        <circle cx="50" cy="50" r="30" fill="#fff3c4" />
        <circle cx="40" cy="42" r="6" fill="#efe0a6" />
        <circle cx="58" cy="60" r="8" fill="#efe0a6" />
        <circle cx="62" cy="38" r="3.5" fill="#efe0a6" />
      </svg>

      <svg className="kk-madarak" viewBox="0 0 60 24">
        <path d="M2 10 Q7 5 12 10 Q17 5 22 10 M28 16 Q32 12 36 16 Q40 12 44 16 M40 6 Q43 3 46 6 Q49 3 52 6" stroke="#2a1d3a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>

      <svg className="kk-sarkany" viewBox="0 0 120 60">
        <g fill="#2a1d3a">
          <path className="kk-szarny kk-hatso" d="M54 33 C50 22 56 12 68 8 C64 16 68 22 74 23 C68 25 62 30 60 33Z" opacity="0.7" />
          <path d="M10 36 C30 30 50 34 70 32 C80 31 88 28 96 26 L108 21 L104 27 L113 29 L100 33 C90 36 80 40 66 40 C50 42 30 42 10 36Z" />
          <path d="M11 36 C4 34 1 29 5 24 C4 31 8 33 15 34Z" />
          <path d="M40 40 L36 48 M58 40 L56 48" stroke="#2a1d3a" strokeWidth="2.6" strokeLinecap="round" />
          <path className="kk-szarny" d="M46 34 C42 19 50 6 66 1 C61 12 65 19 72 21 C65 24 58 30 56 34Z" />
        </g>
        <circle cx="101" cy="27" r="1.2" fill="#ffcf6b" />
      </svg>

      <svg className="kk-taj" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice">
        <path d="M0 215 C120 170 260 190 380 175 C520 160 640 185 760 165 C900 145 1030 175 1200 160 V320 H0Z" fill="#6a5a8c" opacity="0.6" />
        <g fill="#514273">
          <rect x="165" y="140" width="16" height="42" />
          <path d="M161 140 L173 112 L185 140Z" />
        </g>
        <path d="M0 250 C150 200 300 230 450 215 C600 200 700 190 820 205 C950 220 1050 195 1200 210 V320 H0Z" fill="#3f3160" />
        <g fill="#2b2140">
          <rect x="820" y="165" width="250" height="48" />
          {Array.from({ length: 17 }, (_, i) => (
            <rect key={i} x={820 + i * 15} y="157" width="9" height="9" />
          ))}
          <rect x="850" y="130" width="40" height="80" />
          <path d="M845 131 L870 80 L895 131Z" />
          <rect x="1000" y="125" width="44" height="85" />
          <path d="M995 126 L1022 72 L1049 126Z" />
          <rect x="900" y="110" width="90" height="100" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={900 + i * 16} y="101" width="10" height="10" />
          ))}
          <rect x="930" y="70" width="30" height="40" />
          <path d="M925 71 L945 28 L965 71Z" />
        </g>
        <path d="M935 213 V192 Q945 178 955 192 V213Z" fill="#140d22" />
        <path d="M870 80 V54 M945 28 V6 M1022 72 V47" stroke="#2b2140" strokeWidth="2" />
        <path className="kk-zaszlo" d="M871 54 L896 59 L871 65Z" fill="#c0392b" />
        <path className="kk-zaszlo" d="M946 6 L974 12 L946 18Z" fill="#e0b43a" style={v({ '--k': 1 })} />
        <path className="kk-zaszlo" d="M1023 47 L1048 52 L1023 58Z" fill="#c0392b" style={v({ '--k': 2 })} />
        {ablakok.map(([x, y], i) => (
          <rect key={i} className="kk-ablak" style={v({ '--k': i })} x={x} y={y} width="6" height="10" rx="3" fill="#ffcf6b" />
        ))}
        <path d="M945 213 C930 240 990 258 960 288 C944 304 980 314 990 320" stroke="#4d3d63" strokeWidth="7" fill="none" />
        <path d="M0 285 C200 260 380 290 560 275 C760 258 980 290 1200 270 V320 H0Z" fill="#1f1630" />
        <g fill="#1f1630">
          <path d="M40 290 L58 228 L76 290Z M70 288 L90 214 L110 288Z M1110 280 L1130 220 L1150 280Z M1140 282 L1162 205 L1184 282Z" />
        </g>
      </svg>
    </div>
  )
}

export function Diszlet({ tema }: { tema: string }) {
  if (tema === 'ur') return <UrDiszlet />
  if (tema === 'kozepkor') return <KozepkorDiszlet />
  return null
}

// --------------------------------------------------------------- effektek

const darabszam: Record<string, number> = {
  hopehely: 46,
  buborek: 22,
  level: 20,
  szentjanos: 28,
  konfetti: 48,
  hullocsillag: 7,
}

/** Determinisztikus „véletlen” 0 és 1 között, hogy a részecskék ne ugráljanak újrarajzoláskor. */
const vel = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453
  return x - Math.floor(x)
}

export function Effekt({ tipus, minta }: { tipus?: string; minta?: boolean }) {
  const n = tipus ? darabszam[tipus] : 0
  if (!n) return null
  return (
    <div className={'effekt effekt-' + tipus + (minta ? ' effekt-minta' : '')} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i
          key={i}
          style={v({
            '--x': (vel(i, 1) * 100).toFixed(2),
            '--y': (vel(i, 7) * 100).toFixed(2),
            '--k': (-vel(i, 2) * 20).toFixed(2),
            '--t': (0.7 + vel(i, 3) * 0.6).toFixed(3),
            '--m': (0.55 + vel(i, 4) * 0.9).toFixed(3),
            '--r': (vel(i, 5) * 360).toFixed(0),
            '--s': ((vel(i, 6) - 0.5) * 2).toFixed(3),
          })}
        />
      ))}
    </div>
  )
}
