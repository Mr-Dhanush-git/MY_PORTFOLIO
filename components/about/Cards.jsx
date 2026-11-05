
import React from 'react';
import { aboutCards } from '../../constants/node';
import Scroll from './Scroll';
import NewbieCard from '../NewbieCard';

const Cards = () => {
  return (
    <div className="spot relative">
      {aboutCards.map((card) => (
        <NewbieCard
          key={card.no}
          card={card}
        />

      ))}
    </div>
  );
};

export default Cards;
    