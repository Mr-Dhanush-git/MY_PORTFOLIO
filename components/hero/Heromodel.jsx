'use client'
import React, { useEffect, useRef, useState } from 'react'

const Heromodel = () => {
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);

  

  const [hover, setHover] = useState(false);

    useEffect(() => {
    const timer = setTimeout(() => {
      if (video1Ref.current) {
        video1Ref.current.playbackRate = 1.4;
        video1Ref.current.play();
      }
    }, 4000); // 3 seconds

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {

    if (video2Ref.current) {
      video2Ref.current.playbackRate = 1.4;
    }
  }, []);

  const handleMouseEnter = () => {
    const video = video2Ref.current;

    if (!video) return;

    video.currentTime = 0;
    video.play();

    setHover(true);
  };

  const handleMouseLeave = () => {
    // setHover(false);
  };



  return (
    <div className='relative w-full h-full min-h-0 flex justify-center items-center overflow-hidden -translate-y-8 translate-x-2'
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className='relative h-full aspect-[4/5] shrink-0 max-h-full overflow-hidden'>   
        <video
          ref = {video1Ref}
          className={`
            absolute 
            inset-0
            w-full 
            h-full 
            object-contain
            object-center
            scale-[1.12]
            -translate-y-6
            transition-opacity duration-200
            ${hover ? "opacity-0 z-0" : "opacity-100 z-10"}
          `}
          src="videos/video1.mp4"
          muted
          playsInline
          preload='auto'/>


        <video
          ref={video2Ref}
          className= {`
           absolute 
           inset-0
           w-full
           h-full
           object-contain
           scale-[1.12]
           -translate-y-6
           transition-opacity
            duration-200
            ${hover ? "opacity-100 z-10" : "opacity-0 z-0"}
          `}
          
          src="/videos/video3.mp4"
          muted
          playsInline
          preload="auto"
        />

      </div>

    </div>
  )
}

export default Heromodel
