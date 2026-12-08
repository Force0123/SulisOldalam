import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import './Diszek.css'

// A díszek kódból rajzolt része. Minden dísznek van tétlen animációja, és
// kattintásra (data-mozdul) egy külön mozdulatot is eljátszik.

/** Az useId kimenetéből SVG-ben is használható azonosító. */
const useSvgId = () => 'd' + useId().replace(/[^a-zA-Z0-9_-]/g, '')

const k = (n: number) => ({ '--k': n }) as CSSProperties

function Raketa() {
  return (
    <svg viewBox="0 0 100 100">
      <g className="r-fust">
        <circle cx="36" cy="88" r="8" />
        <circle cx="64" cy="88" r="7" />
        <circle cx="50" cy="91" r="9" />
      </g>
      <rect x="28" y="90" width="44" height="7" rx="2" fill="#555d70" />
      <rect x="33" y="86" width="34" height="5" rx="1.5" fill="#8a93a8" />
      <g className="r-raketa">
        <g className="r-lang">
          <path d="M42 71 Q50 100 58 71Z" fill="#ff7b1c" />
          <path d="M45.5 71 Q50 89 54.5 71Z" fill="#ffe066" />
        </g>
        <path d="M38 56 L27 76 L40 72Z" fill="#e63946" />
        <path d="M62 56 L73 76 L60 72Z" fill="#e63946" />
        <path d="M50 8 C65 22 65 50 61 72 H39 C35 50 35 22 50 8Z" fill="#f4f6fb" stroke="#bfc6d6" strokeWidth="1.5" />
        <path d="M50 8 C56 14 59 21 60.5 28 H39.5 C41 21 44 14 50 8Z" fill="#e63946" />
        <circle cx="50" cy="42" r="7.5" fill="#3a86ff" stroke="#9aa4b8" strokeWidth="2.5" />
        <circle cx="47.5" cy="39.5" r="2.2" fill="#d4e6ff" />
        <rect x="48.5" y="58" width="3" height="16" rx="1.5" fill="#c1121f" />
      </g>
    </svg>
  )
}

