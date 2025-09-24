import React, { useState } from 'react'
import './meny.css'
import poteteks from "../../assets/maxresdefault.jpg"
import poteteks1 from "../../assets/wgfflisting.jpg"
import poteteks2 from "../../assets/image.png"
import poteteks3 from "../../assets/chickenbaked.png"
import poteteks4 from "../../assets/vegetarian.png"

function Meny() {
  const [activeTab, setActiveTab] = useState("meny") // default tab

  return (
    <div className="meny">
      {/* Tab-knapper */}
      <div className="meny-tabs" role="tablist">
        <button
          role="tab"
          aria-selected={activeTab === "meny"}
          className={activeTab === "meny" ? "active" : ""}
          onClick={() => setActiveTab("meny")}
        >
          Meny
        </button>
        <button
          role="tab"
          aria-selected={activeTab === "tilbehor"}
          className={activeTab === "tilbehor" ? "active" : ""}
          onClick={() => setActiveTab("tilbehor")}
        >
          Tilbehør
        </button>
        <button
          role="tab"
          aria-selected={activeTab === "drikke"}
          className={activeTab === "drikke" ? "active" : ""}
          onClick={() => setActiveTab("drikke")}
        >
          Drikke
        </button>
      </div>
      
      {/* Innhold */}
      <div className="meny-content">
        {activeTab === "meny" && (
          <div role="tabpanel">
            <p className="meny-intro">
              <strong>Alle våre bakte poteter serveres med kryddersmør, ost & mais.</strong>
            </p>

            {/* Meat Lover */}
            <div className="meny-item">
              <h3>Meat Lover <span className='pris'>179,-</span></h3>
              <p>Dønerkjøtt, kylling & bacon (halal).</p>
              <img src={poteteks} alt="Meat Lover" className="meny-bilde" />
            </div>

            {/* Bacon Halal */}
            <div className="meny-item">
              <h3>Bacon (Halal) <span className='pris'>159,-</span></h3>
              <p>Crispy halal bacon med kryddersmør, ost & mais</p>
              <img src={poteteks1} alt="Bacon Halal" className="meny-bilde" />
            </div>

            {/* Døner */}
            <div className="meny-item">
              <h3>Døner <span className='pris'>159,-</span></h3>
              <p>Dønerkjøtt med kryddersmør, ost & mais</p>
              <img src= {poteteks2} alt="Døner" className="meny-bilde" />
            </div>

            {/* Kylling */}
            <div className="meny-item">
              <h3>Kylling <span className='pris'>159,-</span></h3>
              <p>Kylling, paprika og en mild krydderblanding.</p>
              <img src={poteteks3} alt="Kylling" className="meny-bilde" />
            </div>

            {/* Vegetar */}
            <div className="meny-item">
              <h3>Vegetar <span className='pris'>149,-</span></h3>
              <p>Ferske grønnsaker …</p>
              <img src={poteteks4} alt="Vegetar" className="meny-bilde" />
            </div>
          </div>
        )}

        {activeTab === "tilbehor" && (
          <div role="tabpanel">
            <div className="meny-item"><p>Sprøstekt løk</p></div>
            <div className="meny-item"><p>Jalapenos</p></div>
            <div className="meny-item"><p>Koriander</p></div>
            <div className="meny-item"><p>Rødløk</p></div>
          </div>
        )}

        {activeTab === "drikke" && (
          <div role="tabpanel">
            <div className="meny-item"><h3>Brus / Vann  <span className='pris'>29,-</span></h3></div>
            <div className="meny-item"><h3>Energi drikke <span className='pris'>37,-</span></h3></div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Meny
