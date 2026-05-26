'use client'

import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

type Speaker = {
  id: number
  name: string
  role: string
  image: string
  bio: string
  gradient: string
}

export default function DisneyStyleSpeakers() {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null)

  const speakers: Speaker[] = [
    {
      id: 1,
      name: 'Sophia Carter',
      role: 'AI Researcher',
      image:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop',
      bio: 'Sophia is an AI researcher working on ethical machine learning systems and future human-centered technologies.',
      gradient: 'from-pink-400 via-rose-300 to-orange-200',
    },
    {
      id: 2,
      name: 'James Anderson',
      role: 'Entrepreneur',
      image:'/speakerImages/image.png',
      bio: 'James builds startups focused on sustainability, innovation, and scalable digital ecosystems.',
      gradient: 'from-cyan-400 via-sky-300 to-blue-200',
    },
    {
      id: 3,
      name: 'Ava Williams',
      role: 'Creative Director',
      image:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1200&auto=format&fit=crop',
      bio: 'Ava leads immersive storytelling experiences blending art, technology, and emotional design.',
      gradient: 'from-violet-400 via-fuchsia-300 to-pink-200',
    },
  ]

  return (
    <div className="min-h-screen bg-[#f5f5f5] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-24 text-center">
          <h1 className="text-5xl font-black tracking-tight text-black md:text-7xl">
            TEDx Speakers
          </h1>

          <p className="mt-5 text-lg text-zinc-500">
            Disney-inspired interactive speaker showcase
          </p>
        </div>

        {/* CARDS */}
        <div className="grid gap-y-28 gap-x-10 md:grid-cols-2 xl:grid-cols-3">
          {speakers.map((speaker) => (
            <motion.div
              key={speaker.id}
              whileHover={{ y: -12 }}
              transition={{ duration: 0.35 }}
              className="group relative pt-32"
            >
              {/* FLOATING IMAGE */}
              <motion.div
                whileHover={{
                  scale: 1.08,
                  y: -18,
                }}
                transition={{ duration: 0.4 }}
                className="absolute -top-2 left-1/2 z-30 -translate-x-1/2"
              >
                <div className="relative h-[380px] w-[270px] overflow-hidden rounded-[36px] shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
                  <Image
                    src={speaker.image}
                    alt={speaker.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </motion.div>

              {/* CARD */}
              <div
                className={`relative h-[420px] rounded-[40px] bg-gradient-to-br ${speaker.gradient} p-8 shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500`}
              >
                {/* HOVER GLOW */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 rounded-[40px] bg-white/10 backdrop-blur-[2px]" />
                </div>

                {/* CONTENT */}
                <div className="absolute bottom-8 left-8 right-8 z-20">
                  <div className="translate-y-4 transition-all duration-500 group-hover:translate-y-0">
                    <h2 className="text-4xl font-black text-white">
                      {speaker.name}
                    </h2>

                    <p className="mt-2 text-lg text-white/80">
                      {speaker.role}
                    </p>

                    <button
                      onClick={() => setSelectedSpeaker(speaker)}
                      className="mt-8 rounded-full bg-white px-7 py-4 text-sm font-bold text-black transition-all duration-300 hover:scale-105"
                    >
                      Know More
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selectedSpeaker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.85, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-6xl overflow-hidden rounded-[40px] bg-white shadow-[0_30px_100px_rgba(0,0,0,0.35)]"
            >
              {/* CLOSE */}
              <button
                onClick={() => setSelectedSpeaker(null)}
                className="absolute right-6 top-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-black text-2xl text-white transition-all duration-300 hover:rotate-90"
              >
                ×
              </button>

              <div className="grid lg:grid-cols-2">
                {/* LEFT IMAGE */}
                <div
                  className={`relative flex items-center justify-center bg-gradient-to-br ${selectedSpeaker.gradient} p-10`}
                >
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative h-[600px] w-[420px] overflow-hidden rounded-[36px] shadow-2xl"
                  >
                    <Image
                      src={selectedSpeaker.image}
                      alt={selectedSpeaker.name}
                      fill
                      className="object-cover object-top"
                    />
                  </motion.div>
                </div>

                {/* RIGHT CONTENT */}
                <div className="flex flex-col justify-center p-10 md:p-16">
                  <p className="text-sm uppercase tracking-[0.35em] text-zinc-400">
                    TEDx Speaker
                  </p>

                  <h2 className="mt-5 text-5xl font-black text-black md:text-6xl">
                    {selectedSpeaker.name}
                  </h2>

                  <p className="mt-4 text-2xl text-zinc-500">
                    {selectedSpeaker.role}
                  </p>

                  <p className="mt-10 text-lg leading-9 text-zinc-600">
                    {selectedSpeaker.bio}
                  </p>

                  {/* INFO BOXES */}
                  <div className="mt-12 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-[28px] bg-zinc-100 p-6">
                      <p className="text-sm text-zinc-500">Category</p>

                      <h4 className="mt-3 text-2xl font-bold text-black">
                        Innovation
                      </h4>
                    </div>

                    <div className="rounded-[28px] bg-zinc-100 p-6">
                      <p className="text-sm text-zinc-500">Experience</p>

                      <h4 className="mt-3 text-2xl font-bold text-black">
                        Global Speaker
                      </h4>
                    </div>
                  </div>

                  {/* BUTTONS */}
                  <div className="mt-12 flex flex-wrap gap-4">
                    <button className="rounded-full bg-black px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105">
                      View Profile
                    </button>

                    <button
                      onClick={() => setSelectedSpeaker(null)}
                      className="rounded-full border border-zinc-300 px-8 py-4 font-semibold text-black transition-all duration-300 hover:bg-zinc-100"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}