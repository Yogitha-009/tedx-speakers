'use client'

import { useRef } from 'react'

import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import SpeakerCard from '@/components/SpeakerCard/SpeakerCard'

import { Speaker } from '@/types/Speaker'

type Props = {
  year: string
  speakers: Speaker[]
  onSpeakerClick: (speaker: Speaker) => void
}

export default function PastSpeakerCarousel({
  year,
  speakers,
  onSpeakerClick,
}: Props) {
  const scrollRef =
    useRef<HTMLDivElement>(null)

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({
      left: -900,
      behavior: 'smooth',
    })
  }

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: 900,
      behavior: 'smooth',
    })
  }

  return (
    <section className="space-y-10">
      {/* ====================================================== */}
      {/* HEADER */}
      {/* ====================================================== */}

      <div className="flex items-center justify-between">
        <div>
          <p
            className="
              text-sm
              uppercase
              tracking-[0.3em]
              text-red-500
            "
          >
            TEDx Archive
          </p>

          <h2
            className="
              mt-2
              text-4xl
              font-black
              text-white
            "
          >
            {year}
          </h2>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-4">
          <button
            onClick={scrollLeft}
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              bg-zinc-900
              text-white
              transition-all
              duration-300
              hover:bg-red-600
            "
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={scrollRight}
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              bg-zinc-900
              text-white
              transition-all
              duration-300
              hover:bg-red-600
            "
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      {/* ====================================================== */}
      {/* SPEAKER ROW */}
      {/* ====================================================== */}

      <div
        ref={scrollRef}
        className="
          flex
          gap-10
          overflow-x-auto
          scroll-smooth
          pb-6
          scrollbar-hide
        "
      >
        {speakers.map((speaker, index) => (
          <div
            key={speaker.name}
            className="flex-shrink-0"
          >
            <SpeakerCard
              speaker={speaker}
              index={index}
              onOpen={() =>
                onSpeakerClick(speaker)
              }
            />
          </div>
        ))}
      </div>
    </section>
  )
}