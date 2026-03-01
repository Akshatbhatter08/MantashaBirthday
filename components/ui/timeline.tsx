"use client";
import {
  useScroll,
  useTransform,
  motion,
} from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  // 🔥 Recalculate height properly
  const calculateHeight = () => {
    if (ref.current) {
      setHeight(ref.current.scrollHeight);
    }
  };

  useEffect(() => {
    calculateHeight();

    // Recalculate on window resize
    window.addEventListener("resize", calculateHeight);

    // Recalculate after images load
    const images = ref.current?.querySelectorAll("img");
    images?.forEach((img) => {
      img.addEventListener("load", calculateHeight);
    });

    return () => {
      window.removeEventListener("resize", calculateHeight);
      images?.forEach((img) => {
        img.removeEventListener("load", calculateHeight);
      });
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 15%", "end 60%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full bg-transparent font-sans"
      ref={containerRef}
    >
      <div ref={ref} className="relative max-w-5xl mx-auto pb-32">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-20 md:pt-32 md:gap-10"
          >
            {/* Left Side (Title + Dot) */}
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs md:w-full">
              
              {/* Timeline Dot */}
              <div className="h-10 absolute left-3 w-10 rounded-full bg-black flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.9)]" />
              </div>

              {/* Desktop Title */}
              <h3 className="hidden md:block text-3xl md:pl-20 font-bold text-white">
                {item.title}
              </h3>
            </div>

            {/* Right Side Content */}
            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              
              {/* Mobile Title */}
              <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-white">
                {item.title}
              </h3>

              {item.content}
            </div>
          </div>
        ))}

        {/* Vertical Timeline Line */}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute left-8 top-0 overflow-hidden w-[2px] 
          bg-gradient-to-b from-transparent via-neutral-800 to-transparent
          [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] 
            bg-gradient-to-b from-rose-500 via-pink-500 to-transparent 
            rounded-full shadow-[0_0_20px_rgba(244,63,94,0.8)]"
          />
        </div>
      </div>
    </div>
  );
};