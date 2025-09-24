import React from 'react'
import './omoss.css'

function Omoss() {
  return (
    <div className="omoss-container">
      <div className="omoss-card">
        <h2>Om prosjektet</h2>
        <p>
          Denne siden er utviklet som en del av et prosjekt hvor jeg ønsket å lage 
          en enkel restaurantmeny med flere undersider. Hensikten var å kombinere 
          design, struktur og funksjonalitet i React, samtidig som jeg kunne lære 
          mer om hvordan man bygger en flersidet applikasjon med <strong>React Router</strong>.
        </p>
      </div>

      <div className="omoss-card">
        <h2>Formålet</h2>
        <p>
          Prosjektet er ment som en del av min portefølje og skal vise mine ferdigheter 
          innen frontend-utvikling. Jeg har hatt fokus på brukervennlighet, enkel navigasjon 
          og en ryddig struktur i koden. Dette gir potensielle arbeidsgivere et innblikk 
          i hvordan jeg jobber og hva jeg kan bidra med.
        </p>
      </div>

      <div className="omoss-card">
        <h2>Videre utvikling</h2>
        <p>
          På sikt ønsker jeg å utvide prosjektet med mer interaktiv funksjonalitet 
          og eventuelt koble det til en backend-løsning, slik at menyen kan administreres 
          dynamisk. Jeg ser på dette prosjektet som et godt grunnlag for å vise fram 
          både min kreativitet og min tekniske kompetanse.
        </p>
      </div>
    </div>
  )
}

export default Omoss
