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
    <div className=' flex justify-center items-center overflow-hidden relative right-20 h-[649px]'
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className='relative w-[500px] h-[659px] right-25 bottom-7'>   
        <video
          ref = {video1Ref}
          className={`
            absolute -top-10
            transition-transform duration-200
            ${hover ? "opacity-0 z-0" : "opacity-100 z-10"}
          `}
          src="videos/video1.mp4"
          muted
          playsInline
          preload='auto'/>


        <video
          ref={video2Ref}
          className= {`
           absolute -top-10
            transition-transform duration-200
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
