import React from 'react'
import Fheading from './Fheading'
import FooterBottom from './FooterBottom'
import FooterInfo from './FooterInfo'

const Footer = () => {
  return (
    <section id='contact' className='bg-[#f1f1f1] text-[#1c1c1c]'>
      <div className='relative min-h-screen w-full flex justify-between flex-col px-6 md:px-12 lg:px-16 pt-16'>
        <FooterInfo/>
        <Fheading/>
        <FooterBottom/>

    </div>
    </section>
  )
}

export default Footer
