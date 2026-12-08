import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// A Unity build fájljainak neve minden buildnél ugyanaz, ezért a böngésző
// összekeverheti a régi és az új fájlokat. A tartalmukból számolt rövid
// azonosítót a játék címéhez fűzzük, így minden új build új címet kap.
const buildMappa = new URL('./public/unity/volleyball/Build/', import.meta.url)
const hash = createHash('sha256')
for (const nev of readdirSync(buildMappa).sort()) {
  hash.update(nev).update(readFileSync(new URL(nev, buildMappa)))
}
const roplabdaVerzio = hash.digest('hex').slice(0, 12)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_ROPLABDA_VERZIO': JSON.stringify(roplabdaVerzio),
  },
})
