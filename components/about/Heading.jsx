"use client";

import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP);

const Heading = () => {
  const headingRef = useRef(null);

  useGSAP(() => {
    const split = new SplitText(".about-title", {
      type: "chars",
    });

    gsap.from(split.chars, {
      yPercent: 100,
      opacity: 0,
      duration: 1,
      ease: "expo.out",
      stagger: 0.04,

      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 75%",
        toggleActions: "play none none none",
      },
    });

    return () => split.revert();

  }, { scope: headingRef });

  return (
    <div ref={headingRef} className=" relative px-15 py-1 ">
      <div className="text-[10px] font-[CustomMontserrat] italic font-bold">
        <span className="about-title small-title border bg-gray-200 rounded-full px-2 py-1">
          DREAM BIG START SMALL
        </span>
      </div>

      <div className="about-title font-[CustomMontserrat] font-bold italic text-[clamp(60px,6vw,70px)]">
        About Me (&) My Journey
      </div>
    </div>
  );
};

export default Heading;