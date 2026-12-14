'use client'
import { div } from 'motion/react-client'
import React from 'react'
import { useRef } from 'react'
import Image from 'next/image'

const Techcard = ({ name, logo, category }) => {

    const cardRef = useRef(null)
    const tiltRef = useRef(null)

    const handleMouseMove = (e) => {
        const tilt = tiltRef.current
        const card = cardRef.current

        if (!card || !tilt) return 

        const rect = card.getBoundingClientRect()

        const x = e.clientX - rect.left 
        const y = e.clientY - rect.top

        const centerX = rect.width / 2
        const centerY = rect.height / 2

        const rotateX = ((y - centerY) / centerY)* -6
        const rotateY = ((x - centerX) / centerX) * 6

        tilt.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale3d(1.02, 1.02, 1.02)
        `
    }
    const handleMouseLeave = () => {
        const tilt = tiltRef.current
        if (!tilt) return 

        tilt.style.transform = `
        perspective(1000px)
        rotateX(0deg)
        rotateY(0deg)
        scale3d(1, 1, 1)`
    }


  return (
    <div className='tech-card w-full'> 

        <div className='relative h-[100px]  w-full'>

            <div 
                ref={tiltRef}  
                className="relative min-h-[60px] sm:min-h-[60px] h-full  w-full transition-transform duration-200 ease-out transform-gpu z-20 " 
            >    

                {/* shodow */}
                {/* <div 
                    className=
                        'transition-transform duration-200 ease-out transform-gpu absolute h-50 w-full rounded-2xl  bg-black/30 left-50 top-50 blur-2xl pointer-events-none'
                ></div> */}
                    {/* main-card */}
                    <div 
                        ref = {cardRef} 
                        onMouseMove={handleMouseMove} 
                        onMouseLeave={handleMouseLeave}  
                        className=' 
                                z-30 relative min-h-[100px] flex items-center gap-4 h-full sm:min-h-[40px] w-full  rounded-[2.2rem] border 
                                border-black/[0.15] 
                                bg-[#f6f5f1] 
                                backdrop-blur-[50px] 
                                px-5
                                sm:px-10 
                                py-7 
                                shadow-[0_8px_25px_rgba(0,0,0,0.08)]
                            '
                            >   
                                <div className='w-full h-full flex items-center gap-4'>
                                    <div className='gap-4 h-12 w-12 shrink-0'>
                                        <Image 
                                            src={logo}
                                            alt={`${name} logo`}
                                            width={48}
                                            height={48}
                                            className='object-contain'

                                            ></Image>
                                    </div>
                                    
                                        <div className='flex-1 min-w-0 text-lg font-bold font-[CusomMontserrat]'>
                                            {name}
                                        </div>

                                        {/* category */}
                                        <span className=' shrink-0 rounded-lg bg-black/[0.05] px-3 py-1.5 text-xs text-black/50 whitespace-nowrap'>
                                            {category}
                                        </span>
                                </div>
      
                            </div>
                            {/* Offset Backing Plate */}
                            <div             
                            className='
                                z-10
                                absolute 
                                inset-0 
                                translate-x-3  
                                bg-[#00000049] 
                                translate-y-3 
                                rounded-[2.2rem]
                                
                                '
                            ></div>
            
                        </div>
        </div>
    </div>
  )
}

export default Techcard
