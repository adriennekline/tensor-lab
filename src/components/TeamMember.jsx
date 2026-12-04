export default function TeamMember({ member }) {
  return (
    <article className="team-card">
      {member.image ? <img src={`${import.meta.env.BASE_URL}${member.image.replace(/^\/+/, '')}`} alt="" /> : <div className="team-placeholder" aria-hidden="true">{member.name.charAt(0)}</div>}
      <h3>{member.name}</h3>
      <p>{member.role}</p>
      {member.url && <ExternalLink className="text-link" href={member.url}>View profile <span aria-hidden="true">↗</span></ExternalLink>}
    </article>
  )
}
import ExternalLink from './ExternalLink.jsx'

