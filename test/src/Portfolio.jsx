import React from "react";
import "./Portfolio.css";
const Portfolio=()=>{
return(
<>

<div className="wave1">
  <svg className="wave1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 1400 100" preserveAspectRatio="none">
     <path d="M0,100c0,0,419-178,693-49.5S1400,0,1400,0v100H0z"></path>
  </svg> 
</div>  

<div className="portfolio">
    <h1>PORTFOLIO</h1>
    <div className="portfolio-header">
      <div className="portfolio-filter">
        <ul>
          <li className="sel-item">All</li>
          <li>Web Design</li>
          <li>Applications</li>
          <li>Development</li>
        </ul>
      </div>
      </div>
      

    <div className="portfolio-items">
      <div className="single-item"><a className="popup" href="item-1.jpg"><img src="/public/item-1.jpg" alt=""/></a></div>
      <div className="single-item"><a className="popup" href="item-2.jpg"><img src="/public/item-2.jpg" alt=""/></a></div>
      <div className="single-item"><a className="popup" href="item-3.jpg"><img src="/public/item-3.jpg" alt=""/></a></div>
      <div className="single-item"><a className="popup" href="item-4.jpg"><img src="/public/item-4.jpg" alt=""/></a></div>
      <div className="single-item"><a className="popup" href="item-5.jpg"><img src="/public/item-5.jpg" alt=""/></a></div>
      <div className="single-item"><a className="popup" href="item-6.jpg"><img src="/public/item-6.jpg" alt=""/></a></div>
    </div>
  </div>
  </>
  );
}
  export default Portfolio;