"use client";
import {useEffect , useRef} from "react"
import gsap from "gsap"
import { ScrollTrigger } from 'gsap/all';
import { useGSAP } from '@gsap/react';
import Lenis from "lenis";


gsap.registerPlugin(ScrollTrigger , useGSAP)


const Scroll = () => {

  const svgRef =  useRef(null)
  const pathRef = useRef(null)

  useGSAP(
    () => {
      const path = pathRef.current;
      const journey = document.querySelector(".journey-container")



      if (!path || !journey) return;

      const pathLen = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: pathLen,
        strokeDashoffset: pathLen,
      });

      gsap.to(path,{
        strokeDashoffset: 0,
        ease: "none",

        scrollTrigger: {
          trigger: journey,
          start: 'top 50%',
          end: "bottom bottom",
          scrub: 1,
          // markers:true,
        },
      });
    },{
      scope: svgRef,
      dependencies: [], 
    }
  );

  useEffect (()=> {
    const lenis = new Lenis({
        anchors: {
          offset: 0,
        },
        duration: 2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      })
      
      window.lenis = lenis;


    lenis.on("scroll" , ScrollTrigger.update)

    const tickerCallBack = (time , number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallBack);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallBack);
      lenis.destroy();
      delete window.lenis;
    }

  },[]);





  return (
    <div ref={svgRef} className='pointer-events-none absolute top-20 left-15 inset-0 z-0 overflow-visible'>
      <svg width="1303" height="2800" viewBox="0 0 1303 2800" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path ref={pathRef} d="M1014.88 88.0015C803.426 97.0401 321.97 207.836 266.809 504.93C211.648 802.024 1033.8 615.979 1200.96 902.862C1368.11 1189.74 -131.624 2142.15 115.587 1544.25C362.798 946.354 1036.86 1453.77 1036.86 1882.19C1036.86 2310.62 266.809 2073.66 266.809 2435.6C266.809 2797.54 1014.88 2700.05 1014.88 2700.05" strokeWidth="176" strokeLinecap="round" stroke="black"/>
      </svg>
    </div>
  )
}

export default Scroll
