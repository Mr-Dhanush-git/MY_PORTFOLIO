import React from 'react'
import HeroCard from '../hero/HeroCard'
import Heading from './Heading'
import Scroll from './Scroll'
import Cards from './Cards'

const About = () => {
  return (
    <div className=''>
      <Heading/>
      <Cards/>

      <div className='svg'>
        <Scroll/>
      </div>
    </div>
  )
}

export default About
