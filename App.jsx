import { useEffect, useMemo, useRef, useState } from 'react'
import { Heart, Download, Sparkles, Plus } from 'lucide-react'
import { Scene } from './Cats.jsx'
import { photos } from './photos.js'

const NO_MSGS = ['Wrong button madam!', 'Are you really sure? 🥺', 'My heart is breaking!', 'Bubuuuu, please reconsider!', 'Think about the poor Bacha 😭']
const METER = [
  [100, 'Hmm, warming up… 🌱'], [250, 'Okay that is cute 🥰'], [500, 'Dangerous levels of love 🚨'],
  [800, 'Scientists are panicking 🔬'], [999, 'The meter is crying. Send help 😭'], [1001, 'MAXIMUM LOVE. Meter officially broken 💥'],
]
const EMOJI = ['💗', '💖', '🎀', '✨', '💋', '🌸', '💕']
const today = () => new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

function Rain({ n = 14, confetti }) {
  const items = useMemo(() => Array.from({ length: n }, (_, i) => ({
    l: Math.random() * 100, d: Math.random() * (confetti ? 3 : 12), t: (confetti ? 3 : 9) + Math.random() * 5,
    s: 14 + Math.random() * 18, e: EMOJI[i % EMOJI.length],
  })), [n, confetti])
  return (
    <div className={confetti ? 'rain confetti' : 'rain'} aria-hidden="true">
      {items.map((p, i) => <span key={i} style={{ left: `${p.l}%`, animationDelay: `${p.d}s`, animationDuration: `${p.t}s`, fontSize: p.s }}>{p.e}</span>)}
    </div>
  )
}

async function downloadCertificate(date) {
  try { await Promise.all([document.fonts.load('64px Pacifico'), document.fonts.load('700 28px Nunito')]) } catch {}
  const c = document.createElement('canvas'); c.width = 1200; c.height = 850
  const x = c.getContext('2d')
  const g = x.createLinearGradient(0, 0, 1200, 850); g.addColorStop(0, '#fff4f8'); g.addColorStop(1, '#efe6ff')
  x.fillStyle = g; x.fillRect(0, 0, 1200, 850)
  x.strokeStyle = '#ff8fb1'; x.lineWidth = 14; x.strokeRect(30, 30, 1140, 790)
  x.setLineDash([2, 20]); x.lineCap = 'round'; x.lineWidth = 9; x.strokeStyle = '#c4a3f5'; x.strokeRect(62, 62, 1076, 726); x.setLineDash([])
  x.textAlign = 'center'
  const t = (s, y, f, col) => { x.font = f; x.fillStyle = col; x.fillText(s, 600, y) }
  t('🎀 💋 🎀', 160, '56px serif', '#000')
  t('OFFICIAL', 260, '64px Pacifico, cursive', '#e0457b')
  t('KISS APPROVAL CERTIFICATE', 345, '64px Pacifico, cursive', '#e0457b')
  t('This certifies that', 440, '700 30px Nunito, sans-serif', '#7a5a76')
  t('Bubu', 540, '90px Pacifico, cursive', '#9a6bd6')
  t('has officially approved ONE KISS for Your Bacha 💗', 610, '700 30px Nunito, sans-serif', '#7a5a76')
  t('More kisses may be negotiated later.', 655, '700 24px Nunito, sans-serif', '#a98ba5')
  t(`Date: ${date}`, 740, '700 28px Nunito, sans-serif', '#e0457b')
  t('💖', 790, '34px serif', '#000')
  const a = document.createElement('a'); a.download = 'Bubu-Kiss-Approval-Certificate.png'; a.href = c.toDataURL('image/png'); a.click()
}

