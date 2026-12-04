import { Link } from 'react-router-dom'

export default function Join() {
  return (
    <div className="page container">
      <div className="section-label">WORK WITH US / JOIN</div>
      <h1>Bring your <em>curiosity.</em></h1>
      <p className="page-lead">Interested in exploring the future of AI and medicine with us?</p>
      <div className="content-divider" />
      <div className="detail-panel join-panel">
        <div className="section-label">WORK WITH TENSOR LAB</div>
        <h2>Let's explore what's possible.</h2>
        <p>Opportunities to join the lab will be shared here. In the meantime, visit our contact page to learn how to get in touch.</p>
        <Link className="button button-dark page-button" to="/contact">Contact the lab <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  )
}
