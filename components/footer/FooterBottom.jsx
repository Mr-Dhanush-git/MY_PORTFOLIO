'use client'
import React from 'react'

const FooterBottom = () => {

    const backToTop = () => {
        window.scrollTo({
            top:0,
            behavior: 'smooth'
        })
    }

    return (
        <div className="mt-10 py-6 border-t border-neutral-300
            flex flex-col md:flex-row
            justify-between items-center gap-4
            text-xs uppercase text-neutral-500">

        <span>© {new Date().getFullYear()} Dhanush</span>

        <span>Designed & Developed by Dhanush</span>

        <button
            onClick={backToTop}
            className="group flex items-center gap-2 text-black"
        >
            Back to Top
            <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">
            ↑
            </span>
        </button>

        </div>
    )
}

export default FooterBottom