export default function App() {
  const [started, setStarted] = useState(false)
  const [yes, setYes] = useState(false)
  const [noCount, setNoCount] = useState(0)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [declined, setDeclined] = useState(false)
  const [pct, setPct] = useState(0)
  const [measuring, setMeasuring] = useState(false)
  const [kisses, setKisses] = useState(0)
  const [bump, setBump] = useState(0)
  const [miss, setMiss] = useState(false)
  const [secret, setSecret] = useState(false)
  const askRef = useRef(null), yesRef = useRef(null)
  const goTo = (r) => setTimeout(() => r.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)

  const start = () => { setStarted(true); goTo(askRef) }
  const dodge = () => {
    const mx = Math.min(130, (window.innerWidth - 170) / 2)
    setPos({ x: (Math.random() * 2 - 1) * mx, y: (Math.random() * 2 - 1) * 80 })
    setNoCount((n) => n + 1); setDeclined(false)
  }
  const sayYes = () => { setYes(true); setDeclined(false); addKiss(); goTo(yesRef) }
  const addKiss = () => { setKisses((k) => k + 1); setBump((b) => b + 1) }
  const measure = () => {
    if (measuring) return
    setMeasuring(true); setPct(0)
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 3500)
      setPct(Math.round(1000 * (1 - Math.pow(1 - p, 3))))
      p < 1 ? requestAnimationFrame(tick) : setMeasuring(false)
    }
    requestAnimationFrame(tick)
  }
  const meterMsg = pct === 0 ? 'Press the button to measure 💗' : METER.find(([lim]) => pct < lim)[1]
  const date = useMemo(today, [])

  return (
    <main>
      <Rain />
      {yes && <Rain n={60} confetti />}

      <section className="screen hero">
        <p className="stamp">🚨 TOP SECRET MISSION 🚨</p>
        <h1>Operation: One Kiss 💋</h1>
        <Scene n={2} size="lg" />
        <p className="lead">Hey Bubu! Your Bacha has an extremely important question for you...</p>
        <button className="btn primary" onClick={start}><Heart size={20} /> Start Mission 💗</button>
      </section>

      {started && (
        <>
          <section className="screen ask" ref={askRef}>
            <div className="card letter">
              <h2>Dear Bubu,</h2>
              <p>I have been thinking about something very important lately...</p>
              {!yes && <Scene n={3} />}
              <p className="big">Would you grant your poor Bacha <b>ONE KISS</b>? 🥺💋</p>
              {!yes ? (
                <>
                  <div className="choices">
                    <button className="btn yes" onClick={sayYes}>YESSS! 💋</button>
                    <button className="btn no" style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
                      onPointerEnter={dodge} onTouchStart={dodge} onClick={dodge}>NO 🙄</button>
                  </div>
                  <p className="no-msg" aria-live="polite">{noCount ? NO_MSGS[(noCount - 1) % NO_MSGS.length] : '\u00a0'}</p>
                  <button className="link" onClick={() => setDeclined(true)}>I'd rather not right now</button>
                  {declined && <p className="gentle">That's completely okay. Your Bacha understands, no pressure, ever. ❤️ The offer stays open forever.</p>}
                </>
              ) : <p className="gentle">Answer received. Scroll down for the celebration! 💗</p>}
            </div>
          </section>

          {yes && (
            <section className="screen yes" ref={yesRef}>
              <Scene n={5} size="lg" />
              <h2 className="glow">YAYYYYY BUBUUUU!!! 😭💗</h2>
              <p className="lead">Your Bacha is officially the happiest person alive!</p>
              <p className="lead small">One kiss successfully requested. More kisses may be negotiated later. 💋</p>
              <div className="cert">
                <p className="cert-top">🎀 💋 🎀</p>
                <h3>OFFICIAL KISS APPROVAL CERTIFICATE</h3>
                <p>This certifies that</p>
                <p className="cert-name">Bubu</p>
                <p>has approved <b>one kiss</b> for Your Bacha 💗</p>
                <p className="cert-date">Date: {date}</p>
              </div>
              <button className="btn primary" onClick={() => downloadCertificate(date)}><Download size={20} /> Download certificate</button>
            </section>
          )}

          <section className="screen">
            <h2 className="title">Our Little World ❤️</h2>
            <div className="scrap">
              {photos.map((p, i) => (
                <figure className="polaroid" key={i} style={{ '--r': `${p.rot}deg` }}>
                  <span className="tape" />
                  <div className="ph"><img src={p.src} alt={p.caption} loading="lazy" style={{ objectPosition: p.pos }} /></div>
                  <figcaption>{p.caption}</figcaption>
                </figure>
              ))}
            </div>
            <Scene n={4} />
          </section>

          <section className="screen">
            <div className="card">
              <h2 className="title sm">How much does Bubu love her Bacha?</h2>
              <Scene n={1} />
              <div className="meter"><div className="fill" style={{ width: `${Math.min(100, pct / 10)}%` }} /><div className="over" style={{ opacity: pct > 100 ? 1 : 0 }} /></div>
              <p className="pct">{pct}%</p>
              <p className="gentle">{meterMsg}</p>
              <button className="btn primary" onClick={measure} disabled={measuring}><Sparkles size={20} /> {pct ? 'Measure again' : 'Measure love'}</button>
            </div>
          </section>

          <section className="screen">
            <div className="card">
              <p className="counter-label">Current kisses owed to Your Bacha:</p>
              <p key={bump} className={`counter ${bump ? 'pop' : ''}`}>{kisses}</p>
              <button className="btn primary" onClick={addKiss}><Plus size={20} /> Add a kiss 💋</button>
              <p className="gentle">{kisses > 9 ? 'Interest is accumulating… 📈' : kisses > 4 ? 'Bacha is doing a happy dance 💃' : 'Tap to add one. Bacha is very patient.'}</p>
            </div>
          </section>

          <section className="screen last">
            <Scene n={6} />
            <button className="btn soft" onClick={() => setMiss(!miss)}>I miss my Bacha 🥺</button>
            {miss && <p className="lead pop">Your Bacha misses you MORE! ❤️</p>}
            <button className="star" onClick={() => setSecret(!secret)} aria-label="Secret message">✨</button>
            {secret && <p className="secret pop">Psst... Your Bacha loves you more than all the stars.</p>}
            <p className="foot">Made with love, by Your Bacha 💗</p>
          </section>
        </>
      )}
    </main>
  )
}
