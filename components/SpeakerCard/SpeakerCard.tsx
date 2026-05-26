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
  const gradients = [
    'from-red-500 via-rose-400 to-orange-300',
    'from-cyan-500 via-sky-400 to-blue-300',
    'from-violet-500 via-fuchsia-400 to-pink-300',
    'from-emerald-500 via-green-400 to-lime-300',
    'from-amber-500 via-yellow-400 to-orange-300',
  ]

  const gradient =
    gradients[index % gradients.length]

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative w-[260px] pt-8"
    >
      {/* ====================================================== */}
      {/* IMAGE */}
      {/* ====================================================== */}

      <div className="absolute left-1/2 top-0 z-30 -translate-x-1/2">
        <div
          className="
            relative
            h-[240px]
            w-[180px]
            overflow-hidden
            rounded-[28px]
            shadow-[0_20px_40px_rgba(0,0,0,0.45)]
          "
        >
          <Image
            src={speaker.image}
            alt={speaker.name}
            fill
            className="object-cover object-top"
          />
        </div>
      </div>

      {/* ====================================================== */}
      {/* CARD */}
      {/* ====================================================== */}

      <div
        className={`
          relative
          mt-28
          h-[180px]
          rounded-[32px]
          bg-gradient-to-br
          ${gradient}
          px-6
          pb-6
          pt-24
          shadow-[0_20px_50px_rgba(0,0,0,0.30)]
        `}
      >
        {/* NAME */}
        <h2
          className="
            text-center
            text-2xl
            font-black
            leading-tight
            text-white
          "
        >
          {speaker.name}
        </h2>

        {/* BUTTON */}
        <div className="mt-5 flex justify-center">
          <button
            onClick={onOpen}
            className="
              rounded-full
              bg-black
              px-5
              py-2.5
              text-xs
              font-bold
              uppercase
              tracking-wide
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
    </motion.div>
  )
}