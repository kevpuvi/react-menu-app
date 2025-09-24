import React from 'react'
import './footer.css'

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Laget av Kevin Puvipal</p>
      <p>Dette prosjektet er laget som en del av min portefølje for å vise ferdigheter i React.</p>
      <div className="footer-links">
        <a href="https://github.com/kevpuvi" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/kevin-puvipal-35b38b252/" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </footer>
  )
}

export default Footer
