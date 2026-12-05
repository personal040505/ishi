// Two recurring characters: white cat = Bubu (pink bow), orange cat = Your Bacha.
const COL = { white: ['#fffaf5', '#ecc9d4'], orange: ['#ffb26b', '#e58a3c'] }
const ink = '#5b3a4a'

export function Cat({ c = 'white', mood = 'happy' }) {
  const [f, s] = COL[c]
  const open = [46, 74].map((x) => (
    <g key={x}><circle cx={x} cy="56" r="6" fill={ink} /><circle cx={x + 2} cy="53.5" r="2" fill="#fff" /></g>
  ))
  const arcs = <path d="M38 58q7-10 14 0M68 58q7-10 14 0" stroke={ink} strokeWidth="3.2" fill="none" strokeLinecap="round" />
  const eyes = mood === 'happy' || mood === 'kiss' ? arcs : open
  const mouth = mood === 'kiss'
    ? <ellipse cx="60" cy="72" rx="3" ry="3.6" fill="#ff7aa2" />
    : mood === 'cry'
      ? <path d="M52 76q8-8 16 0" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
      : <path d="M53 70q3.5 5 7 0q3.5 5 7 0" stroke={ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
  return (
    <svg viewBox="0 0 120 125" className="cat-svg" role="img" aria-label={c === 'white' ? 'Bubu the white cat' : 'Bacha the orange cat'}>
      <ellipse cx="60" cy="102" rx="34" ry="22" fill={f} stroke={s} strokeWidth="2.5" />
      <path d="M92 108q26 2 20-26" stroke={s} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M26 44L32 8l30 20zM94 44L88 8 58 28z" fill={f} stroke={s} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M33 34l2-16 13 9zM87 34l-2-16-13 9z" fill="#ffc2d4" />
      <ellipse cx="60" cy="58" rx="42" ry="35" fill={f} stroke={s} strokeWidth="2.5" />
      {c === 'orange' && <path d="M60 24v10M50 26l2 8M70 26l-2 8" stroke={s} strokeWidth="3" strokeLinecap="round" />}
      {eyes}
      <ellipse cx="34" cy="68" rx="7" ry="4.5" fill="#ff9db8" opacity=".75" />
      <ellipse cx="86" cy="68" rx="7" ry="4.5" fill="#ff9db8" opacity=".75" />
      <path d="M57 63h6l-3 4z" fill="#ff7aa2" />
      {mouth}
      {mood === 'cry' && <><path className="tear" d="M40 66q-5 10 0 14q5-4 0-14z" fill="#8fd3ff" /><path className="tear t2" d="M80 66q-5 10 0 14q5-4 0-14z" fill="#8fd3ff" /></>}
      <ellipse cx="42" cy="118" rx="11" ry="7" fill={f} stroke={s} strokeWidth="2.2" />
      <ellipse cx="78" cy="118" rx="11" ry="7" fill={f} stroke={s} strokeWidth="2.2" />
      {c === 'white' && <g transform="translate(86 14) rotate(18)"><path d="M0 0q-12-9-14 2q2 9 14-2zM0 0q12-9 14 2q-2 9-14-2z" fill="#ff7aa2" /><circle r="3.5" fill="#ff4f86" /></g>}
    </svg>
  )
}

const scenes = {
  1: { a: 'blush', b: 'blush', ta: 7, tb: -7, fx: '💗', cls: '' },
  2: { a: 'kiss', b: 'kiss', ta: 10, tb: -10, fx: '💋', cls: 'close' },
  3: { a: 'blush', b: 'cry', ta: 4, tb: 0, fx: '🥺', cls: 'sad' },
  4: { a: 'happy', b: 'happy', ta: 3, tb: -3, fx: '🐾', cls: 'paws' },
  5: { a: 'happy', b: 'happy', ta: 12, tb: -12, fx: '🎉', cls: 'close hug' },
  6: { a: 'blush', b: 'blush', ta: 0, tb: -8, fx: '💌', cls: 'letter' },
}

export function Scene({ n, size = 'md' }) {
  const s = scenes[n]
  return (
    <div className={`scene ${size} ${s.cls}`}>
      <span className="fx f1">{s.fx}</span><span className="fx f2">💗</span><span className="fx f3">✨</span>
      <div className="pet a" style={{ '--t': `${s.ta}deg` }}><Cat c="white" mood={s.a} /></div>
      <div className="pet b" style={{ '--t': `${s.tb}deg` }}><Cat c="orange" mood={s.b} /></div>
      {n === 4 && <span className="holding">💞</span>}
      {n === 6 && <span className="letter-ico">💌</span>}
    </div>
  )
}
