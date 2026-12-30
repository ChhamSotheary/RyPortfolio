export default function SectionHeading({ eyebrow, title, description, gradientWord }) {
  return (
    <div className="section-header reveal">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>
        {title} {gradientWord && <span className="gradient-text">{gradientWord}</span>}
      </h2>
      {description && <p className="section-desc">{description}</p>}
    </div>
  )
}
