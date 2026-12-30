import React from 'react'
import Herotext from './Herotext'
import HeroCard from './HeroCard'
import Heromodel from './Heromodel'

const Hero = () => {
  return (
    <section className='relative w-full flex-1 min-h-0 grid grid-cols-1 grid-rows-1 lg:grid-cols-[1.1fr_0.9fr] items-center max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 gap-0  pt-20 sm:pt-32 lg:pt-0 lg:gap-0'>
      <div className=' relative z-10 w-full h-full min-h-0 flex justify-center items-center lg:col-start-2 lg:row-start-1 col-start-1 row-start-1'>
        <Heromodel/>
      </div>
      <div className='relative col-start-1 row-start-1  z-20 w-full h-full min-h-0 flex justify-center items-center lg:col-start-1 lg:row-start-1 lg:justify-start'>
        <HeroCard/>
      </div>
    </section>
  )
}

export default Hero
