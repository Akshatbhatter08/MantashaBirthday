"use client";

import { motion } from "framer-motion";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";

export default function BirthdayHero() {
  return (
    <section className="relative h-screen overflow-hidden">
      
      {/* Animated Gradient Background */}
      <BackgroundGradientAnimation>
        {/* Dark cinematic overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Vignette effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 flex h-screen items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl font-bold md:text-7xl">
              <span className="bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,105,180,0.6)]">
                Happy Birthday, My Love
              </span>{" "}
              <span className="text-red-500 drop-shadow-[0_0_12px_rgba(255,0,0,0.6)]">
                ❤️
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1.5 }}
              className="mt-6 text-lg font-bold text-white md:text-xl"
            >
              Today we celebrate the most beautiful soul in my universe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="mt-10 flex justify-center"
            >
              <HoverBorderGradient
                as="button"
                containerClassName="rounded-full"
                className="bg-white dark:bg-black text-rose-600 dark:text-rose-400 px-8 py-3 font-medium hover: cursor-pointer"
                onClick={() =>
                  window.scrollTo({
                    top: window.innerHeight,
                    behavior: "smooth",
                  })
                }
              >
                <span>See Our Story ↓</span>
              </HoverBorderGradient>
            </motion.div>
          </motion.div>
        </div>
      </BackgroundGradientAnimation>

      {/* Bottom Fade Into Timeline */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-b from-transparent to-black pointer-events-none" />
    </section>
  );
}