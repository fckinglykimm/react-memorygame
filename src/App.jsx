import React, { useState } from 'react'
import './App.css'
import MemoryHeader from './components/MemoryHeader.jsx'
import MemoryGame from './components/MemoryGame.jsx'

const App = () => {
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);

  const handleReset = () => {
    setScore(0);
    setMoves(0);
  };

  const handleMatchFound = () => {
    setScore(score + 1);
  };

  const handleMove = () => {
    setMoves(moves + 1);
  };
    if(score === 8){
    alert("pabeda 141! pozdravlyayu ti sasahoybist");
    window.location.reload();
    
  }

  return (
    <div className='App'>
      <MemoryHeader score={score} moves={moves} onReset={handleReset} />
      <MemoryGame onMatch={handleMatchFound} onMove={handleMove} />
    </div>
  )
}

export default App