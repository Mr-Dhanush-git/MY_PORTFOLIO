'use client'
import React from 'react'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SplitText from 'gsap/SplitText.js'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger)

const Heading = () => {
  const headRef = useRef(null)
  const titleRef = useRef(null)

    useGSAP(() => {
      const split = new SplitText(titleRef.current, {
        type: "chars",
      });

      split.chars.forEach((char) => {
        char.classList.add('tech-char')
      })

  
      gsap.from(split.chars, {
        yPercent: 100,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.04,
  
        scrollTrigger: {
          trigger: headRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
  
      return () => split.revert();
  
    }, { scope: headRef });


  return (
    <div ref={headRef} className=' px-6 md:px-20 pt-12 md:pt-16'>
      
      <div className='mb-2'>
        <span className='techclass text-[10px] bg-gray-200 italic font-bold border border-black/30 rounded-full px-3 py-1'>TECHNOLOGIES & TOOLS</span>
      </div>

      <h1 
        ref={titleRef}
        className='techclass text-[clamp(60px,6vw,70px)] font-bold italic font-[CustomMontserrat]'>What I Work With</h1>
    </div>
  )
}

export default Heading
