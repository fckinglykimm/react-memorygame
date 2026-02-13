import React from 'react'
import '../App.css'
import './MemoryGame.css'
import './Card.css'


const Card = ({card, index, isFlipped, onClick}) => {
  const handleClick = () => {
    onClick(index);
  };

  return (
    <div className='card' onClick={handleClick}>
      {isFlipped ? (
        <img src={card} alt='card image' className='card-back'/>
      ) : (
        <div className='card-front'>?</div>
      )}
    </div>
  )
}

export default Card