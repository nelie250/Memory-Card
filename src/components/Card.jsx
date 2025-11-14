import React from 'react'

export default function Card({ card, onClick }) {
  return (
    <div className="card" onClick={onClick} role="button" tabIndex={0}>
      <div className="card-image">
        <img src={card.image} alt={card.name} />
      </div>
      <div className="card-body">
        <h3>{card.name}</h3>
        <p>#{card.id}</p>
      </div>
    </div>
  )
}
