import ExternalLink from '../components/ExternalLink.jsx'

const tools = [
  { name: 'CiteGeist', description: 'An AI-powered workspace for research discovery and citation management.', url: 'https://citegeist.io/', image: 'images/Citegeist.png', imageAlt: 'CiteGeist landing page' },
  { name: 'RichClub Explorer', description: 'An open-source tool for studying rich-club organization in networks.', url: 'https://github.com/adriennekline/richclub-explorer', image: 'images/richclub.png', imageAlt: 'RichClub Explorer analysis interface' },
  { name: 'TokeNER', description: 'A text annotation tool for language-model workflows.', url: 'https://github.com/adriennekline/tokener', image: 'images/tokener.png', imageAlt: 'TokeNER text annotation interface with a synthetic clinical note' },
  { name: 'NoteGuard', description: 'A clinical text de-identification platform for research and analytics.', url: 'https://noteguard.xtasis.com/', image: 'images/noteguard.png', imageAlt: 'NoteGuard landing page' },
  { name: 'PixelGuard', description: 'A medical image de-identification tool for research.', url: 'https://pixelguard.xtasis.com/', image: 'images/pixelguard.png', imageAlt: 'PixelGuard landing page' },
  { name: 'PsmPy', description: 'A Python package for propensity score matching.', url: 'https://pypi.org/project/psmpy/', image: 'images/psmpy.png', imageAlt: 'PsmPy propensity score matching visualization' },
  { name: 'GeneralizIT', description: 'A Python library for generalizability theory analyses.', url: 'https://pypi.org/project/generalizit/', image: 'images/Generalizability%20Theory%20Infographic.png', imageAlt: 'GeneralizIT generalizability theory infographic' },
]

export default function Software() {
  return <div className="page container"><div className="section-label">OUR WORK / SOFTWARE</div><h1>Tools for <em>discovery.</em></h1><p className="page-lead">Software and resources from the TENSOR Lab community.</p><div className="content-divider" /><div className="page-section-heading"><div><div className="section-label">BUILDING FOR RESEARCH</div><h2>Explore our tools</h2></div><p>Resources for research, analysis, and discovery.</p></div><div className="content-grid software-grid">{tools.map((tool, index) => <article className="list-card" key={tool.name}>{tool.image && <img className="software-image" src={`${import.meta.env.BASE_URL}${tool.image}`} alt={tool.imageAlt} />}<div className="card-meta">SOFTWARE / {String(index + 1).padStart(2, '0')}</div><h2>{tool.name}</h2><p>{tool.description}</p><ExternalLink className="text-link" href={tool.url}>Explore tool <span aria-hidden="true">↗</span></ExternalLink></article>)}</div></div>
}

