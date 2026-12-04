import { Link } from 'react-router-dom'
import ExternalLink from './ExternalLink.jsx'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link className="footer-brand" to="/" aria-label="TENSOR Lab home"><img src={`${import.meta.env.BASE_URL}images/TENSOR%20logo.svg`} alt="" /> TENSOR <span>LAB</span></Link>
          <p>Advancing artificial intelligence in medicine.</p>
          <nav className="footer-social" aria-label="Social and research profiles">
            <ExternalLink href="https://github.com/adriennekline" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-1.91c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.94.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.99 0 0 .95-.3 3.09 1.16a10.76 10.76 0 0 1 5.63 0c2.14-1.46 3.08-1.16 3.08-1.16.62 1.56.23 2.71.12 2.99.72.79 1.16 1.8 1.16 3.03 0 4.33-2.64 5.28-5.15 5.56.4.35.76 1.03.76 2.08v3.11c0 .3.21.65.78.54A11.25 11.25 0 0 0 12 .75Z" /></svg>
            </ExternalLink>
            <ExternalLink href="https://www.linkedin.com/in/adrienne-kline-md-phd-6622a45b/" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9h3.7v11.6H3.4V9Zm5.9 0h3.5v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.8 0 4.5 2.5 4.5 5.7v6.2h-3.7v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.6H9.3V9Z" /></svg>
            </ExternalLink>
            <ExternalLink href="https://scholar.google.com/citations?user=-z88fzEAAAAJ&amp;hl=en&amp;oi=ao" aria-label="Google Scholar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9Zm4 2.1v4.2c0 1.8 2.7 3.2 6 3.2s6-1.4 6-3.2v-4.2M22 9v6" /></svg>
            </ExternalLink>
          </nav>
        </div>
        <div className="footer-links">
          <Link to="/research">Research</Link>
          <Link to="/team">Team</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {year} TENSOR Lab</span><span>Research for a healthier future.</span></div>
    </footer>
  )
}
