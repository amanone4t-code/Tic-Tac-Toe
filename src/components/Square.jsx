function Square({ value, onClick, isWinner, disabled }) {
  const valueClass = value === 'X' ? 'square-x' : value === 'O' ? 'square-o' : ''
  const winnerClass = isWinner ? 'square-winner' : ''
  const filledClass = value ? 'square-filled' : ''
  const disabledClass = disabled ? 'square-disabled' : ''

  return (
    <button
      id={`square-${value || 'empty'}`}
      onClick={onClick}
      disabled={disabled}
      className={`square-btn ${valueClass} ${winnerClass} ${filledClass} ${disabledClass}`}
    >
      {value}
    </button>
  )
}

export default Square