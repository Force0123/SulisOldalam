import { useJatekHang } from './useJatekHang'
import KaszinoIkon from './KaszinoIkon'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import RulettKerek from './RulettKerek'
import { kepek } from './kepek'
import { crashSzoro, jatekok, jelek, kezertek, kulsoTetek, mintaDobok, nyerogepSor, rulettSzin, tetek, zseton } from './szabalyok'
import type { Jatek, Lap, RulettTet, Tet } from './szabalyok'
import type { Eredmeny, Kor } from './allapot'
import type { usePenztarca } from './usePenztarca'

type PanelAdatok = { jatek: Jatek; penztarca: ReturnType<typeof usePenztarca>; egyenleg: ReactNode }

const szabalyok = {
  rulett: 'Egy tétet tehetsz egy számra, színre vagy paritásra. A találat teljes jóváírása számra 36×, színre és paritásra 2×. A nulla csak a 0-ra tett tétet fizeti.',
  blackjack: 'A téthez kattints a zsetonokra. A T billentyű tíz zsetont ad hozzá. Házi blackjack egy paklival. A körök harmadában legalább 19 pontos kezdőkezet kapsz. A döntéseid befolyásolják a nyerési arányt. Az osztó minden 17-en megáll. A természetes blackjack 2,5×, a sima győzelem 2×, döntetlennél visszajár a tét. Duplázás az első két lapnál választható, és egy utolsó lapot ad.',
  nyerogep: 'A tét négy vízszintes nyerővonalra oszlik. Balról az első dobtól kell egyezniük az egymás melletti jeleknek. Két jel a vonaltétet adja vissza. Három, négy vagy öt egyező jel a jel szerinti szorzót fizeti. A vonalak jóváírásai összeadódnak. Mind az öt jel ugyanakkora eséllyel jelenik meg.',
  crash: 'A szorzó 1×-ről indul, nagyjából négy másodpercenként duplázódik, és legfeljebb 30× lehet. A zuhanás pontja rejtett. Gyűjtsd be előtte a tét és az aktuális szorzó szorzatát.',
}

function Rulett({ kor, eredmeny, tipp, kivalaszt, zarolt }: {
  kor?: Kor
  eredmeny?: Eredmeny
  tipp: RulettTet | null
  kivalaszt: (tipp: RulettTet) => void
  zarolt: boolean
}) {
  const szam = eredmeny?.kor.jatek === 'rulett' ? eredmeny.kor.szam : undefined
  const aktualisTipp = kor?.jatek === 'rulett' ? kor.tipp : tipp
  function mezo(ertek: RulettTet, nev: string | number, stilus = '') {
    const nyertes = !kor && szam !== undefined && ertek === szam
    return (
      <button key={ertek} type="button" className={`${stilus} ${nyertes ? 'rulett-nyertes' : ''}`}
        aria-pressed={aktualisTipp === ertek} disabled={zarolt} onClick={() => kivalaszt(ertek)}>
        {nev}
      </button>
    )
  }

  return (
    <>
      <RulettKerek kor={kor?.jatek === 'rulett' ? kor : eredmeny?.kor.jatek === 'rulett' ? eredmeny.kor : undefined} folyik={!!kor} />
      <div className="rulett-tabla">
        <div className="rulett-szamok" aria-label="Számtétek" role="group">
          {mezo(0, 0, 'rulett-zold')}
          {[3, 2, 1].flatMap((kezdo) => Array.from({ length: 12 }, (_, i) => kezdo + i * 3))
            .map((ertek) => mezo(ertek, ertek, `rulett-${rulettSzin(ertek)}`))}
        </div>
        <div className="rulett-kulso" aria-label="Szín és paritás" role="group">
          {Object.entries(kulsoTetek).map(([ertek, nev]) => mezo(ertek as keyof typeof kulsoTetek, nev, `rulett-${ertek}`))}
        </div>
      </div>
    </>
  )
}

