
'use client'
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

const Cursor = () => {
    const defaultCurRef = useRef(null)
    const pointerCurRef = useRef(null)

    useEffect(() => {

        const moveCursor = (e) => {
            gsap.set([defaultCurRef.current, pointerCurRef.current], {
                xPercent: -50,
                yPercent: -50,
            })

            gsap.to(defaultCurRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.15,
                ease: 'power3.out',
            })

            gsap.to(pointerCurRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.15,
                ease: 'power3.out',
            })
        }

const handlePointerOver = (e) => {
    const link = e.target.closest('a, button')

    if (link) {
        gsap.to(defaultCurRef.current, { opacity: 0, duration: 0.2 })
        gsap.to(pointerCurRef.current, { opacity: 1, duration: 0.2 })
    }
}

const handlePointerOut = (e) => {
    const fromLink = e.target.closest('a, button')
    const toLink = e.relatedTarget?.closest?.('a, button')

    if (fromLink && !toLink) {
        gsap.to(defaultCurRef.current, { opacity: 1, duration: 0.2 })
        gsap.to(pointerCurRef.current, { opacity: 0, duration: 0.2 })
    }
}

window.addEventListener('mousemove', moveCursor)

document.addEventListener('pointerover', handlePointerOver)
document.addEventListener('pointerout', handlePointerOut)

return () => {
    window.removeEventListener('mousemove', moveCursor)

    document.removeEventListener('pointerover', handlePointerOver)
    document.removeEventListener('pointerout', handlePointerOut)
}
    }, [])

    return (
        <>
            <img
                ref={defaultCurRef}
                src="/images/cursor.png"
                alt=""
                className="fixed top-0 left-0 w-[40px] h-[40px] pointer-events-none z-[1100]"
            />

            <img
                ref={pointerCurRef}
                src="/CustomCursor/Gear5/gear5pointer.png"
                alt=""
                className="fixed top-0 left-0 w-[40px] h-[40px] pointer-events-none opacity-0 z-[1100]"
            />
        </>
    )
}

export default Cursor
