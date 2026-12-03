"use client"

import { motion } from 'framer-motion';
import Image from 'next/image';

type Props = {
  enterSite: boolean;
  setEnterSite: (value: boolean) => void;
};



export default function Hero({
  enterSite,
}: {
  enterSite: boolean;
}) {

const name = "MAHMOUD ALKHATEEB" ;
const text = "ARCHITECTURE IS A TOOL TO FILL THE GAP BETWEEN IMAGINATION & REALITY" ;
const words = text.split(" ") ;


  return (
    <>
    <motion.div
   initial={{ scaleX: 1.5 , translateX: 1500}}
    animate={enterSite ? { scaleX: [1.5, 1] , translateX: 0 } : {scaleX: 1.5 , translateX: 1500}}
    transition={{
    duration: 2.3,
    times: [0, 0.7, 1],
    ease: [0.42, 0, 0.58, 1],
    
  }}
    
    
    className="Herobg absolute top-[-50] w-full md:h-[130vh] h-screen pt-20 "/>


   

 =

    <motion.div className=' md:w-full w-full h-[80vh] md:h-screen flex flex-col justify-center items-start md:px-40 0bg-amber-400'>
      <div className="flex w-full ">

      </div>
      <Image className="bg-amber-3000 flex absolute right-78 mb-30 hidden " src={'/Logoo.png'} width={275} height={275} alt='logo' />

    
      <div className='bg-red-3  md:text-7xl text-5xl text-black z-99 md:h-1/2 h-1/3 w-4/5 flex justify-start md:items-start md:justify-end items-center md:flex-col px-10'>
        
        <div className="overflow-hidden mb-1">  <motion.h1
        initial={{ y: "100%" }}
        animate={enterSite ? { y: "0%" } : {}}
        transition={{
        duration: 0.6,
        ease: [0, 0, 0.2, 1],
        delay:1.3
      }}

        style={{
        fontFamily: '"Trebuchet MS", sans-serif',}} className='text-2xl text-mist-600' >ARCHITECTURAL ENGINEER</motion.h1></div>
       



          <div className="overflow-hidden">
            <motion.h1 
            initial={{ y: "100%" }}
            animate={enterSite ? { y: "0%" } : {}}
            transition={{
            duration: 0.6,
            ease: [0, 0, 0.2, 1],
            delay:1.4
            }}

            
            
            style={{
            fontFamily: '"Trebuchet MS", sans-serif',}}            
            className='text-start tracking-wider'>MAHMOUD ALKHATEEB </motion.h1>
          </div>
        
      </div>
      <div className='g-blue-400 text-2xl text-mist-800 z-99 h-1/2 md:w-3/4 w-4/5 flex flex-col justify-start px-10 md:mt-10 overflow-hidden'>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
              animate={enterSite ? { y: "0%" } : {}}
              transition={{
              duration: 0.6,
              ease: [0, 0, 0.2, 1],
              delay:1.5
            }}
          
          style={{
          fontFamily: '"Trebuchet MS", sans-serif',}} className='bg-amber-4 text-start md:mb-1 mb-1 md:text-2xl text-xl text-mist-600 z-99 '>
            MY DESIGN PHILOSOPHY 
          </motion.h1>

        </div>
       






        <motion.h1>
            {text.split("").map((char, i) => (
          <motion.span className='bg-amber-9 text-start md:text-2xl text-base text-black'style={{fontFamily: '"Trebuchet MS", sans-serif'}}
          
            key={i}
            initial={{ opacity: 0}}
            animate={enterSite ? { opacity: 1} : {}}
            transition={{
            delay:1.7 +  i * 0.01,
            duration: 0.06,
            ease: [0, 0, 0.2, 1],
            }}
          >
            {char}

          </motion.span>
        ))}
        </motion.h1>






       {/* <h1 style={{
        fontFamily: '"Trebuchet MS", sans-serif',}}  className='bg-amber-9 text-start md:text-2xl text-base text-black'>ARCHITECTURE IS A TOOL TO FILL THE GAP BETWEEN IMAGINATION AND REALITY
        </h1> */}
        <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: enterSite ? 1.4 : 0 }}
        transition={{
        duration: 2,
        ease: [0, 0, 0.1, 1],
        delay: 2.1,
        
        }}
        style={{ transformOrigin: "left" }}
        ><hr className='text-black border-1 mt-5' />
        
        </motion.div>
        
      </div>
      
    </motion.div>
    
    </>
  )
}
