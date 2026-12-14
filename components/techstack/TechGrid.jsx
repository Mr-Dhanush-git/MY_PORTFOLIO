
'use client'

import React, { useRef } from 'react'
import { techStack } from '../../constants/node'
import Techcard from './Techcard'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)


const TechGrid = () => {
  const gridRef = useRef(null)

    useGSAP(() => {

      const cards = gsap.utils.toArray('.tech-card')

      gsap.fromTo(cards,
        {
          y: 70,
          opacity: 0,
          scale: 0.85,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'back.out(1.7)',
          stagger: 0.12,

          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )

    }, { scope: gridRef })



  return (
    <div 
        ref={gridRef}
        className='flex pt-4 w-full grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 items-center content-center gap-x-12 gap-y-12 px-6 md:px-30 '>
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
