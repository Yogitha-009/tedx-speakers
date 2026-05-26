'use client'

import { useMemo, useState } from 'react'

import SpeakerModal from '@/components/SpeakerModal/SpeakerModal'
import SpeakerSkeleton from '@/components/SpeakerSkeleton/SpeakerSkeleton'
import SpeakerHeader from '@/components/SpeakerHeader/SpeakerHeader'
import SpeakerProfile from '@/components/SpeakerProfile/SpeakerProfile'
import SpeakerSection from '@/components/SpeakerSection/SpeaderSection'
import EmptyState from '@/components/EmptyState/EmptyState'
import PastSpeakerCarousel from '@/components/PastSpeakerCarousel/PastSpeakerCarousel'

import { Speaker } from '@/types/Speaker'

import {
  getCurrentSpeakers,
  getPastSpeakers,
} from '@/services/SpeakerService'

export default function SpeakersPage() {
  /*
   |--------------------------------------------------------------------------
   | STATES
   |--------------------------------------------------------------------------
   */

  const [loading] = useState(false)

  const [selectedSpeaker, setSelectedSpeaker] =
    useState<Speaker | null>(null)

  const [searchQuery, setSearchQuery] =
    useState('')

  const [selectedYear, setSelectedYear] =
    useState<string>('all')

  /*
   |--------------------------------------------------------------------------
   | DATA
   |--------------------------------------------------------------------------
   */

  const currentSpeakers =
    getCurrentSpeakers()

  const pastSpeakers =
    getPastSpeakers()

  /*
   |--------------------------------------------------------------------------
   | AVAILABLE YEARS
   |--------------------------------------------------------------------------
   */

  const availableYears = useMemo(() => {
    const years = pastSpeakers.map(
      (speaker) => speaker.year
    )

    return [
      'all',
      ...Array.from(new Set(years)),
    ]
  }, [pastSpeakers])

  /*
   |--------------------------------------------------------------------------
   | FILTERED PAST SPEAKERS
   |--------------------------------------------------------------------------
   */

  const filteredPastSpeakers = useMemo(() => {
    return pastSpeakers.filter((speaker) => {
      const matchesSearch =
        speaker.name
          .toLowerCase()
          .includes(
            searchQuery.toLowerCase()
          ) ||
        speaker.title
          .toLowerCase()
          .includes(
            searchQuery.toLowerCase()
          )

      const matchesYear =
        selectedYear === 'all'
          ? true
          : speaker.year.toString() ===
            selectedYear

      return (
        matchesSearch && matchesYear
      )
    })
  }, [
    pastSpeakers,
    searchQuery,
    selectedYear,
  ])

  /*
   |--------------------------------------------------------------------------
   | LOADING STATE
   |--------------------------------------------------------------------------
   */

  if (loading) {
    return (
      <main className="min-h-screen bg-black px-6 py-20">
        <div className="mx-auto max-w-7xl space-y-32">
          <SpeakerSkeleton />

          <SpeakerSkeleton />
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* ========================================================= */}
      {/* HERO SECTION */}
      {/* ========================================================= */}

      <section
        className="
          relative
          overflow-hidden
          border-b
          border-white/10
          px-6
          py-32
        "
      >
        {/* BACKGROUND GLOW */}
        <div
          className="
            absolute
            left-1/2
            top-0
            h-[500px]
            w-[500px]
            -translate-x-1/2
            rounded-full
            bg-red-600/20
            blur-3xl
          "
        />

        <div className="relative mx-auto max-w-6xl text-center">
          {/* LABEL */}
          <p
            className="
              text-sm
              font-semibold
              uppercase
              tracking-[0.4em]
              text-red-500
            "
          >
            TEDx Speaker Showcase
          </p>

          {/* TITLE */}
          <h1
            className="
              mt-8
              text-5xl
              font-black
              leading-tight
              tracking-tight
              md:text-7xl
              lg:text-8xl
            "
          >
            Voices
            <span className="text-red-500">
              {' '}
              That Inspire
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              mx-auto
              mt-10
              max-w-3xl
              text-lg
              leading-9
              text-zinc-400
              md:text-xl
            "
          >
            Discover visionaries,
            innovators, creators,
            entrepreneurs, and
            storytellers shaping the
            future through powerful
            TEDx conversations.
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* CURRENT SPEAKERS */}
      {/* ========================================================= */}

      <SpeakerSection
        id="current-speakers"
        className="bg-black"
      >
        <SpeakerHeader
          title="Current Speakers"
          subtitle="Meet the speakers for this year’s TEDx event."
        />

        {/* EMPTY STATE */}
        {currentSpeakers.length ===
        0 ? (
          <EmptyState />
        ) : (
          <div className="mt-24">
            {currentSpeakers.map(
              (
                speaker,
                index
              ) => (
                <SpeakerProfile
                  key={speaker.name}
                  speaker={speaker}
                  reverse={
                    index % 2 !== 0
                  }
                />
              )
            )}
          </div>
        )}
      </SpeakerSection>

      {/* ========================================================= */}
      {/* PAST SPEAKERS */}
      {/* ========================================================= */}

      <SpeakerSection
        id="past-speakers"
        className="bg-black text-white"
      >
        <SpeakerHeader
          title="Past Speakers"
          subtitle="Explore memorable speakers from previous TEDx events."
        />

        {/* ========================================================= */}
        {/* SEARCH + FILTER */}
        {/* ========================================================= */}

        <div
          className="
            mb-20
            flex
            flex-col
            gap-5
            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search speakers..."
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery(
                e.target.value
              )
            }
            className="
              h-14
              w-full
              rounded-2xl
              border
              border-zinc-700
              bg-zinc-900
              px-5
              text-white
              outline-none
              transition-all
              duration-300
              focus:border-red-500
              md:max-w-md
            "
          />

          {/* YEAR FILTER */}
          <select
            value={selectedYear}
            onChange={(e) =>
              setSelectedYear(
                e.target.value
              )
            }
            className="
              h-14
              rounded-2xl
              border
              border-zinc-700
              bg-zinc-900
              px-5
              text-white
              outline-none
              transition-all
              duration-300
              focus:border-red-500
            "
          >
            {availableYears.map(
              (year) => (
                <option
                  key={year}
                  value={year}
                >
                  {year === 'all'
                    ? 'All Years'
                    : year}
                </option>
              )
            )}
          </select>
        </div>

        {/* EMPTY STATE */}
        {filteredPastSpeakers.length ===
        0 ? (
          <EmptyState
            title="No speakers found"
            description="Try adjusting your search or year filter."
          />
        ) : (
          <div className="space-y-28">
            {availableYears
              .filter(
                (year) =>
                  year !== 'all'
              )
              .map((year) => {
                const yearSpeakers =
                  filteredPastSpeakers.filter(
                    (speaker) =>
                      speaker.year.toString() ===
                      String(year)
                  )

                if (
                  yearSpeakers.length ===
                  0
                )
                  return null

                return (
                  <PastSpeakerCarousel
                    key={year}
                    year={String(
                      year
                    )}
                    speakers={
                      yearSpeakers
                    }
                    onSpeakerClick={(
                      speaker
                    ) =>
                      setSelectedSpeaker(
                        speaker
                      )
                    }
                  />
                )
              })}
          </div>
        )}
      </SpeakerSection>

      {/* ========================================================= */}
      {/* MODAL */}
      {/* ========================================================= */}

      <SpeakerModal
        speaker={selectedSpeaker}
        isOpen={
          !!selectedSpeaker
        }
        onClose={() =>
          setSelectedSpeaker(null)
        }
      />
    </main>
  )
}