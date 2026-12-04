
import React from 'react';
import { aboutCards } from '../../constants/node';
import Scroll from './Scroll';
import NewbieCard from '../NewbieCard';

const Cards = () => {
  return (
    <div className="relative grid grid-cols-2 gap-y-15 px-5 md:px-18 py-3 w-full">
      {aboutCards.map((card , index) => {
        const isRight = index % 2 === 0;

        return (
          <React.Fragment key={card.no}>
            <div 
              key={card.no}
              className={`
                col-span-1 w-full flex
                ${isRight
                  ? 'col-start-2 justify-end pr-4 md:pr-12'
                  : 'col-start-1 justify-start pl-4 md:pl-12'
                }
                `}
            >

              <NewbieCard card={card}/>
            </div>

            <div 
            className={`
              col-span-1 row-start-${index+1}
              flex items-center justify-center
              ${isRight ? 'col-start-1' : 'col-start-2'}
              `}
              >

            </div>

          </React.Fragment>
        )

      })}
    </div>
  );
};

export default Cards;
    