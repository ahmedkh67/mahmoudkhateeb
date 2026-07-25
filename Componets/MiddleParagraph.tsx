"use client";

import{ useRef, ReactNode } from "react";
import {
  motion,
  useTransform,
  useScroll,
  MotionValue,
} from "framer-motion";

import { MiddleText } from "@/Constants/base";

export default function Paragraph() {
  const element = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: element,
    offset: ["start 0.7", "start 0.25"],
  });

  const words = MiddleText.split(" ");

  return (
    <div
      ref={element}
      className="flex w-full h-120 mb-20 justify-start items-center z-50 px-40 pr-100 before:content-[''] before:w-200 before:h-100 before:bg-black before:mr-10"
    >
      <h1 style={{
        fontFamily: '"Trebuchet MS", sans-serif',}} className="text-5xl text-mist-800 text-start flex flex-wrap">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;

          return (
            <Word
              key={i}
              range={[start, end]}
              progress={scrollYProgress}
            >
              {word}
            </Word>
          );
        })}
      </h1>
    </div>
  );
}

type WordProps = {
  children: ReactNode;
  range: [number, number];
  progress: MotionValue<number>;
};

function Word({
  children,
  range,
  progress,
}: WordProps) {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="mr-3 relative ">
      <span className="absolute opacity-[0.15]">
        {children}
      </span>

      <motion.span style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  );
}