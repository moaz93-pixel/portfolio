/** Shared heading used at the top of every content section for consistent hierarchy. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <p className="font-mono text-sm text-primary">{`<${eyebrow} />`}</p>
      <h2 id={id} className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-pretty leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  )
}
