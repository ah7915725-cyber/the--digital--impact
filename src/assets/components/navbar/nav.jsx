import React from "react";
import { Link } from 'react-router-dom'
import './Nav.css'

const Navbar = () => {
    return (
        <>
        <header>
              <div class="logo"><span>M</span> Matias</div>
      <nav>
        <ul>
          <li><Link to="/" class="active">Home</Link></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Works</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Testimonial</a></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>
      <button class="cta">
        Lets Talk
        <span class="material_symbol"> ➜ </span>
      </button>
      </header>

        </>
    )
}
export default Navbar;