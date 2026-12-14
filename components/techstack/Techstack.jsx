import React from 'react'
import Heading from './Heading'
import Techcard from './Techcard'
import TechGrid from './TechGrid'

const Techstack = () => {
  return (
    <section
      id = "techstack"
      className='relative min-h-screen w-full bg-[] flex flex-col'
    >
      <Heading/>
      <TechGrid/>
    </section>
  )
}

export default Techstack
