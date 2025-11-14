import React from 'react'
import Card from './Card'

export default function CardGrid({ cards, onCardClick }) {
  return (
    <section className="grid">
      {cards.length === 0 && <div className="loading">Loading cards…</div>}
      {cards.map((c) => (
        <Card key={c.id} card={c} onClick={() => onCardClick(c.id)} />
      ))}
    </section>
  )
}
