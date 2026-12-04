export default function PublicationCard({ publication }) {
  return (
    <tr>
      <td className="publication-year">{publication.year}</td>
      <th scope="row" className="publication-title">{publication.title}</th>
      <td>{publication.authors}</td>
      <td>{publication.venue || '—'}</td>
      <td>{publication.url && <ExternalLink className="publication-link" href={publication.url} aria-label={`Read ${publication.title}`}>Read <span aria-hidden="true">↗</span></ExternalLink>}</td>
    </tr>
  )
}
import ExternalLink from './ExternalLink.jsx'