function Kez({ cim, lapok, takart = false }: { cim: string; lapok: Lap[]; takart?: boolean }) {
  return (
    <div className="bj-kez">
      <p>{cim}{lapok.length > 0 && ` · ${kezertek(takart ? lapok.slice(0, 1) : lapok)}`}</p>
      <div className="bj-lapok">
        {lapok.map((lap, index) => {
          const oszto = cim === 'Osztó'
          const keses = index < 2 ? (index * 2 + Number(oszto)) * 120 : oszto ? 260 + (index - 2) * 220 : 0
          const rejtett = takart && index === 1
          return (
            <span className="bj-osztott" key={lap.ertek + lap.szin} style={{ animationDelay: keses + 'ms' }}>
              <span className={`bj-lap ${rejtett ? 'bj-hatlap' : '♥♦'.includes(lap.szin) ? 'bj-piros' : ''} ${oszto && index === 1 && !rejtett ? 'bj-fordul' : ''}`}
                aria-label={rejtett ? 'Lefordított lap' : undefined}>
                {!rejtett && <><span>{lap.ertek}</span><span>{lap.szin}</span></>}
              </span>
            </span>
          )
        })}        {!lapok.length && <span className="bj-ures" aria-hidden="true" />}
      </div>
    </div>
  )
}

function Blackjack({ kor, folyik, zsetonok, osszeg }: { kor?: Kor; folyik: boolean; zsetonok: Tet[]; osszeg: number }) {
  const kez = kor?.jatek === 'blackjack' ? kor : undefined
  return (
    <div className="bj-asztal">
      <div className="bj-fogadas" aria-label={`Asztali tét: ${osszeg} zseton`}>
        <span>Tét · {osszeg}</span>
        <div className="bj-zsetonok" aria-hidden="true">
          {!zsetonok.length && osszeg > 0 && <i>{osszeg}</i>}
          {zsetonok.slice(-5).map((ertek, i) => <i key={zsetonok.length - Math.min(5, zsetonok.length) + i}>{ertek}</i>)}
        </div>
      </div>
      <Kez key={'o' + kez?.id} cim="Osztó" lapok={kez?.oszto ?? []} takart={folyik} />
      <Kez key={kez?.id} cim="Te" lapok={kez?.jatekos ?? []} />
    </div>
  )
}

