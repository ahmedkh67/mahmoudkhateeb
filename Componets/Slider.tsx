"use client"

import React, { useState } from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';



// import required modules
import { Pagination, Navigation, Autoplay,FreeMode } from 'swiper/modules';


const Slider = () => {

const [swiperRef, setSwiperRef] = useState(null);
  return (
    <>
    <div className='w-full h-140 bg-[#fffcf7] flex justify-center items-center md:pl-80 hh z-40 pb-20 md:mt-[-10]'>
         <Swiper
         modules={[Autoplay,FreeMode]}
        slidesPerView={3}
        centeredSlides={false}
        spaceBetween={10}
        
        navigation={false}
        autoplay={true}
        freeMode={true}
        
    
        
        className="mySwiper"
      >
        <SwiperSlide ><div className='md:w-74 w-60 md:h-100 h-90 bg-mist-400 border-2 border-black O'></div></SwiperSlide>
        <SwiperSlide><div className='md:w-74 w-60 md:h-100 h-90 bg-mist-400 border-2 border-black O'></div></SwiperSlide>
        <SwiperSlide><div className='md:w-74 w-60 md:h-100 h-90 bg-mist-400 border-2 border-black O'></div></SwiperSlide>
        <SwiperSlide><div className='md:w-74 w-60 md:h-100 h-90 bg-mist-400 border-2 border-black O'></div></SwiperSlide>
        <SwiperSlide><div className='md:w-74 w-60 md:h-100 h-90 bg-mist-400 border-2 border-black O'></div></SwiperSlide>
        <SwiperSlide><div className='md:w-74 w-60 md:h-100 h-90 bg-mist-400 border-2 border-black O'></div></SwiperSlide>
        <SwiperSlide><div className='md:w-74 w-60 md:h-100 h-90 bg-mist-400 border-2 border-black O'></div></SwiperSlide>
      </Swiper>

    </div>

    
  </>)
}



export default Slider
