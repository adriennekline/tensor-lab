import { HashRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Research from './pages/Research.jsx'
import Team from './pages/Team.jsx'
import Publications from './pages/Publications.jsx'
import Software from './pages/Software.jsx'
import News from './pages/News.jsx'
import Join from './pages/Join.jsx'
import Contact from './pages/Contact.jsx'
import './App.css'

function App() {
  return (
    <HashRouter>
      <a className="skip-link" href="#main" onClick={(event) => { event.preventDefault(); document.getElementById('main').focus() }}>Skip to content</a>
      <Navbar />
      <main id="main" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<Research />} />
          <Route path="/team" element={<Team />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/software" element={<Software />} />
          <Route path="/news" element={<News />} />
          <Route path="/join" element={<Join />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div className="page container"><h1>Page not found.</h1><p>Use the navigation to explore the lab.</p></div>} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  )
}

export default App
