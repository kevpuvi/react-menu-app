import React from 'react'
import './navbar.css'
import { NavLink } from 'react-router-dom'
/* import potetgutta from '../../assets/potetgutta.jpeg' */


function Navbar() {
  return (
    <nav className="NavbarMeny">
{/* <img className="potetguttaimg" src={potetgutta} alt="Potetgutta logo" /> */}

      <div className="NavbarLinks">
        <NavLink to="/" end>
          HJEM
        </NavLink>
        <NavLink to="/omoss">
          OM NETTSIDEN
        </NavLink>
        <NavLink to="/hvor-finner-du-oss">
          KONTAKT
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
