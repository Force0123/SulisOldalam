const rajzok = {
  vissza: 'M20 12H4m7-7-7 7 7 7',
  belepes: 'M4 20V4l8-2 8 2v16M7 20V7l5-2 5 2v13M12 5v15',
  tovabb: 'm4 5 8 7-8 7m9-14 8 7-8 7',
  ujra: 'M4 10a8 8 0 1 1 1 7M4 4v6h6',
  rulett: 'M12 2a10 10 0 1 0 .01 0M12 6a6 6 0 1 0 .01 0M12 2v4m10 6h-4m-6 10v-4M2 12h4',
  blackjack: 'M3 5h12v15H3zM8 3l11-1 2 15-3 1M9 8l3 4-3 4-3-4z',
  nyerogep: 'M2 6h18v13H2zM8 6v13m6-13v13m6-3h2V5M4 10h2l-1 4m5-4h2l-1 4m5-4h2l-1 4',
  crash: 'm2 14 8-3 5-8 2 1-2 7 6-1 1 2-8 3-3 6-2-1 1-5-7 1z',
  lap: 'M3 3h12v18H3zM7 9h4m-2-2v4m8 1h6m-3-3v6',
  megall: 'M5 5h14v14H5zM8 8h8v8H8z',
  dupla: 'M2 7h12v14H2zM7 4h11v13m-7-16h11v13',
  erme: 'M12 2a10 10 0 1 0 .01 0M12 5a7 7 0 1 0 .01 0m0 3 3 4-3 4-3-4z',
  szabaly: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
} as const

export default function KaszinoIkon({ nev }: { nev: keyof typeof rajzok }) {
  return <svg className="kaszino-ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true">
    <path d={rajzok[nev]} />
  </svg>
}
