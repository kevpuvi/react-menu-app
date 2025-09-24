import React from "react";
import "./kontakt.css";

function Kontakt() {
  return (
    <div className="kontakt">

      <section className="apningstider" aria-label="Åpningstider">
        <h2>Åpningstider</h2>
        <p>Mandag - Fredag: 10:00 - 22:00</p>
        <p>Lørdag: 12:00 - 23:00</p>
        <p>Søndag: Stengt</p>
      </section>

      <section className="adresse" aria-label="Adresse">
        <h2>Adresse</h2>
        <p>
          <a
            href="https://maps.google.com/?q=Tvetenveien+150,+0671+Oslo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Tvetenveien 150, 0671 Oslo
          </a>
        </p>
      </section>

      <section className="kart" aria-label="Kart over Tveita Senter">
        <h2>Her finner du oss</h2>
        <iframe
          title="Google Maps Tveita Senter"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1982.6351594815154!2d10.855429716055515!3d59.91932108187682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46416e63e4db7d2f%3A0x8f05c14f4f82b5f!2sTveita%20senter!5e0!3m2!1sno!2sno!4v1694874234567!5m2!1sno!2sno"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
}

export default Kontakt;
