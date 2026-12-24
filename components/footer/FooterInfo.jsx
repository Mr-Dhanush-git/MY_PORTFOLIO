'use client'
import React, { useRef } from 'react'
import Image from 'next/image'
import { socialLinks } from '../../constants/node'
import { GoArrowUpRight } from "react-icons/go";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(useGSAP , ScrollTrigger)

const FooterInfo = () => {

  const infoRef = useRef(null)

  useGSAP(()=> {

      gsap.from('.footer-info-item', {
        y:40,
        opacity:0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
    
        scrollTrigger: {
          trigger: infoRef.current,
          start : 'top 70%',
          toggleActions : 'play none none none',
          // markers:true,
        },
      })
    
      gsap.from('.footer-portrait', {
        y: 40,
        opacity: 0,
        scale: 0.96,
        duration: 1,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: infoRef.current,
          start: 'top 50%',
          toggleActions: 'play none none none',
          // markers: true
        },
      })

    }, {scope: infoRef })



  return (
    <div ref={infoRef} className='footer-info grid grid-cols-1 md:grid-cols-[1fr_220px] gap-10 mb-8'>
        {/* info */}
      <div className='grid grid-cols-2 gap-y-10 md:grid-cols-3'>
        <div className='footer-info-item flex flex-col gap-2'>
            <span className='text-xs text-neutral-500'>
                SERVICES 
            </span>
            <div className='text-sm uppercase flex flex-col gap-1'>
                <span>Web Development</span>
                <span>Frontend Development</span>
                <span>AI-powered Applications</span>
            </div>
        </div>

        <div className='footer-info-item flex flex-col gap-2'>
            <span className='text-xs text-neutral-500'>CONNECT</span>
            <div className='text-sm uppercase flex flex-col gap-1 '>
                {socialLinks.map((social , ind) => (
                  <a
                    key = {social.name}
                    href = {social.href}
                    target = '_blank'
                    rel = "noopener noreferrer"
                    className = "group flex items-center gap-2 w-fit"
                  >
                    <span className='transition-opacity duration-300 group-hover:opacity-50'>
                      {social.name}
                    </span>
                    <span className='transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1'>
                      <GoArrowUpRight />
                    </span>
                  </a>
                ))}
            </div>
        </div>

        <div className='footer-info-item flex flex-col gap-2'>
            <span className='text-xs text-neutral-500'>LOCATION</span>
            <span className='text-sm uppercase'>Andhra Pradesh, India</span>
        </div>

        <div className='footer-info-item flex flex-col gap-2'>
            <span className='text-xs text-neutral-500'>AVAILABILITY</span>
            <span className='text-sm uppercase'>Open to Opportunities</span>
        </div>
      </div>

      <div className='footer-portrait relative w-full max-w-[220px] aspect-[4/5] ml-auto overflow-hidden'>
        <Image 
            src = "/images/my-portrait.png"
            alt = 'portriat'
            fill 
            className='object-cover object-top grayscale'
            sizes='220px'
        />
      </div>

    </div>
  )
}

export default FooterInfo
