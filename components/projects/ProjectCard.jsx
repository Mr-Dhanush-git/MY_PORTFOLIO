'use client'

import React from 'react'
import Image from 'next/image'

const ProjectCard = ({ project }) => {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${project.name} project`}
      className='project-card relative shrink-0 min-h-[400px] bg-[#242424] h-[60vh] md:h-[65vh] lg:h-[60vh] w-[85vw] md:w-[65vw] lg:w-[40vw] rounded-3xl overflow-hidden group flex items-center justify-center'
    >

      {/* Background image */}
      {project.image && (
        <Image
          src={project.image}
          alt={project.name}
          width={500}
          height={600}
          sizes="(max-width: 768px) 90vw, 65vw"
          className='object-cover transition-transform -translate-y-4 duration-700 group-hover:scale-110'
        />
      )}

      {/* Dark overlay */}
      <div className='absolute inset-0 bg-gradient-to-t from-black/30 via-black/20 to-transparent' />

      {/* Project content */}
      <div className='absolute inset-0 p-8 md:p-10 flex flex-col justify-between'>

        <div className='flex justify-between items-start'>
          <span className='text-white/70 text-sm'>
            0{project.id} / SELECTED PROJECT
          </span>

          <div className='flex flex-wrap gap-2 text-white/80'>
            {project.tech.map((item, index) => (
              <span
                key={index}
                className='text-xs border bg-[#141414] font-medium border-white/30 rounded-2xl px-3 py-1'
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className='text-white flex items-center justify-between'>
          <div>
            <h2 className='text-3xl md:text-4xl font-bold italic mb-3'>
              {project.name}
            </h2>

            <p className='text-white/70 max-w-lg text-sm md:text-xl italic'>
              {project.description}
            </p>
          </div>

          <span className='text-white text-6xl transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2'>
            ↗
          </span>
        </div>
      </div>
    </a>
  )
}

export default ProjectCard