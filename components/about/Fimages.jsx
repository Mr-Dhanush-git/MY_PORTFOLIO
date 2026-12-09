'use client'

import Image from 'next/image'
import { aboutImages } from '../../constants/node'

const Fimages = () => {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none">

      {aboutImages.map((image) => (
        <div
          key={image.id}
          className="absolute"
          style={{
            top: image.top,
            left: image.left,
            width: image.width,
            height: image.height,
          }}
        >

          {/* Blurs everything behind this layer
          <div
            className="absolute inset-0 rounded-[20%] backdrop-blur-md"
          /> */}

          {/* Sharp character image */}
          <Image
            src={image.src}
            alt={image.alt}
            fill
            // sizes="(max-width: 768px) 40vw, 300px"
            className="relative z-10 object-contain"
          />

        </div>
      ))}

    </div>
  )
}

export default Fimages