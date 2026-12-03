"use client";

import { usePathname } from "next/navigation";
import{ useState } from "react";

const Menubar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  const isProjectPage = pathname.startsWith("/Projects/");

  if (!isProjectPage) return null;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Menu Button */}
      <div
        className="flex bg-[#fff7f7]r w-14 h-screen fixed top-0 right-0 z-50 p-0 -mt-1 justify-center items-start cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
       
        >
          <path
            d="M4 12H20M4 8H20M4 16H12"
          
            strokeWidth="0.912"
            strokeLinecap="round"
            strokeLinejoin="round"
            className=" stroke-black"

          />
        </svg>
      </div>

      {/* Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-1/3 bg-[#fff7f7] z-50 transition-transform duration-700 ${
          isOpen ? " translate-x-0 ease-out" : " duration-900 translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full justify-center items-start px-10 pt-10 gap-6">
           <div className="flex w-full justify-end items-start">
            <svg onClick={() => setIsOpen(!isOpen)} className=" " width="40px" height="40px" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#000000" stroke-width="1.92"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><line x1="16" y1="16" x2="48" y2="48"></line><line x1="48" y1="16" x2="16" y2="48"></line></g></svg>
            </div> 
          <div className="flex w-full h-1/2 border-t-1 border-mist-500 pt-5 justify-start items-start">
            <a className="text-4xl text-black flex" href="../" >
                Home 
                <svg width="64px" height="45px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" 
                stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.048"></g><g id="SVGRepo_iconCarrier"> 
                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="#000000" stroke-width="0.45600000000000007"
                 stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
            </a> 
           
          </div>
          <div className="flex flex-col w-full h-full border-t-1 border-mist-500 pt-5 justify-start items-start">
            <h1 className="text-4xl text-black flex" >
                Contact me
                <svg width="64px" height="45px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" 
                stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.048"></g><g id="SVGRepo_iconCarrier"> 
                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="#000000" stroke-width="0.45600000000000007"
                 stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
            </h1>
            <a href="https://www.linkedin.com/in/eng-mahmoud-alkhateeb-0b1b941b1/">
             <h1 className="text-4xl text-black font-bold flex" >
              

              
                LinkedIn 
                <svg width="64px" height="45px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" 
                stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.048"></g><g id="SVGRepo_iconCarrier"> 
                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="#000000" stroke-width="0.45600000000000007"
                 stroke-linecap="round" stroke-linejoin="round"></path> </g></svg> 
              
            </h1>
            </a>
            <a href="mailto:Mmrk_khateeb@outlook.com" >
              <h1 className="text-4xl text-black font-bold flex" >
                Email 
                <svg width="64px" height="45px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" 
                stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.048"></g><g id="SVGRepo_iconCarrier"> 
                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="#000000" stroke-width="0.45600000000000007"
                 stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
              </h1>
            </a>
          </div>
          <div className="flex w-full h-1/2 border-t-1 border-mist-500 pt-5 justify-start items-start">
            <a className="text-4xl text-black flex" href="/cv-Eng-Mahmoud-Khateeb.pdf" download >
                Discover CV 
                <svg width="64px" height="45px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" 
                stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.048"></g><g id="SVGRepo_iconCarrier"> 
                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="#000000" stroke-width="0.45600000000000007"
                 stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
            </a> 
           
          </div>
          <div className="flex flex-col w-full h-1/2 border-t-1 border-mist-500 pt-5 justify-start items-start">
            <h1 className="text-2xl text-mist-700 flex" >MAHMOUD ALKHATEEB</h1>
            <h1 className="text-2xl text-mist-700 flex" >+966 55 309 3421</h1>
            <h1 className="text-xl text-mist-700 flex" >SAUDI ARABIA</h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Menubar;