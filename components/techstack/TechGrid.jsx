import React from 'react'
import { techStack } from '../../constants/node'
import Techcard from './Techcard'

const TechGrid = () => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 px-20 pb-15 w-full'>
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