function Nyerogep({ kor, eredmeny }: { kor?: Kor; eredmeny?: Eredmeny }) {
  const aktiv = kor?.jatek === 'nyerogep' ? kor : undefined
  const elozo = eredmeny?.kor.jatek === 'nyerogep' ? eredmeny.kor.dobok : mintaDobok
  const cel = aktiv?.dobok ?? elozo
  const nyerovonalak = cel.map(nyerogepSor)
  const ablak = useRef<HTMLDivElement>(null)
  const kezdet = aktiv?.indult
  const vege = aktiv?.hatarido

  useLayoutEffect(() => {
    if (kezdet === undefined || vege === undefined) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const animaciok: Animation[] = []
    function indit() {
      animaciok.splice(0).forEach(animacio => animacio.cancel())
      if (media.matches || kezdet === undefined || vege === undefined) return
      const eltelt = Math.max(0, Date.now() - kezdet)
      ablak.current?.querySelectorAll<HTMLElement>('.dob-szalag').forEach((szalag, x) => {
        const ido = (vege - kezdet) * (0.50 + x * 0.125)
        if (eltelt >= ido) return
        const tav = (szalag.children.length - 4) * 25
        const animacio = szalag.animate([
          { transform: 'translateY(-' + tav + '%)' },
          { transform: 'translateY(0)' },
        ], { duration: ido, easing: 'cubic-bezier(.27,.18,.27,1)', fill: 'both' })
        animacio.currentTime = eltelt
        animaciok.push(animacio)
      })
    }
    indit()
    media.addEventListener('change', indit)
    return () => {
      animaciok.forEach(animacio => animacio.cancel())
      media.removeEventListener('change', indit)
    }
  }, [kezdet, vege])

  return (
    <div ref={ablak} className="nyerogep-dobok" aria-label="Öt dob, négy nyerővonal" role="group" aria-busy={!!aktiv}>
      {Array.from({ length: 5 }, (_, x) => {
        const oszlop = cel.map(sor => sor[x])
        if (aktiv) {
          const koztes = Array.from({ length: 12 + x * 4 }, (_, i) => (i * 3 + x + Math.floor(i / 4)) % jelek.length)
          oszlop.push(...koztes, ...elozo.map(sor => sor[x]))
        }
        return (
          <div className="dob-ablak" key={x}>
            <div className="dob-szalag">
              {oszlop.map((jel, y) => (
                <span key={y} className={`nyerogep-cella jel-${jel}`} role="img" aria-label={jelek[jel].nev} aria-hidden={!!aktiv}>
                  <span className="dob-jel" aria-hidden="true" style={{ backgroundImage: `url(${kepek.nyerogep})` }} />
                </span>
              ))}
            </div>
          </div>
        )
      })}
      {!aktiv && eredmeny && nyerovonalak.map(({ hossz, szoro }, y) => szoro > 0 && (
        <span key={y} className="dob-nyerovonal" role="img" aria-label={`${y + 1}. sor: ${hossz} egyezés, ${szoro}×`}
          style={{ top: (y * 25 + 12.5) + '%', width: ((hossz - 1) * 20) + '%' }} />
      ))}
    </div>
  )
}
const szorzoFormatum = new Intl.NumberFormat('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

function Crash({ kor, eredmeny, tet }: { kor?: Kor; eredmeny?: Eredmeny; tet: number }) {
  const indul = kor?.jatek === 'crash' ? kor.indult : undefined
  const [most, setMost] = useState<number>()

  useEffect(() => {
    if (indul === undefined) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let animacio = 0
    let utolso = 0
    const frissit = (ido: number) => {
      if (ido - utolso >= (media.matches ? 200 : 32)) {
        setMost(Date.now())
        utolso = ido
      }
      animacio = requestAnimationFrame(frissit)
    }
    animacio = requestAnimationFrame(frissit)
    return () => cancelAnimationFrame(animacio)
  }, [indul])

  const szoro = indul !== undefined ? crashSzoro((most ?? indul) - indul) : eredmeny?.szoro ?? 100
  const szakasz = Math.log(szoro / 100) / Math.log(30)
  const eses = !!eredmeny && !kor && !eredmeny.jovairas
  return (
    <div className={`crash-kijelzo${eses ? ' crash-zuhanas' : ''}`}>
      <p className="crash-szoro" aria-label="Szorzó">{szorzoFormatum.format(szoro / 100)}×</p>
      <div className="crash-muszer">
        <span>{kor ? 'Feltett tét' : 'Kiválasztott tét'} <b>{kor?.tet ?? tet} zseton</b></span>
        {kor && <span>Begyűjthető <b>{zseton(kor.tet * szoro)} zseton</b></span>}
      </div>
      <div className="crash-futopalya" />
      <div className="crash-gorbe" aria-hidden="true" style={{ '--repules': szakasz } as CSSProperties} />
      <div className="crash-repulo" aria-hidden="true"
        style={{ '--repules': szakasz, '--magassag': eses ? 0 : Math.pow(szakasz, 1.15), '--crash-kep': `url(${kepek.crash})` } as CSSProperties} />
    </div>
  )
}

export function JatekPanel({ jatek, penztarca, egyenleg }: PanelAdatok) {
  const { allapot, vegrehajt, folyamatban, hiba } = penztarca
  const [tet, setTet] = useState<Tet>(10)
  const [tipp, setTipp] = useState<RulettTet | null>(null)
  const [zsetonok, setZsetonok] = useState<Tet[]>([])
  const blackjackTet = zsetonok.reduce<number>((osszeg, ertek) => osszeg + ertek, 0)
  const valasztottTet = jatek === 'blackjack' ? blackjackTet : tet
  const aktiv = allapot?.aktiv
  const sajat = aktiv?.jatek === jatek ? aktiv : undefined
  const masik = aktiv && aktiv.jatek !== jatek ? aktiv : undefined
  const eredmeny = sajat ? undefined : allapot?.eredmenyek[jatek]
  const hang = useJatekHang(sajat, eredmeny)
  const [cel, setCel] = useState(0)
  const zarolt = !allapot || hiba || folyamatban
  const nemIndithato = zarolt || !!aktiv || (allapot?.egyenleg ?? 0) < valasztottTet * 100 || valasztottTet === 0
  useEffect(() => {
    if (jatek !== 'blackjack' || zarolt || aktiv || !allapot) return
    const hozzaad = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 't' || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.closest('input, textarea, select'))) return
      if ((blackjackTet + 10) * 100 <= allapot.egyenleg) setZsetonok(elozo => [...elozo, 10])
    }
    window.addEventListener('keydown', hozzaad)
    return () => window.removeEventListener('keydown', hozzaad)
  }, [jatek, zarolt, aktiv, allapot, blackjackTet])

  const inditas = () => {
    if (jatek === 'blackjack') void vegrehajt({ tipus: 'inditas', jatek, tet: blackjackTet })
    else if (jatek === 'crash') void vegrehajt({ tipus: 'inditas', jatek, tet, cel: cel || undefined })
    else if (jatek !== 'rulett') void vegrehajt({ tipus: 'inditas', jatek, tet })
    else if (tipp !== null) void vegrehajt({ tipus: 'inditas', jatek, tet, tipp })
  }

  return (
    <>
      <div onClickCapture={() => hang.felold()} className={`kaszino-jelenet jatek-jelenet jatek-${jatek}`} style={{ '--jatek-kep': `url(${kepek[jatek]})` } as CSSProperties}>
        {egyenleg}
        {eredmeny && eredmeny.jovairas > eredmeny.kor.tet * 100 && (
          <div className="kaszino-unnep" key={eredmeny.kor.id} aria-hidden="true" style={eredmeny.kor.jatek === 'blackjack' ? { animationDelay: (650 + Math.max(0, eredmeny.kor.oszto.length - 2) * 220) + 'ms' } : undefined}>
            <strong>Nyertél! <span>+{zseton(eredmeny.jovairas - eredmeny.kor.tet * 100)} zseton</span></strong>
            {Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--irany': (i * 20) + 'deg' } as CSSProperties} />)}
          </div>
        )}
        {jatek === 'rulett' && <Rulett kor={sajat} eredmeny={eredmeny} tipp={tipp} kivalaszt={setTipp} zarolt={zarolt || !!aktiv} />}
        {jatek === 'blackjack' && <Blackjack kor={sajat ?? eredmeny?.kor} folyik={!!sajat} osszeg={sajat?.tet ?? blackjackTet} zsetonok={sajat && sajat.tet !== blackjackTet ? [] : zsetonok} />}
        {jatek === 'nyerogep' && <Nyerogep kor={sajat} eredmeny={allapot?.eredmenyek.nyerogep} />}
        {jatek === 'crash' && <Crash kor={sajat} eredmeny={eredmeny} tet={tet} />}
        <div className="kaszino-akciok">
          {sajat?.jatek === 'blackjack' ? (
            <>
              <button type="button" disabled={zarolt} onClick={() => vegrehajt({ tipus: 'lap', id: sajat.id })}><KaszinoIkon nev="lap" />Lap</button>
              <button type="button" disabled={zarolt} onClick={() => vegrehajt({ tipus: 'megall', id: sajat.id })}><KaszinoIkon nev="megall" />Megállás</button>
              <button type="button" disabled={zarolt || sajat.jatekos.length !== 2 || (allapot?.egyenleg ?? 0) < sajat.tet * 100}
                onClick={() => vegrehajt({ tipus: 'dupla', id: sajat.id })}><KaszinoIkon nev="dupla" />Duplázás</button>
            </>
          ) : sajat?.jatek === 'crash' ? (
            <button type="button" disabled={zarolt} onClick={() => vegrehajt({ tipus: 'begyujt', id: sajat.id })}><KaszinoIkon nev="erme" />Begyűjtés</button>
          ) : (
            <button type="button" disabled={nemIndithato || (jatek === 'rulett' && tipp === null)} onClick={inditas}>
              <KaszinoIkon nev={jatek} />
              {{ rulett: 'Kerék indítása', blackjack: 'Osztás', nyerogep: 'Pörgetés', crash: 'Felszállás' }[jatek]}
            </button>
          )}
        </div>
      </div>
      <div className="kaszino-vezerles" onClickCapture={() => hang.felold()}>
        <div className="kaszino-tetek" aria-label="Tét zsetonban" role="group">
          <span>Tét</span>
          {tetek.map((ertek) => (
            <button type="button" key={ertek} aria-pressed={jatek === 'blackjack' ? undefined : (sajat?.tet ?? tet) === ertek} aria-label={jatek === 'blackjack' ? ertek + ' zseton hozzáadása' : undefined}
              disabled={zarolt || !!aktiv || (allapot?.egyenleg ?? 0) < (ertek + (jatek === 'blackjack' ? blackjackTet : 0)) * 100} onClick={() => jatek === 'blackjack' ? setZsetonok(elozo => [...elozo, ertek]) : setTet(ertek)}>{ertek}</button>
          ))}
        </div>
        {jatek === 'blackjack' && <button className="bj-visszavesz" disabled={!!aktiv || zarolt || !zsetonok.length}
          onClick={() => setZsetonok(elozo => elozo.slice(0, -1))}>Utolsó zseton vissza</button>}
        <p className="kaszino-eredmeny" role="status">
          {sajat && `Kör tétje: ${sajat.tet} zseton.`}
          {eredmeny && (
            <>
              {eredmeny.kor.jatek === 'rulett' && `${eredmeny.kor.szam} · `}
              {eredmeny.kor.jatek === 'nyerogep'
                ? `Nyeremény: ${zseton(eredmeny.jovairas)} zseton`
                : eredmeny.uzenet + (eredmeny.jovairas > 0 ? ` +${zseton(eredmeny.jovairas)} zseton` : '')}
            </>
          )}
          {masik && <> <Link to={`/kaszino/${masik.jatek}`}><KaszinoIkon nev="tovabb" />Kör folytatása itt: {jatekok[masik.jatek].nev}</Link></>}
          {!sajat && !eredmeny && !masik && jatek === 'rulett' && 'Válassz számot, színt vagy paritást.'}
        </p>
      </div>
      {jatek === 'crash' && <div className="crash-naplo">
        <label>Begyűjtési cél <select value={sajat?.jatek === 'crash' ? sajat.cel ?? 0 : cel} disabled={zarolt || !!aktiv}
          onChange={e => setCel(Number(e.target.value))}>
          <option value={0}>Kézi begyűjtés</option>
          {[150,200,300,500,1000,3000].map(n => <option key={n} value={n}>{szorzoFormatum.format(n/100)}×</option>)}
        </select></label>
        {!!allapot?.repulesek?.length && <div aria-label="Legutóbbi saját körök"><span>Korábbi körök</span>
          {allapot.repulesek.map(r => <b key={r.id} className={r.jovairas ? 'siker' : 'zuhant'}
            title={r.jovairas ? 'Begyűjtve' : 'Zuhanás'}>{r.jovairas ? '✓' : '↓'} {szorzoFormatum.format(r.szoro/100)}×</b>)}
        </div>}
      </div>}
      <button type="button" className="kaszino-hang" aria-pressed={!hang.nemitva} onClick={hang.valt}>
        Hang {hang.nemitva ? 'ki' : 'be'}
      </button>
      <details className="kaszino-szabalyok">
        <summary><KaszinoIkon nev="szabaly" />Játékszabályok</summary>
        <p>{szabalyok[jatek]}</p>
        {jatek === 'nyerogep' && (
          <ul>{jelek.map((jel) => <li key={jel.nev}>{jel.nev} {jel.szoro}×</li>)}</ul>
        )}
      </details>
    </>
  )
}
