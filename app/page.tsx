'use client'

import { useEffect, useState } from 'react'

import {
  getCurrentSpeakers,
  getPastSpeakers,
} from '@/services/SpeakerService'

import { Speaker } from '@/types/Speaker'

import SpeakerSection from '@/components/SpeakerSection/SpeakerSection'
import SpeakerHeader from '@/components/SpeakerHeader/SpeakerHeader'
import SpeakerProfile from '@/components/SpeakerProfile/SpeakerProfile'
import SpeakerSkeleton from '@/components/SpeakerSkeleton/SpeakerSkeleton'
import SpeakerModal from '@/components/SpeakerModal/SpeakerModal'
import PastSpeakerCarousel from '@/components/PastSpeakerCarousel/PastSpeakerCarousel'
import EmptyState from '@/components/EmptyState/EmptyState'

export default function SpeakersPage() {
  const [currentSpeakers, setCurrentSpeakers] =
    useState<Speaker[]>([])

  const [pastSpeakers, setPastSpeakers] =
    useState<Speaker[]>([])

  const [loading, setLoading] = useState(true)

  const [selectedSpeaker, setSelectedSpeaker] =
    useState<Speaker | null>(null)

  const [isModalOpen, setIsModalOpen] =
    useState(false)

  useEffect(() => {
    const fetchSpeakers = async () => {
      try {
        setLoading(true)

        const current =
          await getCurrentSpeakers()

        const past =
          await getPastSpeakers()

        setCurrentSpeakers(current)

        setPastSpeakers(past)
      } catch (error) {
        console.error(
          'Error loading speakers:',
          error
        )
      } finally {
        setLoading(false)
      }
    }

    fetchSpeakers()
  }, [])

  // ======================================================
  // GROUP PAST SPEAKERS BY YEAR
  // ======================================================

  const groupedPastSpeakers =
    pastSpeakers.reduce(
      (
        acc: Record<string, Speaker[]>,
        speaker
      ) => {
        const year = String(
          speaker.year || 'Unknown'
        )

        if (!acc[year]) {
          acc[year] = []
        }

        acc[year].push(speaker)

        return acc
      },
      {}
    )

  // ======================================================
  // OPEN MODAL
  // ======================================================

  const openSpeakerModal = (
    speaker: Speaker
  ) => {
    setSelectedSpeaker(speaker)
    setIsModalOpen(true)
  }

  // ======================================================
  // CLOSE MODAL
  // ======================================================

  const closeSpeakerModal = () => {
    setIsModalOpen(false)

    setTimeout(() => {
      setSelectedSpeaker(null)
    }, 300)
  }

  // ======================================================
  // LOADING STATE
  // ======================================================

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white">
        <SpeakerSection>
          <SpeakerHeader
            title="TEDx Speakers"
            subtitle="Loading inspiring stories..."
          />

          <div className="space-y-32">
            <SpeakerSkeleton />
            <SpeakerSkeleton />
          </div>
        </SpeakerSection>
      </main>
    )
  }

  return (
    <main className="bg-black text-white">

    {/* HERO SECTION */}
      
      <section
        className="relative overflow-hidden border-b border-white/10 px-6 py-32"
      >
      {/* BACKGROUND GLOW */}
      <div
        className="absolute left-1/2 top-0 h-125 w-125 -translate-x-1/2 rounded-full bg-red-600/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl text-center">
      {/* LABEL */}
      <p className="text-sm font-semibold uppercase tracking-[0.4em] text-red-50">
        TEDx Speaker Showcase
      </p>

      {/* TITLE */}
      <h1 className="mt-8 text-5xl font-black leading-tight tracking-tight md:text-7xl lg:text-8xl">
        Voices
          <span className="text-red-500">
              {' '}
              That Inspire
          </span>
      </h1>

      {/* DESCRIPTION */}
      <p className="mx-auto mt-10 max-w-3xl text-lg leading-9 text-zinc-400 md:text-xl">
        Discover visionaries,
        innovators, creators,
        entrepreneurs, and
        storytellers shaping the
        future through powerful
        TEDx conversations.
      </p>
      </div>
      </section>

      
      {/* ====================================================== */}
      {/* CURRENT SPEAKERS */}
      {/* ====================================================== */}

      <SpeakerSection className="pt-28">
        <SpeakerHeader
          title="Current Speakers"
          subtitle="Meet the visionaries shaping the TEDx stage."
        />

        {currentSpeakers.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-32">
            {currentSpeakers.map(
              (speaker, index) => (
                <SpeakerProfile
                  key={
                    speaker._id ||
                    `${speaker.name}-${index}`
                  }
                  speaker={speaker}
                  reverse={index % 2 !== 0}
                />
              )
            )}
          </div>
        )}
      </SpeakerSection>

      {/* ====================================================== */}
      {/* PAST SPEAKERS */}
      {/* ====================================================== */}

      <SpeakerSection className="bg-zinc-950">
        <SpeakerHeader
          title="Past Speakers"
          subtitle="A legacy of unforgettable TEDx talks."
        />

        {Object.keys(groupedPastSpeakers)
          .length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-28">
            {Object.entries(
              groupedPastSpeakers
            )
              .sort(
                ([a], [b]) =>
                  Number(b) - Number(a)
              )
              .map(([year, speakers]) => (
                <PastSpeakerCarousel
                  key={year}
                  year={year}
                  speakers={speakers}
                  onSpeakerClick={
                    openSpeakerModal
                  }
                />
              ))}
          </div>
        )}
      </SpeakerSection>

      {/* ====================================================== */}
      {/* MODAL */}
      {/* ====================================================== */}

      <SpeakerModal
        speaker={selectedSpeaker}
        isOpen={isModalOpen}
        onClose={closeSpeakerModal}
      />
    </main>
  )
}