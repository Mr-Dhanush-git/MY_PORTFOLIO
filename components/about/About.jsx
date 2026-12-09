import React from 'react'
import HeroCard from '../hero/HeroCard'
import Heading from './Heading'
import Scroll from './Scroll'
import Cards from './Cards'
import { section } from 'motion/react-client'
import Fimages from './Fimages'

const About = () => {
  return (

    <section id='about' className='relative w-full'>
        <Heading/>

        <div className='journey-container relative isolate w-full'>
          <Scroll/>
          <Cards/>
          <Fimages/>
        </div>
  
    </section>
  )
}

export default About
