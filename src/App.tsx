
import { useState } from 'react'
import surah1 from './data/surah1.json'
import type { Surah } from './types/quran'
import AyahView from './components/AyahView'
import GrammarDrawer from './components/GrammarDrawer'

export default function App() {
  const [activeTerm, setActiveTerm] = useState<string | null>(null)
  const surah = surah1 as unknown as Surah

  return (
    <div style={{ padding: 24 }}>
      <h1>{surah.name}</h1>
      {surah.ayahs.map(a => (
        <AyahView key={a.ayahNo} ayah={a} onTermClick={setActiveTerm} />
      ))}
      <GrammarDrawer termId={activeTerm} onClose={() => setActiveTerm(null)} />
    </div>
  )
}
