"use client"


import { motion } from 'framer-motion'
import Image from 'next/image';

export default function Navbar({
  enterSite,
}: {
  enterSite: boolean;
}) {
  return (
    <>
    <motion.div initial={{opacity: 0 , y: -20 }} animate={enterSite ? {opacity: 1 , y: 0 } : {}} transition={{
        duration: 0.6,
        ease: [0, 0, 0.2, 1],
        delay:2
      }}
      
      className='w-full h-20 flex justify-center items-center '>
         
      <h1 style={{
        fontFamily: '"Trebuchet MS", sans-serif',}} className='w-full bg-amber-4 text-center md:text-base text-base text-mist-500 z-99 border-x-1 font-bold'>
            +966 55 309 3421 
        </h1>

      <h1 style={{
        fontFamily: '"Trebuchet MS", sans-serif',}} className='w-full bg-amber-4 text-center md:text-base text-base text-mist-500 z-99 border-x-1 font-bold'>
            SAUDI ARABIA 
        </h1>
      <a style={{
        fontFamily: '"Trebuchet MS", sans-serif',}} className='w-full bg-amber-4 text-center md:text-base
         text-base text-mist-500 z-99 border-x-1 font-bold' href="/cv-Eng-Mahmoud-Khateeb.pdf" download>
      
            DISCOVER CV 
      </a>
    </motion.div>
    <Image src={"/Logoo.png"} width={100} height={100} alt='wmdlw' className=' absolute -top-5 left-7 '  />
  
    </>
  )
}

