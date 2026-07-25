"use client"

import React, { useState } from "react";
import { motion} from "framer-motion";
import { easeOut } from "framer-motion";

import { animate, useMotionValue, useTransform } from "framer-motion"
import { useEffect } from "react"
import { Projects } from "@/Constants/base";
import Image from "next/image";


const allImages = Projects.flatMap((project) => [
  project.Photo,
  ...(project.extraPics?.map((pic) => pic.pic) ?? []),
]);




export default function Loadingpage({
  enterSite,
  setEnterSite,
}: {
  enterSite: boolean;
  setEnterSite: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}){

    useEffect(() => {
  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = "";
  };
}, []);

useEffect(() => {
  if (enterSite) {
    document.body.style.overflow = "";
  }
}, [enterSite]);
    
    const count = useMotionValue(0)
    const rounded = useTransform(() => Math.round(count.get()))

    
    useEffect(() => {
        const controls = animate(count, 100, { duration: 1 })
        return () => controls.stop()
    }, [])


    const [currentImage, setCurrentImage] = useState(0);

        useEffect(() => {
     const interval = setInterval(() => {
        setCurrentImage(
         (prev) => (prev + 1) % allImages.length
     );
    }, 400);

    

  return () => clearInterval(interval);
}, [allImages.length]);

    return (
        <>
        
                        <motion.div
                        className="flex w-full h-full"
                        onWheel={(e: { preventDefault: () => void; deltaY: number; }) => {
                            e.preventDefault();

                            if (e.deltaY > 0 && !enterSite) {
                            setEnterSite(true);
                            }
                        }}
                        onClick={() => {
                            if (!enterSite) {
                            setEnterSite(true);
                            }
                        }}
                        >
 
            <motion.div initial={{translateX: 0, scaleX: 1}}
            animate={enterSite ?  {translateX: -2900 , scaleX: 2} : {translateX: -500, scaleX: 1} } 

            transition={enterSite ?{
    duration: 2,
    times: [0, 0.7, 1],
    ease: [0.42, 0, 0.58, 1],
  }: {duration: 1 , ease: easeOut, delay: 2} } 
            
            className="flex md:w-full h-screen bg-black 
            fixed top-0 left-0 z-99 justify-center items-center ease-out animateupp overflow-x-visible">
                <div className="flex overflow-hidden ">
                    <motion.div initial={{translateY: 0}} animate={{translateY: 0}} 
                    transition={{duration: 0.4, ease: easeOut, delay: 1.2}}  > 
                        
                        <motion.div initial={{opacity:0}} animate={{opacity: 1}} 
                        transition={{ease: easeOut}} className="flex flex-row-reverse rounded-3xl justify-start 
                        items-center px-2 animatedownn">
                            {/* <Image src={icon} width={40} height={10} alt="icon star" /> */}
                            <p className="text-xl font-extralight z-10 text-mist-100 opacity-70">
                                %
                            </p>
                            <motion.pre className="text-2xl mx-1 z-10 font-extralight text-mist-100 opacity-70">{rounded}</motion.pre>
                            

                            


                        </motion.div>
                        <video
                            ref={(el) => {
                                if (el) el.playbackRate = 3;
                                }}
                                autoPlay
                                muted
                                loop
                                playsInline className='md:w-200 bg-black object-cover  absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'>
                            <source src='gh.mp4' type="video/mp4" />

                            </video>
                    </motion.div>
                </div>
                

            </motion.div>
            <motion.div initial={{translateX: 500 , scaleX: 1}} animate={enterSite ? {translateX: -2900, scaleX: 1.5} : {translateX: 0}} 
            transition={enterSite ?{
    duration: 2,
    times: [0, 0.7, 1],
    ease: [0.42, 0, 0.58, 1]} : {duration: 1 , ease: easeOut, delay: 2}} className="flex flex-col w-[501] h-screen bg-black 
            fixed top-0 right-0 z-99 justify-evenly items-center ease-out animateupp overflow-x-visible px-20 pt-30">

                    <div className="flex bg-amber-800 w-full h-90 bg-cover bg-center  duration-100 "
                    style={{
                        backgroundImage: `url(${allImages[currentImage]})`,
                        }}>

                    </div>
                    <div className="flex w-full justify-start items-center">
                         <div className="flex bg-gray-50 w-2 h-2/3 mr-4 " />
                        <Image src={'/Logoo2.png'} width={80} height={70} alt="Logo2" />
                       

                       
                    </div>
                    

                    <div className="flex bg-amber-950r w-full h-60 justify-start items-start">
                        <h1 className="text-2xl text-start text-mist-300">
                            ARCHITECTURE IS A TOOL TO FILL THE GAP BETWEEN IMAGINATION AND REALITY
                        </h1>
                    </div>

            </motion.div>
        </motion.div>
        
        </>
    )
}



