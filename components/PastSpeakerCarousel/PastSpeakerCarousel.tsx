'use client'

import { useRef } from 'react'

import { ChevronLeft, ChevronRight } from 'lucide-react'

import SpeakerCard from '@/components/SpeakerCard/SpeakerCard'

import { Speaker } from '@/types/Speaker'

type PastSpeakerCarouselProps = {
  year: string
  speakers: Speaker[]
  onSpeakerClick: (speaker: Speaker) => void
}

export default function PastSpeakerCarousel({
  year,
  speakers,
  onSpeakerClick,
}: PastSpeakerCarouselProps) {
  /*
   |--------------------------------------------------------------------------
   | REF
   |--------------------------------------------------------------------------
   */

  const scrollRef =
    useRef<HTMLDivElement>(null)

  /*
   |--------------------------------------------------------------------------
   | SCROLL FUNCTIONS
   |--------------------------------------------------------------------------
   */

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -380,
        behavior: 'smooth',
      })
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 380,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="space-y-10">
      {/* ====================================================== */}
      {/* HEADER */}
      {/* ====================================================== */}

      <div
        className="
          flex
          items-center
          justify-between
        "
      >
        {/* YEAR */}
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
              mt-3
              text-4xl
              font-black
              text-white
              md:text-5xl
            "
          >
            {year}
          </h2>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-4">
          {/* LEFT */}
          <button
            onClick={scrollLeft}
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              bg-zinc-900
              text-white
              transition-all
              duration-300
              hover:bg-red-600
            "
          >
            <ChevronLeft size={24} />
          </button>

          {/* RIGHT */}
          <button
            onClick={scrollRight}
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              bg-zinc-900
              text-white
              transition-all
              duration-300
              hover:bg-red-600
            "
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* ====================================================== */}
      {/* CAROUSEL */}
      {/* ====================================================== */}

      <div
        ref={scrollRef}
        className="
          flex
          gap-8
          overflow-x-auto
          scroll-smooth
          pb-8
          scrollbar-hide
        "
      >
        {speakers.map((speaker, index) => (
          <div
            key={speaker.name}
            className="
              min-w-[280px]
              flex-shrink-0
              md:min-w-[320px]
            "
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