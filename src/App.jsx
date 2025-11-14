import React, { useEffect, useState, useCallback } from 'react'
import Scoreboard from './components/Scoreboard'
import CardGrid from './components/CardGrid'
import { fetchPokemonCards } from './api/pokemon'

function shuffleArray(array) {
  const arr = array.slice()
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export default function App() {
  const [cards, setCards] = useState([])
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => Number(localStorage.getItem('bestScore') || 0))
  const [clickedSet, setClickedSet] = useState(new Set())

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const data = await fetchPokemonCards(12)
        if (!mounted) return
        setCards(shuffleArray(data))
      } catch (err) {
        console.error('Failed to fetch cards', err)
      }
    })()
    return () => (mounted = false)
  }, [])

  const handleCardClick = useCallback(
    (id) => {
      // shuffle immediately
      setCards((prev) => shuffleArray(prev))

      setClickedSet((prev) => {
        if (prev.has(id)) {
          // clicked before -> reset score and clear set
          setScore(0)
          return new Set()
        }

        const next = new Set(prev)
        next.add(id)

        setScore((s) => {
          const newScore = s + 1
          setBest((prevBest) => {
            if (newScore > prevBest) {
              localStorage.setItem('bestScore', String(newScore))
              return newScore
            }
            return prevBest
          })
          return newScore
        })

        return next
      })
    },
    [setCards]
  )

  return (
    <div className="app">
      <header className="hero">
        <h1>Memory Cards</h1>
        <p>Click unique cards to increase your score. Click the same card twice and your score resets.</p>
      </header>

      <Scoreboard score={score} best={best} />

      <main>
        <CardGrid cards={cards} onCardClick={handleCardClick} />
      </main>

      <footer className="footer">
        <p>Images from <a href="https://pokeapi.co/">PokeAPI</a>. Built with React + Vite.</p>
      </footer>
    </div>
  )
}
