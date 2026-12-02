import { cx } from '../../utils/helpers.js'

/* Velvet theme: plain-string titles of 4+ words get their last two words in the brand
 * gradient (span.vh-em). Text content is unchanged, so SEO and screen readers see the same title. */
function accentTitle(title) {
  if (typeof title !== 'string') return title
  const words = title.trim().split(/\s+/)
  if (words.length < 4) return title
  return (
    <>
      {words.slice(0, -2).join(' ')} <span className="vh-em">{words.slice(-2).join(' ')}</span>
    </>
  )
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  return (
    <div className={cx('section-heading', `section-heading--${align}`, className)}>
      {eyebrow && <span className="section-heading__eyebrow">{eyebrow}</span>}
      {title && <h2 className="section-heading__title">{accentTitle(title)}</h2>}
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  )
}
