"use client";

import React from "react";
import { motion } from "framer-motion";
import { Timeline } from "@/components/ui/timeline";
import { image } from "framer-motion/client";

export function BirthdayTimeline() {
  const data = [
    {
      title: "The Day We Met (14th Sept 2025)",
      content: (
        <div>
          <p className="mb-6 text-sm text-neutral-300 font-medium">
            The day my life changed forever. I didn’t know it yet,
            but I had just met the girl who would become my everything.
          </p>
          <img
            src="/images/0.jpeg"
            alt="First memory"
            className="w-full max-w-xs mx-auto max-h-[300px] object-contain rounded-xl shadow-xl"
          />
        </div>
      ),
    },
    {
      title: "The Confession ❤️(1st October 2025)",
      content: (
        <div>
          <p className="mb-6 text-sm text-neutral-300 font-medium">
            I never knew that moment of my life will eventually lead to the most beautiful relationship of my life.
            Getting to know you, loving you, and being loved by you has been the greatest gift I could ever ask for.
          </p>
          <div className="w-full rounded-xl bg-neutral-900 p-4 shadow-xl">
            <img
              src="/images/37.jpeg"
              alt="First memory"
              className="w-full max-w-xs mx-auto max-h-[300px] object-contain rounded-xl shadow-xl"
            />
          </div>
        </div>
      ),
    },
    {
      title: "All The Little Moments 💕",
      content: (
        <div>
          <p className="mb-4 text-sm text-neutral-300 font-medium">
            It’s not just the big days. It’s:
          </p>
          <div className="space-y-2 text-sm text-neutral-400">
            <div>💗 Late night talks</div>
            <div>💗 Your laughs and smiles</div>
            <div>💗 The time spent together</div>
            <div>💗 The way you say my name</div>
            <div>💗 The room saga</div>
            <div>💗 and even the distance, the longing for you.</div>
          </div>
        </div>
      ),
    },
    {
      title: "Today 🎂(1st March 2026)",
      content: (
        <div>
          <p className="mb-6 text-sm text-neutral-300 font-medium">
            Happy Birthday to the love of my life.
            I can’t wait to create a lifetime of memories with you.
          </p>
          <div className="rounded-xl bg-rose-900/40 backdrop-blur-md p-6 text-center border border-rose-500/30">
            <h3 className="text-lg font-semibold text-rose-400">
              I love you. Always. 💖
            </h3>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="relative bg-black py-32 transition-colors duration-1000">
      
      {/* Smooth top fade from hero */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/0 to-black pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="mx-auto max-w-5xl px-6"
      >
        <Timeline data={data} />
      </motion.div>

      {/* Smooth fade into dome section */}
      <div className="absolute bottom-0 left-0 w-full h-60 bg-gradient-to-b from-black/0 to-black pointer-events-none" />
    </section>
  );
}