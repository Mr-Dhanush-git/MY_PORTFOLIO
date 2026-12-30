import React from 'react'

const Herotext = () => {
  return (
    <div className='font-[CustomMontserrat] italic absolute top-4 left-5 right-5 sm:left-7 sm:right-7 lg:top-10 lg:left-10 lg:right-auto z-100'>
      <h1 className='text-[21px] italic tracking-[-0.02em] leading-[1.3] sm:text-[26px] lg:text-[30px]'>
        Hi 👋, I'm Dhanush Chinthalapudi
      </h1>

      <p className=' lg:mt-3 max-w-[550px] text-[16px] leading-[1.5] tracking-[-0.01em] text-[#827673] sm:text-[19px] lg:text-[25px]'
      >
        Passionate about building scalable
        backend systems, AI-powered applications,
        and modern web experiences that solve
        real-world problems.

    </p>
    </div>
  )
}

export default Herotext
