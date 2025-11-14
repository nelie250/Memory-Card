import React from 'react'

export default function Scoreboard({ score, best }) {
  return (
    <div className="scoreboard">
      <div className="score">Score: <strong>{score}</strong></div>
      <div className="best">Best Score: <strong>{best}</strong></div>
    </div>
  )
}
