import { useState } from 'react'
import PublicationCard from '../components/PublicationCard.jsx'
import publications from '../data/publications.json'

export default function Publications() {
  const [query, setQuery] = useState('')
  const search = query.trim().toLocaleLowerCase()
  const results = publications.filter((publication) =>
    [publication.title, publication.authors, publication.venue, publication.year]
      .some((value) => String(value ?? '').toLocaleLowerCase().includes(search)),
  )

  return (
    <div className="page container">
      <div className="publications-hero">
        <div>
          <div className="section-label">OUR WORK / PUBLICATIONS</div>
          <h1>Research worth <em>sharing.</em></h1>
          <p className="page-lead">Explore selected publications and discoveries from TENSOR Lab.</p>
        </div>
        <div className="paper-scene" aria-hidden="true">
          <span className="paper-scene-label">IDEAS IN MOTION / TENSOR LAB</span>
          <span className="falling-paper" /><span className="falling-paper" /><span className="falling-paper" /><span className="falling-paper" /><span className="falling-paper" /><span className="falling-paper" />
        </div>
      </div>
      <div className="content-divider" />
      <div className="page-section-heading"><div><div className="section-label">THE PUBLICATION LIBRARY</div><h2>Selected publications</h2></div><p>Search by title, author, journal, or year.</p></div>
      <div className="publication-toolbar">
        <div className="search-field">
          <label htmlFor="publication-search">Search publications</label>
          <input id="publication-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title, author, journal, or year" />
        </div>
        <p className="result-count" role="status" aria-live="polite">{results.length} {results.length === 1 ? 'publication' : 'publications'}{search ? ' found' : ''}</p>
      </div>
      {publications.length > 0 ? (
        <>
          <p className="table-hint">Scroll horizontally to see all columns.</p>
          <div className="table-scroll" tabIndex="0" role="region" aria-label="Publications table">
            <table className="publication-table">
              <thead><tr><th scope="col">Year</th><th scope="col">Publication</th><th scope="col">Authors</th><th scope="col">Journal / venue</th><th scope="col">Link</th></tr></thead>
              <tbody>
                {results.map((publication) => <PublicationCard key={`${publication.title}-${publication.year}`} publication={publication} />)}
                {results.length === 0 && <tr><td colSpan="5" className="no-results">No publications match your search. Try another term.</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      ) : <p className="empty-state">Publications will be shared here soon.</p>}
    </div>
  )
}
