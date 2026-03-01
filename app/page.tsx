"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import IntroOverlay from "@/components/IntroOverlay";
import BirthdayHero from "@/components/birthday-hero";
import { BirthdayTimeline } from "@/components/birthday-timeline";
import DomeGallery from "@/components/DomeGallery";

export default function Page() {
  const [introDone, setIntroDone] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [showDome, setShowDome] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  /* -------------------------------------------------- */
  /* 🎵 SMOOTH FADE-IN AUDIO */
  /* -------------------------------------------------- */
  const fadeInAudio = () => {
    if (!audioRef.current) return;

    const audio = audioRef.current;
    audio.volume = 0;

    audio.play().catch(() => {});

    let volume = 0;
    const fade = setInterval(() => {
      if (volume < 0.4) {
        volume += 0.01;
        audio.volume = volume;
      } else {
        clearInterval(fade);
      }
    }, 150);
  };

  const handleIntroFinish = () => {
    setIntroDone(true);

    setTimeout(() => {
      fadeInAudio();
    }, 600);
  };

  /* -------------------------------------------------- */
  /* 🎬 DETECT END OF TIMELINE */
  /* -------------------------------------------------- */
  // useEffect(() => {
  //   const handleScroll = () => {
  //     if (!timelineRef.current || transitioning || showDome) return;

  //     const rect = timelineRef.current.getBoundingClientRect();
  //     const reachedBottom = rect.bottom <= window.innerHeight + 50;

  //     if (reachedBottom) {
  //       setTransitioning(true);

  //       // Optional: fade out music before dome
  //       if (audioRef.current) {
  //         const audio = audioRef.current;
  //         let volume = audio.volume;

  //         const fadeOut = setInterval(() => {
  //           if (volume > 0.05) {
  //             volume -= 0.02;
  //             audio.volume = volume;
  //           } else {
  //             clearInterval(fadeOut);
  //             audio.pause();
  //           }
  //         }, 150);
  //       }

  //       document.body.style.overflow = "hidden";

  //       setTimeout(() => {
  //         setShowDome(true);
  //       }, 1200);
  //     }
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, [transitioning, showDome]);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current || transitioning || showDome) return;

      const rect = timelineRef.current.getBoundingClientRect();
      const reachedBottom = rect.bottom <= window.innerHeight + 50;

      if (reachedBottom) {
        setTransitioning(true);

        // DO NOT pause audio
        // Just transition visually

        document.body.style.overflow = "hidden";

        setTimeout(() => {
          setShowDome(true);
        }, 1200);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transitioning, showDome]);

  return (
    <main className="relative bg-black overflow-x-hidden">
      {!introDone && <IntroOverlay onFinish={handleIntroFinish} />}

      {/* HERO + TIMELINE */}
      {!showDome && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: transitioning ? 0 : introDone ? 1 : 0 }}
          transition={{ duration: 2 }}
          className="bg-black"
        >
          <BirthdayHero />
          <div ref={timelineRef}>
            <BirthdayTimeline />
          </div>
        </motion.div>
      )}

      {/* BLACK SCREEN + DOME */}
      {showDome && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="fixed inset-0 bg-black flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            className="w-full h-full"
          >
            <DomeGallery
              fit={0.8}
              minRadius={600}
              maxVerticalRotationDeg={5}
              segments={34}
              dragDampening={2}
              grayscale={false}
            />
          </motion.div>
        </motion.section>
      )}

      {/* 🎵 Background Music */}
      <audio
        ref={audioRef}
        src="/music/Dooron-Dooron.mp3"
        loop
        preload="auto"
      />
    </main>
  );
}