import React from 'react'
import '../App.css'
import './MemoryHeader.css'
import './MemoryGame.css'

const MemoryHeader = ({score, moves, onReset}) => {
  const handleResetClick = () => {
    onReset();
    window.location.reload();
  };

  return (
    <div className='header'>
        <h1>141 Memory Game</h1>
        <div className='header-info'>
          <p>Schot: <span>{score}</span> | Hody: <span>{moves}</span></p>
        </div>
        <button className='reset-button' onClick={handleResetClick}>Zanovo</button>
      </div>
  )
}

export default MemoryHeader