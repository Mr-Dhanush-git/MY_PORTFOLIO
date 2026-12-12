import { div } from 'motion/react-client'
import React from 'react'

const Techcard = () => {
  return (
    <div className='px-20'> 
        <div className='h-[100px]  w-[300px]'>
            <div  className=" relative min-h-[60px] sm:min-h-[60px] h-full  w-full transition-transform duration-200 ease-out transform-gpu z-20 " >    
                {/* shodow */}
                <div className='transition-transform  duration-200 ease-out transform-gpu absolute h-50 w-full rounded-2xl  bg-black/30 left-50 top-50 blur-2xl pointer-events-none'></div>
                    {/* bg-card */}
                    <div  className='z-30 relative min-h-[30px] h-full sm:min-h-[40px] w-full  rounded-[2.2rem] border 
                                border-black/[0.025] 
                                bg-[#f6f5f1] 
                                backdrop-blur-[50px] 
                                px-6
                                sm:px-10 
                                py-7 
                                shadow-[0_8px_25px_rgba(0,0,0,0.08)]
                            '
                            ></div>
            
                            <div             
                            className='
                                z-10
                                absolute 
                                inset-0 
                                translate-x-3  
                                bg-[#1111] 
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
