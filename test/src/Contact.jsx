import React from "react";
import "./Contact.css";
const Contact=()=>{
    return(
   <>
  <section id="contact">
    <div className="container">
      <div className="address-box">
         <h1>GET IN TOUCH</h1>
         <h2>Address</h2>
           <p>Periyar nagar, gobi</p>

        <h2>Email</h2>
           <p>sdivya2740@gmail.com</p>

        <h2>Telephone</h2>
           <p>+00 123 456 789</p>
        </div>

    <div className="message-box">
      <h1>SEND US A MESSAGE</h1>
      <form>
        <div className="form-row">
          <input type="text" placeholder="Name"/>
          <input type="email" placeholder="Email"/>
        </div>
        <textarea placeholder="Message"></textarea>
        <button type="submit">SEND MESSAGE</button>
      </form>
    </div>
  </div>
</section>
</>
);
}
export default Contact;
