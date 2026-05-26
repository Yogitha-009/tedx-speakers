'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

import { Speaker } from '@/types/Speaker'

type SpeakerProfileProps = {
  speaker: Speaker
  reverse?: boolean
}

export default function SpeakerProfile({
  speaker,
  reverse = false,
}: SpeakerProfileProps) {
  return (
    <section
      className={`
        grid
        items-center
        gap-12
        py-20
        lg:grid-cols-2
        lg:gap-16
        ${
          reverse
            ? 'lg:[&>*:first-child]:order-2'
            : ''
        }
      `}
    >
      {/* ====================================================== */}
      {/* IMAGE SECTION */}
      {/* ====================================================== */}

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="relative"
      >
        {/* GLOW */}
        <div className="absolute inset-0 rounded-[40px] bg-red-600/10 blur-3xl" />

        {/* IMAGE CONTAINER */}
        <div
          className="
            relative
            overflow-hidden
            rounded-[36px]
            border
            border-white/10
            bg-zinc-900
          "
        >
          {/* IMAGE */}
          <div className="relative h-[420px] w-full lg:h-[520px]">
            <Image
              src={speaker.image}
              alt={speaker.name}
              fill
              className="object-cover object-top"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>
      </motion.div>

      {/* ====================================================== */}
      {/* CONTENT SECTION */}
      {/* ====================================================== */}

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        viewport={{ once: true }}
        className="flex flex-col justify-center"
      >
        {/* LABEL */}
        <div className="mb-5 flex items-center gap-3">
          <div className="h-[2px] w-14 bg-red-600" />

          <p
            className="
              text-sm
              uppercase
              tracking-[0.3em]
              text-red-500
            "
          >
            TEDx Speaker
          </p>
        </div>

        {/* NAME */}
        <h2
          className="
            text-4xl
            font-black
            leading-tight
            tracking-tight
            text-white
            md:text-5xl
          "
        >
          {speaker.name}
        </h2>

        {/* TITLE */}
        <p
          className="
            mt-5
            text-2xl
            font-medium
            leading-relaxed
            text-zinc-300
          "
        >
          {speaker.title}
        </p>

        {/* DESCRIPTION */}
        <p
          className="
            mt-8
            max-w-2xl
            text-base
            leading-8
            text-zinc-400
            lg:text-lg
          "
        >
          {speaker.body}
        </p>

        {/* BUTTON */}
        <div className="mt-10">
          <button
            className="
              rounded-full
              bg-red-600
              px-8
              py-4
              text-sm
              font-bold
              uppercase
              tracking-wide
              text-white
              transition-all
              duration-300
              hover:scale-105
              hover:bg-red-500
            "
          >
            Buy Tickets
          </button>
        </div>
      </motion.div>
    </section>
  )
}