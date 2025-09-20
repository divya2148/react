import React from "react";
import Header from './Header';
import About from './About';
import Portfolio from './Portfolio';
import Services from './Services';
import Blog from './Blog';
import Contact from './Contact';
import Footer from "./Footer";


function App(){
  return(
    <div>
      <Header/>
      <About/>
      <Portfolio/>
      <Services/>
      <Blog/>
      <Contact/>
      <Footer/>
    </div>
  )
}
export default App;
