'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import ScrollTrigger from 'gsap/ScrollTrigger'
import React, { useRef } from 'react'

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger)

const Proheading = () => {
  const headRef = useRef(null)
  const titleRef = useRef(null)

  useGSAP(()=> {
    const split = new SplitText(titleRef.current,{
      type: 'chars',
    })

      split.chars.forEach((char) => {
        char.classList.add('techchar')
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
      return () => split.revert()

  }, { scope: headRef })

  return (
    <div 
        ref={headRef} 
        className=' px-6 md:px-20 pt-12 md:pt-1'>
      
      <div className='mb-2'>
        <span className='techclass text-[10px] bg-[#464646] italic font-bold border border-black rounded-full px-3 py-1 font-[CustomMontserrat] text-white'>SELECTED WORK</span>
      </div>

      <h1 
        ref={titleRef}
        className='techclass text-[clamp(60px,6vw,70px)] font-bold italic font-[CustomMontserrat] text-white'>Things I've built</h1>
    </div>
  )
}

export default Proheading
