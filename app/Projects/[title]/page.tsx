"use client";

import { useParams, useRouter } from "next/navigation";
import { useRef, useEffect, useState } from "react";
import { Projects } from "@/Constants/base";
import { AnimatePresence, motion, useInView } from "framer-motion";
import TextReveal from "@/Componets/TextReveal";
import Image from "next/image";





function ZoomBackground({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    amount: 0.1,
    margin: "0px -30% 0px -30%",
  });

  return (
    <>
    <div
      ref={ref}
       className={`relative overflow-hidden shrink-0 ${className}`}
    >
            <Image src={"/Logoo2.png"} width={100} height={100} alt='wmdlw' className={`absolute top-0 left-4 z-99`} />

      {/* THIS LAYER MUST CONTROL SIZE */}
      <motion.div
        className="w-full h-full"
        style={{
          backgroundImage: `url(${src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        animate={{
          scale: isInView ? 1 : 1.12,
        }}
        transition={{
          duration: 3,
          ease: [0.80, 1, 0.36, 1],
        }}
      />
    </div>
        
    </>
  );
}

export default function ProjectDetails() {


  const [leaving, setLeaving] = useState(false);
  const [Hovering, setHovering] = useState(false);


  const params = useParams();
  const router = useRouter();

  const title = params.title as string;

  const project = Projects.find((p) => p.title === title);

  const currentIndexOfProject = Projects.findIndex(
    (p) => p.title === title
  );

  const nextProject =
    Projects[(currentIndexOfProject + 1) % Projects.length];

  const containerRef = useRef<HTMLDivElement>(null);
  const targetScroll = useRef(0);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId: number;

    const animate = () => {
      if (containerRef.current) {
        const el = containerRef.current;

        const current = el.scrollLeft;

        el.scrollLeft += (targetScroll.current - current) * 0.03;

        const max = el.scrollWidth - el.clientWidth;

        const newProgress = max > 0 ? (el.scrollLeft / max) * 100 : 0;

        setProgress(newProgress);
      }

      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    targetScroll.current += e.deltaY;
  };

  if (!project) return <h1>Project not found</h1>;

  return (
    <>
    <motion.div
      initial={{ x: "0" }}
      animate={{ x: "-100%" }}
      transition={{
        duration: 1,
         ease: [0.55, 0, 0.85, 0.9],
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
        
        {project.Category}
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
        
        {project.title}
      </motion.h1>
    </motion.div>

    <motion.div initial={{ scaleX: 1.03 , translateX: 100}}
  animate={{ scaleX: [1.03, 1], translateX: 0  }}
  transition={{
    duration: 1,
    times: [0, 0.7, 1],
     ease: [0, 0, 0.2, 1],
     delay: 0.4
  }}
  style={{ transformOrigin: "left" }} className="flex overflow-x-auto overflow-y-hidden h-screen bg-[#fff7f7] text-white">
      <div
        ref={containerRef}
        onWheel={handleWheel}
        className="flex overflow-x-auto overflow-y-hidden h-screen p-10"
      >
        <div className="flex-shrink-0 bg-black w-16 max-h-screen mx-3" />

        {/* HERO IMAGE */}
        <ZoomBackground
          src={project.Photo}
          className="w-200 max-h-screen flex-shrink-0"
        />

        {/* INFO */}
        <div className="min-w-1/3 max-h-screen flex flex-col justify-center mx-10">
          <div className="flex w-full h-1/3">
            <div className="bg-black w-16 h-full mx-3" />

            <div className="flex flex-col justify-center items-start">
              <h1 className="text-black text-3xl font-bold mb-10">
                {project.title}
              </h1>
              <h1 className="text-gray-500 text-md">
                {project.Category}
              </h1>
              <h1 className="text-gray-500 text-md">
                {project.date}
              </h1>
            </div>
          </div>

          <div className="flex w-full h-2/3 items-center">
            <TextReveal
              text={project.dis}
              className="text-black text-2xl"
            />
          </div>
        </div>

        {/* EXTRA PICS */}
{project.extraPics?.map((img, index) => {
  const isOdd = index % 2 === 0;

  return (
    <div
      key={index}
      className="flex flex-shrink-0"
    >

      {/* IMAGE */}
      <ZoomBackground
        src={img.pic}
        className="w-[75vw] h-full mx-10 flex-shrink-0"
        
      />

      {/* DESCRIPTION */}
      {img.dis && (
        <div
          className={`w-[40vw] h-full flex-shrink-0 flex flex-col ${
            isOdd ? "justify-start" : "justify-end"
          }`}
        >
          <div
            className={`h-1/2 flex ${
              isOdd ? "items-start" : "items-center"
            }`}
          >
            <div className="max-w-[95%]">
              <TextReveal
                text={img.dis}
                className="text-black text-2xl"
                delay={0.2}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
})}

        {/* NEXT PROJECT */}
        <motion.div initial={{translateX: 0}} animate={{
    x: leaving ? -1600 : 0,
    scaleX: Hovering ? 1 : 1,
  }}
  
  
  transition={{
    x: {
      duration: 1,
      ease: [0, 0, 0.2, 1],
    },
    scaleX: {
      duration: 0.3,
      ease: "easeOut",
    },
  }}
          className={`flex-shrink-0 w-1/2 h-screen flex bg-black -mx-20 -mt-10 ml-10 `}
          onHoverStart={() => {setHovering(true)}}
          onHoverEnd={() => {setHovering(false)}}
          onClick={() => {
            setLeaving(true);
            setTimeout(() => {

            router.push(
              `/Projects/${nextProject.title}`
            )}, 1400 )
          }}
        >
          <div className="w-1/2 h-full flex flex-col justify-between pb-20">
            <h1 className="text-xl text-white mb-20 pl-10 pt-10">
              Next Project
            </h1>

            <h1 className="text-3xl text-white font-bold pl-10">
              {nextProject.title}
            </h1>

            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-1/3 object-cover"
            >
              <source src="/gh.mp4" type="video/mp4" />
            </video>
          </div>

          <div className={`w-1/2 h-full flex justify-center items-center`}>
            <ZoomBackground
              src={nextProject.Photo}
              className={`w-64 h-70 ${Hovering? "w-65 h-74" : "w-64 h-70"} transition-all duration-400`}
            />
          </div>
        </motion.div>
        
<AnimatePresence>
  {leaving && ( 
    <>
     <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={{
        duration: 1,
         ease: [0, 0, 0.2, 1],
      }}
      className="fixed inset-0 bg-black flex items-center justify-between overflow-hidden px-20 z-50 "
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
        
        {nextProject.Category}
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
        
        {nextProject.title}
      </motion.h1>
    </motion.div>
      
    
    </>
   )}
       
</AnimatePresence>
      </div>

      {/* PROGRESS BAR */}
      <div className="fixed bottom-0 left-0 w-full h-[3px] bg-gray-800">
        <div
          className="h-full bg-red-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
    </>
  );
}