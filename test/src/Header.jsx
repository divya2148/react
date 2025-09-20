  import React from "react";
  import "./Header.css";
  const Header=()=>{
  return(
  <section className="section_1">
    <div className="navbar">
      <div className="logo">
        <img src="/public/logo.png" alt="i am an image" />
      </div>
      <div className="nav-links">
        <ul>
        <a href="home.html">Home</a>
        <a href="about.html">About</a>
        <a href="portfilo.html">Portfolio</a>
        <a href="service.html">Service</a>
        <a href="blog.html">Blog</a>
        <a href="contact.html">Contact</a>
      </ul>
    </div>
    </div>
    <div className="name-center">
      <h1>DIVYA SEENIVASAN</h1>
      <h2>Developer | Freelancer</h2>
    </div>
    <div className="wave">
      <svg viewBox="0 0 500 150" preserveAspectRatio="none">
        <path d="M0.00,49.98 C150.00,150.00 349.90,-50.00 500.00,49.98 L500.00,150.00 L0.00,150.00 Z"></path>
      </svg>
    </div>
  </section>
  )
}
  export default Header;