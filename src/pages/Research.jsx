import projects from '../data/projects.json'
import ExternalLink from '../components/ExternalLink.jsx'

export default function Research() {
  return (
    <div className="page container">
      <div className="section-label">OUR WORK / RESEARCH</div>
      <h1>Research <em>programs.</em></h1>
      <p className="page-lead">Exploring the intersection of artificial intelligence and medicine.</p>
      <div className="content-divider" />
      <div className="page-section-heading"><div><div className="section-label">WHAT WE STUDY</div><h2>Areas of research</h2></div><p>Developing methods and applying them to health challenges.</p></div>
      {projects.length ? <div className="research-grid">{projects.map((project, index) => <article className="list-card research-card" key={project.title}>{project.image && <img className="research-image" src={`${import.meta.env.BASE_URL}${project.image}`} alt={project.imageAlt} />}<div style={{ flex: 1 }}><div className="card-meta">RESEARCH AREA / {String(index + 1).padStart(2, '0')}</div><h2>{project.title}</h2><p>{project.description}</p></div>{project.url && <ExternalLink className="text-link" href={project.url}>Learn more <span aria-hidden="true">↗</span></ExternalLink>}</article>)}</div> : <p className="empty-state">Research projects will be shared here soon.</p>}
    </div>
  )
}
