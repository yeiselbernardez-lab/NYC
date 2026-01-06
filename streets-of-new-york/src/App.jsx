import './App.css'
import { useMemo, useState } from 'react'
import { CHARACTER_TYPES } from './characterTypes.js'
import { StreetScene } from './components/StreetScene.jsx'

function App() {
  const [characters, setCharacters] = useState([])

  const lanes = useMemo(() => [0, 1, 2, 3, 4], [])

  function createId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID()
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`
  }

  function rand(min, max) {
    return Math.random() * (max - min) + min
  }

  function spawn(typeKey) {
    setCharacters((prev) => {
      const lane = lanes[prev.length % lanes.length]
      const next = {
        id: createId(),
        typeKey,
        lane,
        durationSec: rand(7.5, 12.5),
        delaySec: rand(0, 0.25),
        scale: rand(0.92, 1.06),
      }
      return [...prev, next]
    })
  }

  function removeCharacter(id) {
    setCharacters((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="page">
      <button type="button" className="titleButton" disabled aria-label="The Streets of New York">
        THE STREETS OF NEW YORK
      </button>

      <StreetScene characters={characters} onCharacterExit={removeCharacter} />

      <div className="controls" role="group" aria-label="Spawn characters">
        {CHARACTER_TYPES.map((t) => (
          <button
            key={t.key}
            type="button"
            className="spawnButton"
            onClick={() => spawn(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default App
