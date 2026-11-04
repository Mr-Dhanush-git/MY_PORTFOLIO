
import React from 'react';
import { aboutCards } from '../../constants/node';
import Scroll from './Scroll';

const Cards = () => {
  return (
    <div className="spot">

      <div className="row bg-[#deded5] rounded-2xl h-110 w-120 p-6 flex flex-col gap-2 font-[CustomMontserrat] italic relative -top-140 left-230">
        <h2 className=' text-[30px] font-semibold'>{aboutCards[0].heading}</h2>
        <p className=''>{aboutCards[0].content}</p>
      </div>

      <div className="row bg-[#deded5] rounded-2xl h-110 w-120 p-6 flex flex-col gap-2 font-[CustomMontserrat] italic relative -top-120 left-30">
        <h2 className=' text-[30px] font-semibold'>{aboutCards[1].heading}</h2>
        <p>{aboutCards[1].content}</p>
      </div>

      <div className="row bg-[#deded5] rounded-2xl h-110 w-120 p-6 flex flex-col gap-2 font-[CustomMontserrat] italic relative -top-110 left-230">
        <h2 className='text-[30px] font-semibold'>{aboutCards[2].heading}</h2>
        <p>{aboutCards[2].content}</p>
      </div>

      <div className="row bg-[#deded5] rounded-2xl h-110 w-120 p-6 flex flex-col gap-2 font-[CustomMontserrat] italic relative bottom-100 left-30">
        <h2 className=' text-[30px] font-semibold'>{aboutCards[3].heading}</h2>
        <p>{aboutCards[3].content}</p>
      </div>

      <div className="row bg-[#deded5] rounded-2xl h-110 w-120 p-6 flex flex-col gap-2 font-[CustomMontserrat] italic relative -top-100 left-230">
        <h2 className=' text-[30px] font-semibold'>{aboutCards[4].heading}</h2>
        <p>{aboutCards[4].content}</p>
      </div>

      <div className='svg'>
        <Scroll/>
      </div>
    </div>
  );
};

export default Cards;
    