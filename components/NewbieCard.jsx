import { div } from 'motion/react-client'
import React from 'react'
// import card from '../constants/node.js'

const NewbieCard = ({card}) => {
  return (
    <article className='relative z-10 w-full max-w-[430px] min-h-[360px] rounded-2xl bg-[#deded5] p-7 md:p-9 flex flex-col gap-5 font-[CustomMontserrat] shadow-sm transition-all duration-500 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-black/50'>
        <div className='flex items-center justify-between'>
          <span className='text-sm font-bold opacity-50'>
            JOURNEY / {card.no.padStart(2,'0')}
          </span>

          {/* <span className='text-xs border border-black/30 rounded-full px-3 py-1'>
              0{card.no} -- 05
          </span> */}
        </div>

        <h2 className='text-2xl md:text-3xl font-bold italic leading-tight duration-500 ease-out hover:scale-[1.05] hover:translate-x-1'>
          {card.heading}
        </h2>

        <p className='text-sm md:text-base leading-relaxed  text-black/70 '>
            {card.content}
        </p>

        {card.highlights?.length > 0 && (
          <div className='mt-auto pt-4 border-t border-black/20'>
            <ul className='flex flex-col gap-2 '>
                {card.highlights.map((item, index) => (
                  <li 
                    key = {index}
                    className='text-sm font-medium flex gap-2 transition-all duration-500 ease-out hover:scale-[1.05] hover:translate-x-1 hover:text-black'>
                    <span>↗</span>
                    <span>{item}</span>
                  </li>
                ))}
            </ul>
          </div>
        )}

    </article>  
  )
}

export default NewbieCard
