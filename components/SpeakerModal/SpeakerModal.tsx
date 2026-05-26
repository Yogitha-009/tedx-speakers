'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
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

  const gradients = [
    'from-red-500 via-orange-400 to-yellow-300',
    'from-cyan-500 via-sky-400 to-blue-300',
    'from-fuchsia-500 via-pink-400 to-rose-300',
    'from-violet-500 via-purple-400 to-indigo-300',
  ]

  const randomGradient =
    gradients[
      Math.floor(Math.random() * gradients.length)
    ]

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
            flex
            items-center
            justify-center
            bg-black/70
            p-4
            backdrop-blur-md
          "
        >
          {/* BACKDROP */}
          <div
            onClick={onClose}
            className="absolute inset-0"
          />

          {/* MODAL */}
          <motion.div
            initial={{ scale: 0.85, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="
              relative
              z-50
              w-full
              max-w-7xl
              overflow-hidden
              rounded-[40px]
              border
              border-white/10
              bg-zinc-950
              shadow-[0_30px_100px_rgba(0,0,0,0.45)]
            "
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={onClose}
              className="
                absolute
                right-6
                top-6
                z-50
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full
                bg-white/10
                text-2xl
                text-white
                backdrop-blur-md
                transition-all
                duration-300
                hover:rotate-90
                hover:bg-white/20
              "
            >
              ×
            </button>

            <div className="grid lg:grid-cols-2">
              {/* LEFT IMAGE SECTION */}
              <div
                className={`
                  relative
                  flex
                  items-center
                  justify-center
                  overflow-hidden
                  bg-linear-to-br
                  ${randomGradient}
                  p-10
                `}
              >
                {/* BACKGROUND GLOW */}
                <div className="absolute inset-0 bg-black/10" />

                {/* IMAGE */}
                <motion.div
                  initial={{ scale: 0.92 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="
                    relative
                    z-20
                    h-125
                    w-full
                    max-w-95
                    overflow-hidden
                    rounded-[36px]
                    shadow-2xl
                    md:h-162.5
                  "
                >
                  <Image
                    src={speaker.image}
                    alt={speaker.name}
                    fill
                    className="object-cover object-top"
                  />

                  {/* IMAGE OVERLAY */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />
                </motion.div>
              </div>

              {/* RIGHT CONTENT SECTION */}
              <div
                className="
                  flex
                  flex-col
                  justify-center
                  p-8
                  md:p-14
                  lg:p-16
                "
              >
                {/* LABEL */}
                <p
                  className="
                    text-sm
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
                    mt-5
                    text-4xl
                    font-black
                    leading-tight
                    text-white
                    md:text-6xl
                  "
                >
                  {speaker.name}
                </h2>

                {/* TITLE */}
                <p
                  className="
                    mt-5
                    text-2xl
                    font-semibold
                    leading-snug
                    text-zinc-300
                  "
                >
                  {speaker.title}
                </p>

                {/* DESCRIPTION */}
                <p
                  className="
                    mt-10
                    text-lg
                    leading-9
                    text-zinc-400
                  "
                >
                  {speaker.body}
                </p>

                {/* INFO BOXES */}
                <div className="mt-12 grid gap-5 sm:grid-cols-2">
                  {/* YEAR */}
                  <div
                    className="
                      rounded-[28px]
                      border
                      border-white/10
                      bg-white/5
                      p-6
                      backdrop-blur-md
                    "
                  >
                    <p
                      className="
                        text-sm
                        uppercase
                        tracking-wider
                        text-zinc-500
                      "
                    >
                      Event Year
                    </p>

                    <h4 className="mt-3 text-3xl font-black text-white">
                      {new Date(speaker.year).getFullYear()}
                    </h4>
                  </div>

                  {/* STATUS */}
                  <div
                    className="
                      rounded-[28px]
                      border
                      border-white/10
                      bg-white/5
                      p-6
                      backdrop-blur-md
                    "
                  >
                    <p
                      className="
                        text-sm
                        uppercase
                        tracking-wider
                        text-zinc-500
                      "
                    >
                      Status
                    </p>

                    <h4 className="mt-3 text-3xl font-black text-green-400">
                      Published
                    </h4>
                  </div>
                </div>

                {/* BUTTONS */}
                <div className="mt-12 flex flex-wrap gap-5">
                  {/* PRIMARY */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    className="
                      rounded-full
                      bg-red-600
                      px-8
                      py-4
                      text-sm
                      font-black
                      uppercase
                      tracking-wider
                      text-white
                      transition-all
                      duration-300
                      hover:bg-red-500
                    "
                  >
                    View Talk
                  </motion.button>

                  {/* SECONDARY */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onClose}
                    className="
                      rounded-full
                      border
                      border-white/20
                      bg-white/5
                      px-8
                      py-4
                      text-sm
                      font-black
                      uppercase
                      tracking-wider
                      text-white
                      backdrop-blur-md
                      transition-all
                      duration-300
                      hover:bg-white/10
                    "
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}