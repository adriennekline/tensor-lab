import { Link } from 'react-router-dom'
import ExternalLink from '../components/ExternalLink.jsx'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> RESEARCH AT THE INTERSECTION</div>
            <h1>Better intelligence.<br /><em>Better medicine.</em></h1>
            <p>We explore the possibilities of artificial intelligence to help shape a healthier future.</p>
            <div className="hero-actions">
              <Link className="button button-dark" to="/research">Explore our research <span aria-hidden="true">↗</span></Link>
              <Link className="button button-text" to="/team">Meet the team <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-top"><span>THE TENSOR LAB</span><span>● &nbsp; AI + MEDICINE</span></div>
            <img className="hero-image" src={`${import.meta.env.BASE_URL}images/medicine.jpg`} alt="" />
            <div className="visual-bottom"><span>DATA / DISCOVERY / IMPACT</span></div>
          </div>
        </div>
        <div className="container hero-caption"><span>EXPLORING WHAT'S POSSIBLE</span><span>SCROLL TO DISCOVER <span aria-hidden="true">↓</span></span></div>
      </section>

      <section className="leadership-section">
        <div className="container leadership-grid">
          <div className="leadership-aside">
            <div className="leadership-photo">
              <img src={`${import.meta.env.BASE_URL}images/addie_PI.png`} alt="Adrienne Kline, MD, PhD" />
            </div>
            <div className="affiliations">
              <div className="section-label">PROFESSIONAL AFFILIATIONS</div>
              <ul>
                <li><ExternalLink href="https://spie.org/"><img src={`${import.meta.env.BASE_URL}images/SPIE.png`} alt="" /><span>SPIE Medical Imaging</span><small>Program committee member</small></ExternalLink></li>
                <li><ExternalLink href="https://signalprocessingsociety.org/"><img src={`${import.meta.env.BASE_URL}images/IEEE_sigproc.png`} alt="" /><span>IEEE Signal Processing Society</span><small>Member</small></ExternalLink></li>
                <li><ExternalLink href="https://www.embs.org/"><img src={`${import.meta.env.BASE_URL}images/EMBS.png`} alt="" /><span>IEEE Engineering in Medicine and Biology Society</span><small>Member</small></ExternalLink></li>
              </ul>
            </div>
          </div>
          <div className="leadership-copy">
            <div className="section-label">01 / LAB LEADERSHIP</div>
            <h2>Adrienne Kline, <em>MD, PhD</em></h2>
            <p>Dr. Kline is a research assistant professor in the departments of Surgery and Electrical and Computer Engineering, and Head of Artificial Intelligence &amp; Engineering at the <ExternalLink href="https://ai.heart.nm.org/">Center for Artificial Intelligence</ExternalLink> at the Bluhm Cardiovascular Institute.</p>
            <p>She is also the founder of the AI health startup Xtasis Inc. and a member of the IEEE Computer Society.</p>
            <Link className="text-link" to="/team">Meet the team <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="explore-section">
        <div className="container">
          <div className="section-heading">
            <div><div className="section-label">02 / EXPLORE THE LAB</div><h2>Ideas into <em>impact.</em></h2></div>
            <p>Get to know the people, work, and ideas behind TENSOR Lab.</p>
          </div>
          <div className="explore-grid">
            <Link className="explore-card" to="/research"><span className="card-number">01</span><span className="card-icon" aria-hidden="true">✳</span><h3>Research</h3><p>Explore the questions and projects guiding our work.</p><span className="card-arrow" aria-hidden="true">↗</span></Link>
            <Link className="explore-card" to="/publications"><span className="card-number">02</span><span className="card-icon" aria-hidden="true">▤</span><h3>Publications</h3><p>Read the research and discoveries we share.</p><span className="card-arrow" aria-hidden="true">↗</span></Link>
            <Link className="explore-card" to="/team"><span className="card-number">03</span><span className="card-icon" aria-hidden="true">◎</span><h3>Our team</h3><p>Meet the people building what comes next.</p><span className="card-arrow" aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="join-banner">
        <div className="container join-inner"><div><div className="section-label">LET'S BUILD SOMETHING MEANINGFUL</div><h2>Curiosity looks good <em>on you.</em></h2><p>Interested in the future of AI and medicine? Let's connect.</p></div><img className="join-graphic" src={`${import.meta.env.BASE_URL}images/TENSOR%20logo.svg`} alt="" /><Link className="button button-light" to="/join">Join the lab <span aria-hidden="true">↗</span></Link></div>
      </section>
    </>
  )
}
