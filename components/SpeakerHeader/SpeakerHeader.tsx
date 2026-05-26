type Props = {
  title: string
  subtitle?: string
}

export default function SpeakerHeader({title,subtitle,}: Props) {
  return (
    <div className="mb-16 text-center">
      <h2 className="text-4xl font-black md:text-6xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-zinc-500">
          {subtitle}
        </p>
      )}
    </div>
  )
}