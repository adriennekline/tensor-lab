export default function ExternalLink({ href, children, ...props }) {
  const url = new URL(href, window.location.href)
  const external = (url.protocol === 'https:' || url.protocol === 'http:') && url.origin !== window.location.origin
  const label = props['aria-label']

  return (
    <a {...props} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} aria-label={external && label ? `${label} (opens in a new tab)` : label}>
      {children}
      {external && !label && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  )
}
