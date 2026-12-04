export default function SectionHeading({ as: Tag = "h2", children, className = "", id }) {
  return (
    <Tag id={id} className={`home-section-heading ${className}`.trim()}>
      <span className="home-section-heading__line" aria-hidden="true" />
      <span>{children}</span>
      <span className="home-section-heading__line" aria-hidden="true" />
    </Tag>
  )
}
