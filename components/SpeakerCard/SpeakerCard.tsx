'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

import { Speaker } from '@/types/Speaker'

type SpeakerCardProps = {
  speaker: Speaker
  onOpen: () => void
  index: number
}

export default function SpeakerCard({
  speaker,
  onOpen,
  index,
}: SpeakerCardProps) {
  /*
   |--------------------------------------------------------------------------
   | GRADIENTS
   |--------------------------------------------------------------------------
   */

  const gradients = [
    'from-red-500 via-rose-400 to-orange-300',
    'from-cyan-500 via-sky-400 to-blue-300',
    'from-violet-500 via-fuchsia-400 to-pink-300',
    'from-emerald-500 via-green-400 to-lime-300',
    'from-amber-500 via-yellow-400 to-orange-300',
  ]

  /*
   |--------------------------------------------------------------------------
   | HYDRATION SAFE GRADIENT
   |--------------------------------------------------------------------------
   */

  const gradient =
    gradients[index % gradients.length]

  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.35 }}
      className="group relative pt-10"
    >
      {/* ====================================================== */}
      {/* FLOATING IMAGE */}
      {/* ====================================================== */}

      <motion.div
        whileHover={{
          scale: 1.03,
          y: -8,
        }}
        transition={{ duration: 0.4 }}
        className="
          absolute
          left-1/2
          top-0
          z-30
          -translate-x-1/2
        "
      >
        <div
          className="
            relative
            h-[300px]
            w-[210px]
            overflow-hidden
            rounded-[30px]
            shadow-[0_20px_40px_rgba(0,0,0,0.45)]
          "
        >
          {/* IMAGE */}
          <Image
            src={speaker.image}
            alt={speaker.name}
            fill
            className="object-cover object-top"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </div>
      </motion.div>

      {/* ====================================================== */}
      {/* MAIN CARD */}
      {/* ====================================================== */}

      <div
        className={`
          relative
          h-[300px]
          overflow-hidden
          rounded-[36px]
          bg-gradient-to-br
          ${gradient}
          p-6
          shadow-[0_20px_50px_rgba(0,0,0,0.30)]
          transition-all
          duration-500
        `}
      >
        {/* HOVER GLOW */}
        <div
          className="
            absolute
            inset-0
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
        >
          <div
            className="
              absolute
              inset-0
              rounded-[36px]
              bg-white/10
              backdrop-blur-[2px]
            "
          />
        </div>

        {/* ====================================================== */}
        {/* CONTENT */}
        {/* ====================================================== */}

        <div
          className="
            absolute
            bottom-6
            left-6
            right-6
            z-20
          "
        >
          <div
            className="
              transition-all
              duration-500
            "
          >
            {/* NAME */}
            <h2
              className="
                text-2xl
                font-black
                leading-tight
                text-white
                drop-shadow-lg
              "
            >
              {speaker.name}
            </h2>

            {/* BUTTON */}
            <button
              onClick={onOpen}
              className="
                mt-6
                rounded-full
                bg-black
                px-6
                py-3
                text-sm
                font-bold
                text-white
                transition-all
                duration-300
                hover:scale-105
                hover:bg-white
                hover:text-black
              "
            >
              Know More
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}