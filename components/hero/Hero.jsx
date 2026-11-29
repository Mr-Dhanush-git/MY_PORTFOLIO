import React from 'react'
import Herotext from './Herotext'
import HeroCard from './HeroCard'
import Heromodel from './Heromodel'

const Hero = () => {
  return (
    <section className=' relative w-full flex-1 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-center max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 gap-8  lg:py-0 lg:gap-0'>
      <div className='relative z-20 w-full flex justify-center lg:justify-start'>
        <HeroCard/>
      </div>
      <div className='relative z-10 w-full flex justify-center'>
        <Heromodel/>
      </div>
    </section>
  )
}

export default Hero
