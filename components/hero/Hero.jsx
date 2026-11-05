import React from 'react'
import Herotext from './Herotext'
import HeroCard from './HeroCard'
import Heromodel from './Heromodel'

const Hero = () => {
  return (
    <section className='relative w-full h-full  flex justify-between items-center'>
      <HeroCard/>
      <Heromodel/>
    </section>
  )
}

export default Hero
