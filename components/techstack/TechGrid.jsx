import React from 'react'
import { techStack } from '../../constants/node'
import Techcard from './Techcard'

const TechGrid = () => {
  return (
    <div className='flex pt-4 w-full grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 items-center content-center gap-x-12 gap-y-12 px-6 md:px-30 '>
      {techStack.map((tech) => (
        <Techcard 
            key={tech.id}
            name={tech.name}
            logo={tech.logo}
            category={tech.category}
        />
      ))}
    </div>
  )
}

export default TechGrid
