'use client'

import React, { useEffect, useRef } from 'react'
import { projects } from '../../constants/node.js'
import ProjectCard from './ProjectCard'
import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Proheading from './Proheading'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const ProjectSlider = () => {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)


useGSAP(
  () => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const getScrollAmount = () =>
      Math.max(0, track.scrollWidth - section.clientWidth)

    const tween = gsap.to(track, {
      x: () => -getScrollAmount(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${getScrollAmount()}`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    })

    const cards = gsap.utils.toArray('.project-card')

    gsap.fromTo(
      cards,
      {
        y:70,
        opacity:0,
        scale:0.85,
      },
      {
        y:0,
        opacity:1,
        scale:1,
        duration:1,
        ease:'power1.inOut',
        stagger:0.12,

        scrollTrigger: {
          trigger:section,
          start : 'top 20%',
          toggleActions: 'play none none none'
        },
      },{scope: sectionRef})

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  },
  { scope: sectionRef }
)

  return (
    <section
      ref={sectionRef}
      className="flex min-h-screen flex-col justify-center gap-15 overflow-hidden px-6"
    >
      <div className="shrink-0 px-6 md:px-20">
        <Proheading />
      </div>

      <div className="w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max gap-15 px-6 md:pl-80 md:pr-16"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectSlider