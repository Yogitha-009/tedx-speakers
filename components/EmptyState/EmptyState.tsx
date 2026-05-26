type EmptyStateProps = {
  title?: string
  description?: string
}

export default function EmptyState({
  title = 'No speakers available',
  description = 'Please check back later for upcoming TEDx speakers and event updates.',
}: EmptyStateProps) {
  return (
    <div
      className="
        flex
        min-h-100
        flex-col
        items-center
        justify-center
        rounded-[40px]
        border
        border-dashed
        border-zinc-700
        bg-zinc-900/40
        px-6
        py-20
        text-center
        backdrop-blur-md
      "
    >
      {/* ICON */}
      <div
        className="
          flex
          h-24
          w-24
          items-center
          justify-center
          rounded-full
          bg-red-600/10
          ring-1
          ring-red-500/20
        "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-12 w-12 text-red-500"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 9V5.25m0 0A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25V9m7.5 0v9.75A2.25 2.25 0 0113.5 21h-3a2.25 2.25 0 01-2.25-2.25V9m7.5 0h-7.5"
          />
        </svg>
      </div>

      {/* TITLE */}
      <h2
        className="
          mt-8
          text-3xl
          font-black
          tracking-tight
          text-white
          md:text-4xl
        "
      >
        {title}
      </h2>

      {/* DESCRIPTION */}
      <p
        className="
          mt-5
          max-w-2xl
          text-lg
          leading-8
          text-zinc-400
        "
      >
        {description}
      </p>

      {/* DECORATIVE LINE */}
      <div className="mt-10 h-0.5 w-24 bg-red-600" />
    </div>
  )
}