"use client";

import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import type { Swiper as SwiperCore } from "swiper";
import { useInView, motion , AnimatePresence} from "framer-motion";
import { useRouter } from "next/navigation";

import { Projects, FilterCategories } from "@/Constants/base";

import "swiper/css";

export default function PropertySwiper() {
  const [filter, setFilter] = useState("ALL");

  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [selectedCatagory, setSelectedCatagory] = useState("");



  const sectionRef = useRef(null);
  const swiperRef = useRef<{ swiper: SwiperCore } | null>(null);

  const isInView = useInView(sectionRef, { amount: 0.5 });

  const hasStarted = useRef(false);

  const filteredProjects =
    filter === "ALL"
      ? Projects
      : Projects.filter((p) => p.Category === filter);

  // start autoplay ONLY once
  useEffect(() => {
    if (!isInView) return;
    if (hasStarted.current) return;

    hasStarted.current = true;

    const timer = setTimeout(() => {
      swiperRef.current?.swiper?.autoplay?.start();
    }, 900);

    return () => clearTimeout(timer);
  }, [isInView]);

  return (
    <div ref={sectionRef} className="hh w-full md:mt-40 z-50 pb-30">

      {/* FILTERS */}
      <div
        className="filters w-full h-16 flex justify-start items-center shrink md:px-40 text-mist-700 font-bold pl-5"
        style={{ fontFamily: '"Trebuchet MS", sans-serif' }}
      >
        {FilterCategories.map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`md:mr-8 flex mr-4 ${
              filter === category ? "active" : ""
            }`}
          >
            <h1 className="text-lg">{category}</h1>
          </button>
        ))}
      </div>

      {/* 🔥 APPLE-STYLE DRIFT ENTRANCE */}
      <motion.div
        initial={{ opacity: 0, x: 140, scale: 0.98 }}
        animate={
          isInView
            ? { opacity: 1, x: 0, scale: 1 }
            : { opacity: 0, x: 140, scale: 0.98 }
        }
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full md:pl-40 mt-14"
      >
        <div className="w-full h-140 bg-[#fff7f7] flex justify-center items-center z-40">

          <Swiper
            ref={swiperRef}
            key={filter}
            modules={[Autoplay, FreeMode]}
            slidesPerView={3}
            spaceBetween={270}
            speed={900}
            loop={true}
            freeMode={{
              enabled: true,
              momentum: true,
              momentumRatio: 1.2,
              momentumVelocityRatio: 0.8,
            }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            className="mySwiper w-full h-140"
          >
            {filteredProjects.map((project) => (
              <SwiperSlide key={project.id}>
                <div
                  onClick={() => {
                    setSelectedTitle(project.title);
                    setSelectedCatagory(project.Category)
                    setLeaving(true);

                    setTimeout(() => {
                    router.push(`/Projects/${project.title}`);
                    }, 1400);
                  }}
                  className="md:w-124 w-60 h-140 flex flex-col justify-end items-start cursor-pointer"
                  style={{
                    transform: "translateZ(0)",
                    willChange: "transform",
                    backgroundImage: `url(${project.Photo})`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                  }}
                >
                  <div className="flex w-full pt-3 pb-1.5 bg-black flex-col justify-center items-start pl-2">
                    <h1 className="text-xl mb-1">
                      {project.title}
                    </h1>
                    <p className="text-xs text-mist-400">
                      {project.Category}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

        </div>
      </motion.div>


      <AnimatePresence>
  {leaving && (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={{
        duration: 1.2,
         ease: [0, 0, 0.2, 1],
      }}
      className="fixed inset-0 bg-black z-[9999] flex items-center justify-between overflow-hidden px-20"
    >
      <motion.h1
        className="
        text-start
          text-white
          font-bold
          text-3xl
          uppercase
          tracking-wider
        "
      >
        
        {selectedCatagory}
      </motion.h1>
      <motion.h1
        className="
        text-end
          text-white
          font-bold
          text-3xl
          uppercase
          tracking-wider
        "
      >
        
        {selectedTitle}
      </motion.h1>
    </motion.div>
  )}
</AnimatePresence>
    </div>
  );
}