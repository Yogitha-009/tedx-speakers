type SpeakerSectionProps = {
  children: React.ReactNode
  className?: string
  id?: string
}

export default function SpeakerSection({children,className = '',id,}: SpeakerSectionProps) {
  return (
    <section
      id={id}
      className={`
        relative
        overflow-hidden
        px-6
        py-20
        md:px-10
        lg:px-16
        ${className}
      `}
    >
      <div className="mx-auto max-w-7xl">
        {children}
      </div>
    </section>
  )
}