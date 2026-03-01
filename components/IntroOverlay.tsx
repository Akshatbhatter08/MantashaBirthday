"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

const lines = [
  "Hey you...",
  "My Birthday Girl.",
  "I hope you had a great day today.",
  "I tried my best to make it the best birthday for you",
  "From the Video to the Birthday Box and more",
  "I hope you liked it.",
  "I know I’m not the best at expressing myself", 
  "but I want you to know how much you mean to me.",
  "You are the most important person in my life", 
  "and I am so grateful to have you by my side.",
  "I might mess up sometimes", 
  "stress you out or upset you",
  "and I'm probably not the best boyfriend ever but...",
  "",
  "...but I'll always keep on trying my best to make you smile", 
  "To make you feel loved.",
  "You're never alone as long as I breathe.",
  "Happy Birthday my everything!", 
  "I hope I didn't ruin today for you.",
  "Stay blessed and smiling always", 
  "This is just a final gift for you..."
]

export default function IntroOverlay({ onFinish }: { onFinish: () => void }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    document.body.style.overflow = "hidden"

    const isLastLine = index === lines.length - 1

    const timer = setTimeout(() => {
      if (!isLastLine) {
        setIndex((prev) => prev + 1)
      } else {
        // Hold final line longer
        setTimeout(() => {
          document.body.style.overflow = "auto"
          onFinish()
        }, 3500)
      }
    }, 4000) // Slower pacing per line (~4s)

    return () => clearTimeout(timer)
  }, [index, onFinish])

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black text-white">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
          transition={{
            duration: 1.8,
            ease: "easeInOut"
          }}
          className="text-2xl md:text-4xl text-center px-6 font-light leading-relaxed"
        >
          {lines[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}