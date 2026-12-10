'use client'
import Image from 'next/image'
import { useRef} from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useGSAP } from '@gsap/react'
import { aboutImages } from '../../constants/node'

gsap.registerPlugin(ScrollTrigger,useGSAP)

const Fimages = () => {

  const containRef = useRef(null)

  useGSAP(() => {
    const images = gsap.utils.toArray(".floating-image")

    images.forEach((image , index) => {
      const speed = aboutImages[index].speed

      gsap.to(image, {
        y:speed ,
        ease: "none",
        scrollTrigger: {
          trigger: ".journey-container",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      })

    })


  },{ scope: containRef } )


  return (
    <div ref={containRef}
    className="absolute inset-0 z-10 pointer-events-none">

      {aboutImages.map((image) => (
        <div
          key={image.id}
          className="absolute floating-image"
          style={{
            top: image.top,
            left: image.left,
            width: image.width,
            height: image.height,
          }}
        >

          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-contain"
          />

        </div>
      ))}

    </div>
  )
}

export default Fimages