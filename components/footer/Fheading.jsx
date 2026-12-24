
'use client'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'
import React, { useRef } from 'react'
import { GoArrowUpRight } from 'react-icons/go'

gsap.registerPlugin(useGSAP , ScrollTrigger , SplitText)

const Fheading = () => {

    const titleRef = useRef(null)
    const headRef = useRef(null)

    useGSAP(() => {
        const split = new SplitText(titleRef.current , {
            type: 'chars',
        })

        gsap.from(split.chars, {
            yPercent: 100,
            opacity: 0,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.04,


            scrollTrigger: {
                trigger:headRef.current,
                start : 'top 60%',
                toggleActions: 'play none none none',
            },
        })

        return () => split.revert()

    } , {scope: headRef})


  return (
    <div ref={headRef} className='w-full'>

      <div className='flex flex-col gap-5 mb-10 md:mb-12'>

        <span className='text-xs tracking-[0.2em] text-neutral-500'>
          HAVE A PROJECT IN MIND?
        </span>

        <p className='text-base md:text-lg max-w-md text-neutral-600 leading-relaxed'>
          Have an idea, an opportunity, or just want to connect?
          My inbox is always open.
        </p>

        <a
          href="mailto:dhanushchinthalapudi@gmail.com"
          className='group flex items-center gap-3 w-fit border border-[#1c1c1c] rounded-full px-6 py-3 text-sm uppercase transition-all duration-300 hover:bg-[#1c1c1c] hover:text-white mt-10'
        >
          Let's Talk
          <GoArrowUpRight className='text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1' />
        </a>

      </div>

      <h1
        ref={titleRef} 
        className='text-[clamp(3.5rem,16vw,18rem)] leading-[0.78] font-black tracking-[-0.075em] uppercase whitespace-nowrap'
        >
        Let's Talk
      </h1>

    </div>
  )
}

export default Fheading
