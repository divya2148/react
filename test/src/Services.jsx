import React from "react";
import "./Services.css";
const Services=()=>{
    return(
   <section id="services">
    <h2>WHAT I DO</h2>
    <div className="services-container">
      <div className="service-box">
        <img src="/public/code.png" alt="Web Design" />
        <h3>Web Design</h3>
        <p>Build websites and web apps.</p>
      </div>
      <div className="service-box">
        <img src="/public/cube.png" alt="Development" />
        <h3>Development</h3>
        <p>Create beautiful designs.</p>
      </div>
      <div className="service-box">
        <img src="/public/camera.png" alt="Graphic Design" />
        <h3>Graphic Design</h3>
        <p>Design creative graphics.</p>
      </div>
      <div className="service-box">
        <img src="/public/phone.png" alt="Responsive Design" />
        <h3>Responsive Design</h3>
        <p>Ensure your site looks great on any device.</p>
      </div>
      <div className="service-box">
        <img src="/public/thump.png" alt="SEO Friendly" />
        <h3>SEO Friendly</h3>
        <p>Improve website ranking.</p>
      </div>
      <div className="service-box">
        <img src="/public/support.png" alt="Support" />
        <h3>Support</h3>
        <p>Get help when you need it.</p>
      </div>
    </div>
 </section>
    );
  }
export default Services;