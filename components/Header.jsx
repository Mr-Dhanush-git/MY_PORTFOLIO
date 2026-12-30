'use client'
import gsap from 'gsap'
import { RiAtLine} from 'react-icons/ri';
import { GoArrowUpRight } from "react-icons/go";
import React, { useState , useRef } from 'react'
import { roles , socialLinks ,} from '../constants/node'
import { useGSAP } from '@gsap/react'
import Navbar from './Navbar';

const Header = () => {
  const tagRef = useRef(null);
  // const [scale, setScale] = useState(false);
  const [isOpen , setIsOpen] = useState(false);

  const ref  = useRef(null);
  const atRef = useRef(null);

  const handleScale = ()=>{
    const nextState = !isOpen;

   gsap.to(ref.current, {
    opacity: nextState ? 1 : 0,
    scale: nextState ? 1 : 0,
    duration: 0.4,
    ease: "power2.out",
   });

   setIsOpen(nextState);
  }

  const handleOpenPDF = ()=>{
    window.open('/Ch_Dhanush_Resume.pdf' , '_blank')
  }


  useGSAP(() => {
        const tl = gsap.timeline({ repeat: Infinity });
        tl.to(tagRef.current, {
            top: "-100%",
            duration: 0.4,
            delay: 3
        })
        .to(tagRef.current, {
            top: "-200%",
            duration: 0.4,
            delay: 3
        })
        .to(tagRef.current, {
            top: "-300%",
            duration: 0.4,
            delay: 3
        })
        .to(tagRef.current, {
            top: "0%",
            duration: 0.4,
            delay: 3
        })
        .to(tagRef.current, {
            top: "0%",
            duration: 0.4,
            delay: 0.1
        })
    },[])


  return (
    <section id='home' className=''>
            {/* cneter */}
            
      <header className=' px-20 py-6 z-[100] w-full '>
            <div className='relative'>
                  <Navbar/>
            </div>

      <div className='flex justify-between w-full items-center '>
        {/* left part */}
        <div className='relative flex items-center gap-1 '>
          <span className='font-montserrat tracking-[0.04em] italic text-2xl'>Dhanush</span>
        <div className='relative top-1 bg-gray-500 w-1.5 h-1.5 rounded-full '></div>


          <div className='relative overflow-hidden'>

            <span className='text-[16px] invisible italic block whitespace-nowrap leading-normal'>
              {roles[3]}
            </span>

            <div 
              ref = {tagRef}
              className='absolute top-0 left-0 '
              >
                {roles.map((role , ind) => (
                  <span
                  key = {ind}
                  className='text-[16px] block whitespace-nowrap italic leading-normal'>
                    {role}
                  </span>
                ))}
            </div>
          </div>
        </div>
        


        {/* right part */}
        <nav className = "relative flex justify-between items-center">
          
          <div className = "relative flex justify-between items-center">
            <div className = "relative rounded-full p-1">

              <a
              onClick = {handleScale}
              className='tooltipParent cursor-pointer'
              >
              <span
              ref = {atRef}
              size={24}
              className='text-2xl italic cursor-pointer'
              >@</span>
              </a>
              {isOpen && (
                <div
                onClick={handleScale}
                className='fixed inset-0 z-[998]'
                />
              )}

                <div
                  ref = {ref}
                  className = "absolute flex flex-col px-6 py-3  bg-gradient-to-tl to-[#bfbfbe] from-[#9d9c9c] via-[#ccc7c7] border border-zinc-500 z-[999] rounded-3xl opacity-0  scale-0 origin-top-left top-full  mt-2"
                  >
                  {socialLinks.map((social , ind) => (
                    <a
                      key = {social.name}
                      href = {social.href}
                      target = '_blank'
                      rel = "noopener noreferrer"
                      className = "social whitespace-nowrap flex gap-2 z-[999] justify-between text-gray-600 py-2 border-b border-zinc-700 font-montserrat font-medium transition-all hover:text-black ease-in duration-400 italic"
                    >
                      <span>{social.name}</span>
                      <span><GoArrowUpRight /></span>
                    </a>
                  ))}

                </div>
        </div>
        </div>

        <a
        onClick={handleOpenPDF}
        className='rounded-full flex gap-1 items-center font-italic px-6 py-3 transition-all ease-in-out duration-300'

        >
          <span className='cursor-pointer font-montserrat tracking-[0.04em] italic text-[20px]'>Resume</span>
          <GoArrowUpRight className='text-2xl relative top-1 right-1'/>
        </a>


        </nav> 
      </div>  

      </header>
    </section>
  )
}

export default Header