function Ufo() {
  const id = useSvgId()
  return (
    <svg viewBox="0 0 100 100">
      <defs>
        <linearGradient id={id + 's'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff59d" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff59d" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse className="u-arnyek" cx="50" cy="95" rx="18" ry="3" fill="#0003" />
      <path className="u-sugar" d="M38 58 L20 97 H80 L62 58Z" fill={`url(#${id}s)`} />
      <path className="u-csillag" d="M50 84 l2 4 4.5 .5 -3.3 3 1 4.4 -4.2 -2.3 -4.2 2.3 1 -4.4 -3.3 -3 4.5 -.5Z" fill="#ffd23f" />
      <g className="u-hajo">
        <circle cx="50" cy="43" r="6" fill="#7ed957" />
        <ellipse cx="47.8" cy="42.5" rx="1.6" ry="2.3" fill="#1b1b1b" />
        <ellipse cx="52.2" cy="42.5" rx="1.6" ry="2.3" fill="#1b1b1b" />
        <path d="M33 51 C33 28 67 28 67 51Z" fill="#9be7ff" opacity="0.7" stroke="#5fc6e8" strokeWidth="1.2" />
        <path d="M39 38 Q42 33 47 32" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
        <ellipse cx="50" cy="54" rx="35" ry="10" fill="#aab3c2" />
        <ellipse cx="50" cy="51" rx="29" ry="5" fill="#dde3ea" />
        <ellipse cx="50" cy="59" rx="18" ry="4" fill="#6f7989" />
        {[25, 37.5, 50, 62.5, 75].map((x, i) => (
          <circle key={x} className="u-feny" style={k(i)} cx={x} cy="55.5" r="2.6" />
        ))}
      </g>
    </svg>
  )
}

function Bolygo() {
  const id = useSvgId()
  return (
    <svg viewBox="0 0 100 100">
      <defs>
        <clipPath id={id + 'c'}>
          <circle cx="50" cy="46" r="23" />
        </clipPath>
        <radialGradient id={id + 'a'} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0.5" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#1a0b2e" stopOpacity="0.65" />
        </radialGradient>
      </defs>
      <path d="M38 97 H62 L57 89 H43Z" fill="#6b4f3a" />
      <rect x="48.5" y="74" width="3" height="16" fill="#8a6a4f" />
      <g className="b-bolygo">
        <ellipse cx="50" cy="46" rx="42" ry="10" transform="rotate(-14 50 46)" fill="none" stroke="#e8c48a" strokeWidth="4" opacity="0.55" />
        <g clipPath={`url(#${id}c)`}>
          <rect x="20" y="20" width="60" height="55" fill="#e9a35f" />
          <rect x="20" y="31" width="60" height="5" fill="#f6c98d" />
          <rect x="20" y="41" width="60" height="4" fill="#c97b45" />
          <rect x="20" y="51" width="60" height="6" fill="#f3bd7d" />
          <rect x="20" y="60" width="60" height="3" fill="#b86a3c" />
          <g className="b-folt">
            <ellipse cx="38" cy="54" rx="6" ry="3.2" fill="#b4513a" />
            <ellipse cx="86" cy="54" rx="6" ry="3.2" fill="#b4513a" />
            <ellipse cx="60" cy="36" rx="4" ry="1.6" fill="#fbe0b5" />
            <ellipse cx="108" cy="36" rx="4" ry="1.6" fill="#fbe0b5" />
          </g>
          <circle cx="50" cy="46" r="23" fill={`url(#${id}a)`} />
        </g>
        <path d="M9.5 55.5 A42 10 -14 0 0 90.5 36.5" fill="none" stroke="#f5dba9" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle className="b-hold" cx="50" cy="46" r="3.6" fill="#dfe3ec" />
    </svg>
  )
}

function Faklya() {
  const id = useSvgId()
  return (
    <svg viewBox="0 0 100 100">
      <defs>
        <radialGradient id={id + 'f'}>
          <stop offset="0" stopColor="#ffc46b" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ff8a1f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="f-feny" cx="50" cy="30" r="30" fill={`url(#${id}f)`} />
      <path d="M44.5 50 H55.5 L53 96 H47Z" fill="#7a4a26" />
      <rect x="45" y="62" width="10" height="3" fill="#53301a" />
      <rect x="45.6" y="74" width="9" height="3" fill="#53301a" />
      <path d="M36 39 H64 L58 52 H42Z" fill="#5b5b63" stroke="#36363c" strokeWidth="1.5" />
      <circle cx="42" cy="43" r="1.3" fill="#9a9aa4" />
      <circle cx="58" cy="43" r="1.3" fill="#9a9aa4" />
      <g className="f-lang">
        <path className="f-kulso" d="M50 4 C61 16 67 27 63 37 C61 43 39 43 37 37 C33 27 42 21 44 13 C46 19 48 21 50 4Z" fill="#e63b1f" />
        <path className="f-kozep" d="M50 13 C58 22 61 30 58 37 C56 41 44 41 42 37 C40 30 45 26 47 21 C48 25 49 25 50 13Z" fill="#ff8c1a" />
        <path className="f-belso" d="M50 23 C54 28 56 33 54 37 C53 39.5 47 39.5 46 37 C44.5 33 47 30 50 23Z" fill="#ffe066" />
      </g>
      {[42, 50, 58, 46, 55].map((x, i) => (
        <circle key={i} className="f-szikra" style={k(i)} cx={x} cy="22" r="1.4" fill="#ffd166" />
      ))}
    </svg>
  )
}

function Lada() {
  return (
    <svg viewBox="0 0 100 100">
      <ellipse className="l-feny" cx="50" cy="58" rx="30" ry="12" fill="#ffd54f" />
      {[38, 50, 62, 44, 56].map((x, i) => (
        <g key={i} className="l-erme" style={k(i)}>
          <circle cx={x} cy="60" r="4.5" fill="#f2c230" stroke="#b8860b" strokeWidth="1.2" />
          <path d={`M${x - 1.5} 58 h3`} stroke="#fff3b0" strokeWidth="1" />
        </g>
      ))}
      <rect x="17" y="58" width="66" height="37" rx="3" fill="#8b5a2b" />
      <path d="M17 70 H83 M17 82 H83" stroke="#6e4420" strokeWidth="1.2" />
      <rect x="17" y="58" width="66" height="5" fill="#d4a537" />
      <rect x="26" y="58" width="5" height="37" fill="#d4a537" />
      <rect x="69" y="58" width="5" height="37" fill="#d4a537" />
      <rect x="44.5" y="60" width="11" height="13" rx="2" fill="#e6b83c" stroke="#a87b16" strokeWidth="1" />
      <circle cx="50" cy="65" r="1.8" fill="#3a2610" />
      <path d="M49.2 66 h1.6 l.5 4 h-2.6z" fill="#3a2610" />
      <g className="l-fedel">
        <path d="M17 58 V47 C17 32 83 32 83 47 V58Z" fill="#9c6a35" />
        <path d="M22 44 C36 38 64 38 78 44" stroke="#7d5127" strokeWidth="1.2" fill="none" />
        <path d="M26 58 V40 M31 58 V39 M69 58 V39 M74 58 V40" stroke="#d4a537" strokeWidth="5" />
        <rect x="17" y="54" width="66" height="4" fill="#d4a537" />
      </g>
      <path className="l-csillo" d="M60 60 l1.2 3.3 3.3 1.2 -3.3 1.2 -1.2 3.3 -1.2 -3.3 -3.3 -1.2 3.3 -1.2Z" fill="#fff" />
    </svg>
  )
}

function Tojas() {
  const id = useSvgId()
  return (
    <svg viewBox="0 0 100 100">
      <defs>
        <radialGradient id={id + 't'} gradientUnits="userSpaceOnUse" cx="43" cy="44" r="44">
          <stop offset="0" stopColor="#7fe0cf" />
          <stop offset="0.55" stopColor="#2fa39a" />
          <stop offset="1" stopColor="#155e66" />
        </radialGradient>
      </defs>
      <g className="t-tuz">
        <circle cx="69" cy="40" r="5.5" fill="#ff8c1a" />
        <circle cx="76.5" cy="37" r="4.2" fill="#ffb347" />
        <circle cx="82.5" cy="34" r="3" fill="#ffe066" />
      </g>
      <g className="t-tojas">
        <g className="t-sarkany">
          <path d="M43 36 L41 28 L46 33Z M57 36 L59 28 L54 33Z" fill="#4e9f3d" />
          <circle cx="50" cy="44" r="10" fill="#6cc551" />
          <ellipse cx="57" cy="47" rx="6" ry="4.5" fill="#86d86b" />
          <circle cx="46" cy="41" r="3" fill="#fff" />
          <circle cx="54" cy="41" r="3" fill="#fff" />
          <circle cx="46.6" cy="41.4" r="1.6" fill="#222" />
          <circle cx="54.6" cy="41.4" r="1.6" fill="#222" />
          <circle cx="59" cy="46" r="0.8" fill="#2d5a22" />
        </g>
        <path d="M30 48 L35 44 L40 49 L45 43 L50 49 L55 43 L60 49 L65 44 L70 48 C71 70 62 83 50 83 C38 83 29 70 30 48Z" fill={`url(#${id}t)`} />
        <g fill="#c9f2e9" opacity="0.75">
          <ellipse cx="40" cy="62" rx="3" ry="2" />
          <ellipse cx="57" cy="70" rx="2.4" ry="1.6" />
          <ellipse cx="61" cy="56" rx="1.8" ry="1.2" />
        </g>
        <g className="t-teteje">
          <path d="M30 48 L35 44 L40 49 L45 43 L50 49 L55 43 L60 49 L65 44 L70 48 C70 34 62 29 50 29 C38 29 30 34 30 48Z" fill={`url(#${id}t)`} />
          <ellipse cx="44" cy="37" rx="2.6" ry="1.7" fill="#c9f2e9" opacity="0.75" />
          <ellipse cx="57" cy="40" rx="1.8" ry="1.2" fill="#c9f2e9" opacity="0.75" />
        </g>
      </g>
      <path d="M17 78 C19 97 81 97 83 78 C70 86 30 86 17 78Z" fill="#8a6a3e" />
      <path d="M18 80 C34 90 66 90 82 80 M22 87 C38 94 62 94 78 87 M15 78 L26 84 M85 78 L74 84" stroke="#5e4424" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function Macska() {
  return (
    <svg viewBox="0 0 100 100">
      <ellipse cx="52" cy="89" rx="42" ry="8.5" fill="#b9467a" />
      <ellipse cx="52" cy="86" rx="38" ry="5.5" fill="#dd6f9d" />
      <path className="m-farok" d="M79 80 C97 77 95 58 85 60" stroke="#e8964a" strokeWidth="7" fill="none" strokeLinecap="round" />
      <g className="m-test">
        <ellipse cx="57" cy="74" rx="28" ry="14" fill="#f0a35e" />
        <path d="M52 61 Q55 68 52 74 M62 61 Q65 68 62 75 M72 64 Q74 70 71 76" stroke="#d07f3c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
      <g className="m-fej">
        <path className="m-ful" d="M16 63 L17 47 L28 56Z" fill="#f0a35e" />
        <path className="m-ful" d="M32 56 L41 47 L42 63Z" fill="#f0a35e" />
        <path d="M18.5 59 L19 51 L25 56Z M35 56 L39.5 51 L40 59Z" fill="#f7b8c8" />
        <circle cx="29" cy="70" r="14" fill="#f0a35e" />
        <g className="m-csukott" stroke="#5a3a1e" strokeWidth="1.6" fill="none" strokeLinecap="round">
          <path d="M21 69 Q24 72 27 69" />
          <path d="M31 69 Q34 72 37 69" />
        </g>
        <g className="m-nyitott">
          <ellipse cx="24" cy="68.5" rx="2.6" ry="3" fill="#8bd15c" />
          <ellipse cx="34" cy="68.5" rx="2.6" ry="3" fill="#8bd15c" />
          <ellipse cx="24" cy="68.8" rx="1" ry="2.4" fill="#222" />
          <ellipse cx="34" cy="68.8" rx="1" ry="2.4" fill="#222" />
        </g>
        <path d="M27.6 74 h2.8 l-1.4 1.8Z" fill="#e57a95" />
        <path d="M14 74 H22 M14 77 L22 76 M36 76 L44 77 M36 74 H44" stroke="#8a5a32" strokeWidth="0.8" />
      </g>
      <g className="m-z" fill="#7a68b5" fontWeight="bold" fontFamily="sans-serif">
        <text x="42" y="52" fontSize="9" style={k(0)}>z</text>
        <text x="48" y="44" fontSize="11" style={k(1)}>z</text>
        <text x="55" y="35" fontSize="13" style={k(2)}>Z</text>
      </g>
      <g className="m-beszed">
        <rect x="40" y="30" width="36" height="15" rx="7.5" fill="#fff" stroke="#c8bcd6" />
        <text x="58" y="41" fontSize="9" textAnchor="middle" fill="#4a3866" fontFamily="sans-serif" fontWeight="bold">miaú!</text>
      </g>
    </svg>
  )
}

function Kakukk() {
  return (
    <svg viewBox="0 0 100 100">
      <path d="M38 72 V86 M62 72 V84" stroke="#9c8a58" strokeWidth="1" />
      <path d="M35 86 Q38 94 41 86 Z M59 84 Q62 92 65 84 Z" fill="#5a3418" />
      <g className="k-inga">
        <line x1="50" y1="70" x2="50" y2="90" stroke="#c9a227" strokeWidth="1.8" />
        <circle cx="50" cy="91" r="5" fill="#e3b23c" stroke="#a8811c" />
      </g>
      <rect x="28" y="33" width="44" height="39" rx="2" fill="#8b5a2b" />
      <path d="M28 70 H72" stroke="#6e4420" strokeWidth="2" />
      <path d="M21 37 L50 10 L79 37Z" fill="#5a3418" />
      <path d="M24 37 L50 13 L76 37" stroke="#3f8f3a" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <rect x="44.5" y="19" width="11" height="11" rx="1" fill="#2a170a" />
      <g className="k-madar">
        <ellipse cx="50" cy="24" rx="6" ry="4.5" fill="#f2c94c" />
        <circle cx="53.5" cy="21.5" r="3" fill="#f2c94c" />
        <circle cx="54.5" cy="21" r="0.8" fill="#222" />
        <path d="M56.4 21.6 L60 22.4 L56.4 23.2Z" fill="#f2994a" />
        <path d="M44 24 L40 21 L41.5 26Z" fill="#56ccf2" />
      </g>
      <rect className="k-ajto" x="44.5" y="19" width="11" height="11" rx="1" fill="#a8723c" stroke="#6e4420" />
      <circle cx="50" cy="52" r="14" fill="#f7ecd2" stroke="#c9a227" strokeWidth="3" />
      {[0, 90, 180, 270].map((f) => (
        <rect key={f} x="49.3" y="39.5" width="1.4" height="3" fill="#6e4420" transform={`rotate(${f} 50 52)`} />
      ))}
      <line className="k-ora" x1="50" y1="52" x2="50" y2="45" stroke="#3a2610" strokeWidth="2.2" strokeLinecap="round" />
      <line className="k-perc" x1="50" y1="52" x2="50" y2="41.5" stroke="#3a2610" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="50" cy="52" r="1.6" fill="#3a2610" />
      <g className="k-beszed">
        <rect x="58" y="4" width="40" height="15" rx="7.5" fill="#fff" stroke="#d8c9a2" />
        <text x="78" y="15" fontSize="8.5" textAnchor="middle" fill="#5a3418" fontFamily="sans-serif" fontWeight="bold">kakukk!</text>
      </g>
    </svg>
  )
}

const pihek = [
  [32, 18], [44, 26], [58, 20], [67, 30], [38, 36], [52, 34], [62, 42], [30, 46], [47, 48], [70, 50], [40, 56], [56, 58],
]

function Hogomb() {
  const id = useSvgId()
  return (
    <svg viewBox="0 0 100 100">
      <defs>
        <clipPath id={id + 'g'}>
          <circle cx="50" cy="44" r="29" />
        </clipPath>
      </defs>
      <g className="h-gomb">
        <circle cx="50" cy="44" r="29" fill="#cfe8f7" opacity="0.6" />
        <g clipPath={`url(#${id}g)`}>
          <ellipse cx="50" cy="70" rx="36" ry="11" fill="#fff" />
          <path d="M33 62 L39 46 L45 62Z M35 54 L39 42 L43 54Z" fill="#2f8a57" />
          <rect x="38" y="62" width="2" height="4" fill="#6b4423" />
          <rect x="52" y="54" width="15" height="11" fill="#e9d3b0" />
          <path d="M50 55 L59.5 46 L69 55Z" fill="#c0392b" />
          <rect x="57.5" y="58" width="4" height="7" fill="#7a4a26" />
          <rect x="53.5" y="57" width="3" height="3" fill="#ffd66b" />
          <g className="h-ho">
            {pihek.map(([x, y], i) => (
              <circle key={i} className="h-pihe" style={{ '--k': i, '--x': (i % 3) - 1 } as CSSProperties} cx={x} cy={y} r={i % 2 ? 1.2 : 1.7} fill="#fff" />
            ))}
          </g>
        </g>
        <path d="M29 33 A23 23 0 0 1 44 19" stroke="#fff" strokeWidth="3" opacity="0.75" fill="none" strokeLinecap="round" />
        <circle cx="50" cy="44" r="29" fill="none" stroke="#9ccbe4" strokeWidth="1.5" />
      </g>
      <path d="M24 74 H76 L71 96 H29Z" fill="#7b4b2a" />
      <rect x="22" y="71" width="56" height="6" rx="2" fill="#a7713f" />
      <rect x="40" y="82" width="20" height="7" rx="1.5" fill="#d9b25a" />
    </svg>
  )
}

function Pingvin() {
  return (
    <svg viewBox="0 0 100 100">
      <path d="M20 82 L80 82 L87 97 H13Z" fill="#bfe8f8" />
      <path d="M20 82 L80 82 L76 78 H24Z" fill="#effaff" />
      <path d="M30 86 L36 92 M66 85 L61 93 L66 95" stroke="#8ccde6" strokeWidth="1.2" fill="none" />
      <g className="p-test">
        <ellipse cx="44" cy="80" rx="6" ry="2.5" fill="#f39c33" />
        <ellipse cx="56" cy="80" rx="6" ry="2.5" fill="#f39c33" />
        <path className="p-szarny p-bal" d="M34 48 C25 58 26 69 31 72 C34 65 36 57 36 50Z" fill="#1a1d2c" />
        <path className="p-szarny p-jobb" d="M66 48 C75 58 74 69 69 72 C66 65 64 57 64 50Z" fill="#1a1d2c" />
        <ellipse cx="50" cy="55" rx="17.5" ry="25" fill="#23273a" />
        <ellipse cx="50" cy="61" rx="12" ry="18" fill="#f7f7f2" />
        <path d="M35 51 Q50 58 65 51 L65 55.5 Q50 62.5 35 55.5Z" fill="#e63946" />
        <path d="M58 57 L63 70 L58 69 L56 58Z" fill="#c1121f" />
        <g className="p-szem">
          <circle cx="44" cy="41" r="3.2" fill="#fff" />
          <circle cx="56" cy="41" r="3.2" fill="#fff" />
          <circle cx="44.6" cy="41.4" r="1.7" fill="#111" />
          <circle cx="55.4" cy="41.4" r="1.7" fill="#111" />
        </g>
        <path d="M46 46 L54 46 L50 50.5Z" fill="#f39c33" />
        <circle cx="40" cy="47" r="2" fill="#f7a3b5" opacity="0.7" />
        <circle cx="60" cy="47" r="2" fill="#f7a3b5" opacity="0.7" />
      </g>
    </svg>
  )
}

const rajzok: Partial<Record<string, () => ReactNode>> = {
  raketa: Raketa,
  ufo: Ufo,
  bolygo: Bolygo,
  faklya: Faklya,
  lada: Lada,
  tojas: Tojas,
  macska: Macska,
  kakukk: Kakukk,
  hogomb: Hogomb,
  pingvin: Pingvin,
}

// A festett díszekre rátett mozgó részek.
const ratetek: Record<string, ReactNode> = {
  akvarium: (
    <>
      <i className="a-hal" />
      <i className="a-eleseg" />
    </>
  ),
  beka: <i className="beszedbub">Brekk!</i>,
  kaktusz: <i className="csillanas" />,
  csillag: <i className="csillanas" />,
}

// Meddig tart a kattintásra induló mozdulat (ms); egyezzen a Diszek.css-sel.
const mozdulatIdo: Record<string, number> = {
  raketa: 2400,
  ufo: 2200,
  tojas: 2600,
  macska: 2600,
  kakukk: 2400,
  lada: 2400,
  hogomb: 2400,
  akvarium: 2200,
}

export function Disz({ id, mozdul }: { id: string; mozdul?: boolean }) {
  const Rajz = rajzok[id]
  return (
    <span
      aria-hidden="true"
      className={'diszrajz d-' + id + (Rajz ? ' rajzolt' : '')}
      data-mozdul={mozdul || undefined}
    >
      {Rajz ? <Rajz /> : ratetek[id]}
    </span>
  )
}

/** Kattintható dísz: a polcon és a bolt előnézetében mozdul egyet, ha rákattintasz. */
export function JatszoDisz({ id, nev }: { id: string; nev: string }) {
  const [szamlalo, setSzamlalo] = useState(0)
  const [mozdul, setMozdul] = useState(false)
  const ora = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(ora.current), [])
  return (
    <button
      type="button"
      className="disz-gomb"
      aria-label={nev + ' – kattints rá!'}
      onClick={() => {
        setSzamlalo((n) => n + 1)
        setMozdul(true)
        window.clearTimeout(ora.current)
        ora.current = window.setTimeout(() => setMozdul(false), mozdulatIdo[id] ?? 1600)
      }}
    >
      <Disz key={szamlalo} id={id} mozdul={mozdul} />
    </button>
  )
}
