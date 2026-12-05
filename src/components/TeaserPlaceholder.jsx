export default function TeaserPlaceholder({ text, ratio }) {
  return (
    <div className="teaser-placeholder" role="img" aria-label={text} style={ratio ? { aspectRatio: ratio } : undefined}>
      <p className="teaser-placeholder__label" aria-hidden="true">
        {text}
      </p>
    </div>
  )
}
