import { useState, useCallback } from "react"
import Square from "./Square"
import StatusBar from "./StatusBar"
import ScoreBoard from "./ScoreBoard"

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] }
    }
  }
  return null
}

function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [scores, setScores] = useState({ x: 0, o: 0, draws: 0 })

  const result = calculateWinner(squares)
  const winner = result?.winner || null
  const winningLine = result?.line || []
  const isDraw = !winner && squares.every(Boolean)
  const gameOver = !!winner || isDraw

  const handleClick = useCallback((index) => {
    if (squares[index] || gameOver) return

    const nextSquares = [...squares]
    nextSquares[index] = xIsNext ? "X" : "O"
    setSquares(nextSquares)

    // Check if this move wins or draws
    const newResult = calculateWinner(nextSquares)
    if (newResult) {
      setScores(prev => ({
        ...prev,
        [newResult.winner.toLowerCase()]: prev[newResult.winner.toLowerCase()] + 1,
      }))
    } else if (nextSquares.every(Boolean)) {
      setScores(prev => ({ ...prev, draws: prev.draws + 1 }))
    }

    setXIsNext(!xIsNext)
  }, [squares, xIsNext, gameOver])

  function handleRestart() {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }

  function handleResetScores() {
    setScores({ x: 0, o: 0, draws: 0 })
    handleRestart()
  }

  return (
    <div className="glass-panel">
      <StatusBar winner={winner} isDraw={isDraw} xIsNext={xIsNext} />

      <div className="board-grid" id="game-board">
        {squares.map((square, index) => (
          <Square
            key={index}
            value={square}
            onClick={() => handleClick(index)}
            isWinner={winningLine.includes(index)}
            disabled={gameOver}
          />
        ))}
      </div>

      <ScoreBoard scores={scores} />

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <button
          className="btn-restart"
          onClick={handleRestart}
          id="restart-btn"
        >
          {gameOver ? 'Play Again' : 'Restart'}
        </button>
        {(scores.x > 0 || scores.o > 0 || scores.draws > 0) && (
          <button
            className="btn-reset-scores"
            onClick={handleResetScores}
            id="reset-scores-btn"
          >
            Reset Scores
          </button>
        )}
      </div>
    </div>
  )
}

export default Board