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
  const [scale, setScale] = useState(false);

  const ref  = useRef(null);
  const atRef = useRef(null);

  const handleScale = ()=>{
   gsap.to(ref.current, {
    opacity: scale ? 0 : 1,
    scale: scale ? 0: 1,
    duration: 0.4,
    ease: "power2.out",
   });
   setScale((prev) => !prev);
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

    <header className='lg:block hidden relative px-[80px] py-[30px] z-[100]  h-20   '>

    <div className='flex justify-between items-center'>
      {/* left part */}
      <div className='flex items-center gap-1 '>
        <span className='font-montserrat tracking-[0.04em] italic text-2xl'>Dhanush</span>
      <div className='relative top-1 bg-gray-500 w-1.5 h-1.5 rounded-full '></div>


        <div className='relative top-1 overflow-hidden'>

          <span className='text-[16px] text-transparent italic block whitespace-nowrap'>
          </span>

          <div 
            ref = {tagRef}
            className='h-full absolute top-0 '
            >
              {roles.map((role , ind) => (
                <span
                key = {ind}
                className='text-[16px] block whitespace-nowrap italic'>
                  {role}
                </span>
              ))}
          </div>
        </div>
      </div>
      
      {/* cneter */}
      <div>
            <Navbar/>
      </div>


      {/* right part */}
      <nav className = "flex justify-between items-center">
        
        <div className = "flex justify-between items-center">
          <div className = "relative rounded-full p-1">

            <a
            onClick = {handleScale}
            className='tooltipParent cursor-pointer'
            >
            <span
            ref = {atRef}
            size={24}
            className='relative icon font-light text-2xl italic cursor-pointer'
            >@</span>
            </a>
            {scale && (
              <div
              onClick={handleScale}
              className='fixed inset-0 z-[998]'
              />
            )}

              <div
                ref = {ref}
                className = "absolute flex flex-col px-6 py-3  bg-gradient-to-tl to-[#bfbfbe] from-[#9d9c9c] via-[#ccc7c7] border border-zinc-500 z-[999] rounded-3xl top-[40px] scale-0 origin-top-right "
                >
                {socialLinks.map((social , ind) => (
                  <a
                    key = {social.name}
                    href = {social.href}
                    target = '_blank'
                    rel = "noopener noreferrer"
                    className = "social whitespace-nowrap flex gap-2 justify-between text-gray-600 py-2 border-b border-zinc-700 font-montserrat font-medium transition-all hover:text-black ease-in duration-400 italic"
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
  )
}

export default Header
