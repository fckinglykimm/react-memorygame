import React, { useState} from 'react'
import '../App.css'
import { cardValues } from '../cardValues.js'
import './MemoryGame.css'
import Card from './Card.jsx'

const MemoryGame = ({ onMatch, onMove }) => {
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [disabled, setDisabled] = useState(false);

  const handleCardClick = (index) => {
    if (disabled || flipped.includes(index) || matched.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);
    
    if (newFlipped.length === 2) {
      setDisabled(true);
      onMove();
      
      if (cardValues[newFlipped[0]] === cardValues[newFlipped[1]]) {
        setMatched([...matched, newFlipped[0], newFlipped[1]]);
        onMatch();
        setFlipped([]);
        setDisabled(false);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setDisabled(false);
        }, 1000);
      }
    }
  };

  return (
    <div className='cards-grid'>
      {cardValues.map((card, index)=>(
        <Card 
          card={card} 
          key={index}
          index={index}
          isFlipped={flipped.includes(index) || matched.includes(index)}
          onClick={handleCardClick}
        />
      ))}
    </div>
  )
}

export default MemoryGame