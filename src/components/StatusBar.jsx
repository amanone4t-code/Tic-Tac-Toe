function StatusBar({ winner, isDraw, xIsNext }) {
  if (winner) {
    return (
      <div className="status-bar winner-status">
        <span className={`player-indicator ${winner === 'X' ? 'x-player' : 'o-player'}`}>
          {winner}
        </span>
        <span>wins!</span>
      </div>
    )
  }

  if (isDraw) {
    return (
      <div className="status-bar draw-status">
        It&apos;s a draw!
      </div>
    )
  }

  return (
    <div className="status-bar">
      <span className={`player-indicator ${xIsNext ? 'x-player' : 'o-player'}`}>
        {xIsNext ? 'X' : 'O'}
      </span>
      <span>&apos;s turn</span>
    </div>
  )
}

export default StatusBar
