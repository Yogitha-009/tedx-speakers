'use client'

export default function SpeakerSkeleton() {
  return (
    <div className="animate-pulse">
      <div
        className="
          grid
          items-center
          gap-14
          lg:grid-cols-2
          lg:gap-20
        "
      >
        {/* IMAGE SKELETON */}
        <div className="relative">
          {/* GLOW */}
          <div className="absolute inset-0 rounded-[40px] bg-zinc-800/40 blur-3xl" />

          {/* IMAGE BOX */}
          <div
            className="
              relative
              overflow-hidden
              rounded-[40px]
              border
              border-white/5
              bg-zinc-900
            "
          >
            {/* IMAGE PLACEHOLDER */}
            <div
              className="
                h-112.5
                w-full
                bg-zinc-800
                md:h-162.5"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />

            {/* YEAR BADGE */}
            <div
              className="
                absolute
                left-6
                top-6
                h-10
                w-24
                rounded-full
                bg-zinc-700
              "
            />
          </div>
        </div>

        {/* CONTENT SKELETON */}
        <div className="flex flex-col justify-center">
          {/* LABEL */}
          <div className="mb-6 flex items-center gap-3">
            <div className="h-0.5 w-14 bg-zinc-700" />

            <div className="h-4 w-32 rounded-full bg-zinc-700" />
          </div>

          {/* NAME */}
          <div className="h-16 w-[70%] rounded-2xl bg-zinc-700" />

          {/* TITLE */}
          <div className="mt-6 h-10 w-[85%] rounded-2xl bg-zinc-800" />

          {/* DESCRIPTION */}
          <div className="mt-10 space-y-4">
            <div className="h-5 w-full rounded-full bg-zinc-800" />

            <div className="h-5 w-full rounded-full bg-zinc-800" />

            <div className="h-5 w-[92%] rounded-full bg-zinc-800" />

            <div className="h-5 w-[80%] rounded-full bg-zinc-800" />
          </div>

          {/* BUTTONS */}
          <div className="mt-12 flex gap-5">
            <div className="h-14 w-40 rounded-full bg-zinc-700" />

            <div className="h-14 w-40 rounded-full bg-zinc-800" />
          </div>

          {/* INFO BOXES */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {/* BOX 1 */}
            <div
              className="
                rounded-[28px]
                border
                border-white/5
                bg-zinc-900
                p-6
              "
            >
              <div className="h-4 w-28 rounded-full bg-zinc-700" />

              <div className="mt-5 h-10 w-24 rounded-2xl bg-zinc-800" />
            </div>

            {/* BOX 2 */}
            <div
              className="
                rounded-[28px]
                border
                border-white/5
                bg-zinc-900
                p-6
              "
            >
              <div className="h-4 w-28 rounded-full bg-zinc-700" />

              <div className="mt-5 h-10 w-32 rounded-2xl bg-zinc-800" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}