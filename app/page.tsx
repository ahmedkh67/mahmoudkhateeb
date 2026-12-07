"use client"

import Navbar from '@/Componets/Navbar';
import Hero from '@/Componets/Hero';
import FilterableSwiper from '@/Componets/FilterableSwiper';
import Line from '@/Componets/Line';
import Loadingpage from '@/Componets/LoadingPage';
import { useState } from 'react';
import SmoothScrollProvider from '@/Componets/SmoothScrollProvider';
import Paragraph from '@/Componets/MiddleParagraph';
import Image from 'next/image';
import { useEffect } from 'react';


export default function Page(){
  const [enterSite, setEnterSite] = useState(false);

  const [showImage, setShowImage] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    const reachedBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 450;

    setShowImage(reachedBottom);
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  
  return (
    <>
   <SmoothScrollProvider>
    <Navbar enterSite={enterSite} />
    
      
    <Hero enterSite={enterSite} />
    
    {/* 
    <Navsm />
    
    <Slider/> */ }
    <FilterableSwiper />
    {/* <div className="flex w-full h-120 mb-20 justify-start items-end z-50 px-40 pr-100 before:content-[''] before:w-200 before:h-100 before:bg-black before:mr-10 ">
        <h1 className="text-5xl text-mist-800 ">The studio creates extraordinary
        contemporary spaces, perfectly rooted in unique settings: on
        the shores of Lake Annecy, atop the peaks of Courchevel, or
        facing the ocean in Biarritz… In breathtaking environments
        where nature defines the exceptional, technique supports
        inspiration to imagine the impossible.</h1>
    </div> */}
    <Paragraph />
      <Line /> 
      <div className='flex w-full h-65 bg-black z-60 justify-start items-start' >
        <div className="flex flex-col w-full h-full border-r-1 border-mist-500 pl-10 justify-start items-start">
            <h1 className="text-4xl text-white flex" >
                Contact me
                <svg width="64px" height="45px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" 
                stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.048"></g><g id="SVGRepo_iconCarrier"> 
                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="#ffffff" stroke-width="0.45600000000000007"
                 stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
            </h1>
             <a href="https://www.linkedin.com/in/eng-mahmoud-alkhateeb-0b1b941b1/">
             <h1 className="text-4xl text-white font-bold flex" >
                LinkedIn 
                <svg width="64px" height="45px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" 
                stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.048"></g><g id="SVGRepo_iconCarrier"> 
                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="#ffffff" stroke-width="0.45600000000000007"
                 stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
            </h1>
            </a>
            <a href="mailto:Mmrk_khateeb@outlook.com" >
             <h1 className="text-4xl text-white font-bold flex" >
                Email 
                <svg width="64px" height="45px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" 
                stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.048"></g><g id="SVGRepo_iconCarrier"> 
                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="#ffffff" stroke-width="0.45600000000000007"
                 stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
            </h1>
            </a>
          </div>
        <div className="flex flex-col w-full h-full border-r-1 border-mist-500 pl-10 justify-start items-start">
            <a className="text-4xl text-white flex" href="/cv-Eng-Mahmoud-Khateeb.pdf" download>
                Doscover CV
                <svg width="64px" height="45px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" 
                stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.048"></g><g id="SVGRepo_iconCarrier"> 
                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="#ffffff" stroke-width="0.45600000000000007"
                 stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
            </a>
        </div>
        <div className="flex flex-col w-full h-full border-r-1 border-mist-500 pl-10 justify-start items-start">
            <h1 className="text-2xl text-mist-300 flex" >MAHMOUD ALKHATEEB</h1>
            <h1 className="text-2xl text-mist-300 flex" >+966 55 309 3421</h1>
            <h1 className="text-xl text-mist-300 flex" >SAUDI ARABIA</h1>
        </div>

      </div>
      
    <div className="w-full h-100 bg-black flex justify-center items-center pb-20">
      

      <video 
        autoPlay
        muted
        loop
        playsInline className='w-175 bg-black object-cover z-70'>
      <source src='gh.mp4' type="video/mp4" />

        </video>

    </div>
   <Loadingpage enterSite={enterSite} setEnterSite={setEnterSite} />  
   </SmoothScrollProvider>
   <Image src={"/Logoo2.png"} width={350} height={350} alt="wdwmkd" className={`fixed left-0 bottom-0 ${showImage ? "opacity-100" : "opacity-0"}`} />
    </>
  )
}
