'use client'

import Image from 'next/image'
import {
  motion,
  AnimatePresence,
} from 'framer-motion'

import { Speaker } from '@/types/Speaker'

type SpeakerModalProps = {
  speaker: Speaker | null
  isOpen: boolean
  onClose: () => void
}

export default function SpeakerModal({
  speaker,
  isOpen,
  onClose,
}: SpeakerModalProps) {
  if (!speaker) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="
            fixed
            inset-0
            z-50
            overflow-y-auto
            bg-black/70
            p-4
            backdrop-blur-md
          "
        >
          {/* ====================================================== */}
          {/* CENTER WRAPPER */}
          {/* ====================================================== */}

          <motion.div
            initial={{
              scale: 0.92,
              y: 30,
            }}
            animate={{
              scale: 1,
              y: 0,
            }}
            exit={{
              scale: 0.92,
              opacity: 0,
            }}
            transition={{
              duration: 0.35,
            }}
            className="
              mx-auto
              my-10
              flex
              min-h-[calc(100vh-5rem)]
              items-center
              justify-center
            "
          >
            {/* ====================================================== */}
            {/* MODAL */}
            {/* ====================================================== */}

            <div
              className="
                relative
                w-full
                max-w-4xl
                overflow-hidden
                rounded-4xl
                bg-white
                shadow-[0_30px_100px_rgba(0,0,0,0.45)]
              "
            >
              {/* ====================================================== */}
              {/* CLOSE BUTTON */}
              {/* ====================================================== */}

              <button
                onClick={onClose}
                className="
                  absolute
                  right-4
                  top-4
                  z-50
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  bg-black
                  text-xl
                  font-bold
                  text-white
                  transition-all
                  duration-300
                  hover:rotate-90
                  hover:bg-red-600
                "
              >
                ×
              </button>

              {/* ====================================================== */}
              {/* CONTENT */}
              {/* ====================================================== */}

              <div className="grid lg:grid-cols-2">
                {/* ====================================================== */}
                {/* IMAGE SIDE */}
                {/* ====================================================== */}

                <div
                  className="
                    relative
                    flex
                    items-center
                    justify-center
                    bg-linear-to-br
                    from-red-500
                    via-rose-400
                    to-orange-300
                    p-6
                    md:p-10
                  "
                >
                  <motion.div
                    initial={{
                      scale: 0.95,
                    }}
                    animate={{
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.4,
                    }}
                    className="
                      relative
                      h-85
                      w-62.5
                      overflow-hidden
                      rounded-[28px]
                      shadow-2xl
                      md:h-105
                      md:w-75
                    "
                  >
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      fill
                      className="object-cover object-top"
                    />
                  </motion.div>
                </div>

                {/* ====================================================== */}
                {/* TEXT SIDE */}
                {/* ====================================================== */}

                <div
                  className="
                    flex
                    flex-col
                    justify-center
                    p-7
                    md:p-12
                  "
                >
                  {/* LABEL */}
                  <p
                    className="
                      text-xs
                      font-semibold
                      uppercase
                      tracking-[0.35em]
                      text-red-500
                    "
                  >
                    TEDx Speaker
                  </p>

                  {/* NAME */}
                  <h2
                    className="
                      mt-4
                      text-3xl
                      font-black
                      leading-tight
                      text-black
                      md:text-5xl
                    "
                  >
                    {speaker.name}
                  </h2>

                  {/* TITLE */}
                  <p
                    className="
                      mt-4
                      text-lg
                      font-medium
                      text-zinc-500
                      md:text-xl
                    "
                  >
                    {speaker.title}
                  </p>

                  {/* DESCRIPTION */}
                  <p
                    className="
                      mt-7
                      text-sm
                      leading-7
                      text-zinc-600
                      md:text-base
                      md:leading-8
                    "
                  >
                    {speaker.body}
                  </p>

                  {/* ====================================================== */}
                  {/* BUTTONS */}
                  {/* ====================================================== */}

                  <div className="mt-8 flex flex-wrap gap-4">
                    <button
                      className="
                        rounded-full
                        bg-red-600
                        px-6
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        transition-all
                        duration-300
                        hover:scale-105
                        hover:bg-red-500
                      "
                    >
                      View Talk
                    </button>

                    <button
                      onClick={onClose}
                      className="
                        rounded-full
                        border
                        border-zinc-300
                        px-6
                        py-3
                        text-sm
                        font-semibold
                        text-black
                        transition-all
                        duration-300
                        hover:bg-zinc-100
                      "
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}