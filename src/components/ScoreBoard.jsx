import { useEffect, useRef, useState } from 'react'

function ScoreCard({ label, value, className }) {
  const [bump, setBump] = useState(false)
  const prevValue = useRef(value)

  useEffect(() => {
    if (value !== prevValue.current) {
      setBump(true)
      prevValue.current = value
      const timer = setTimeout(() => setBump(false), 400)
      return () => clearTimeout(timer)
    }
  }, [value])

  return (
    <div className={`score-card ${className}`}>
      <span className="score-label">{label}</span>
      <span className={`score-value ${bump ? 'score-bump' : ''}`}>{value}</span>
    </div>
  )
}

function ScoreBoard({ scores }) {
  return (
    <div className="scoreboard">
      <ScoreCard label="X Wins" value={scores.x} className="score-card-x" />
      <ScoreCard label="Draws" value={scores.draws} className="score-card-draw" />
      <ScoreCard label="O Wins" value={scores.o} className="score-card-o" />
    </div>
  )
}

export default ScoreBoard
