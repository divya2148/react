import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="content">
      <h1>ABOUT ME</h1>
      <p className="para">
        Hello! I’m <strong>Divya Seenivasan</strong>, a passionate <strong>developer</strong> and <strong>freelancer</strong>.
      </p>

      <div className="about-info-container">
        <div className="about-info">
          <div className="info-item">
            <img src="/profile.jpg" alt="Profile" />
          </div>
          <div className="info-item">
            <p>
              <span>NAME:</span> Divya</p>
          </div>
          <div className="info-item">
            <p>
              <span>BIRTHDAY:</span> 01-07-2001</p>
          </div>
          <div className="info-item">
            <p>
              <span>PHONE NUMBER:</span> 7397132148</p>
          </div>
          <div className="info-item">
            <p>
              <span>EMAIL:</span> sdivya2740@gmail.com</p>
          </div>
        </div>

        <div className="about-skills">
          <h3>SKILLS</h3>

          <div className="progress-box">
            <p> HTML <span className="pull-right">100%</span>
            </p>
            <div className="progress">
              <div className="progress-bar"role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100" style={{ width: "90%" }}
              ></div>
            </div>
          </div>

          <div className="progress-box">
            <p>
              CSS <span className="pull-right">80%</span>
            </p>
            <div className="progress">
              <div
                className="progress-bar"
                role="progressbar"
                aria-valuenow="82"
                aria-valuemin="0"
                aria-valuemax="100"
                style={{ width: "82%" }}
              ></div>
            </div>
          </div>

          <div className="progress-box">
            <p>
              JAVASCRIPT <span className="pull-right">60%</span>
            </p>
            <div className="progress">
              <div
                className="progress-bar"
                role="progressbar"
                aria-valuenow="60"
                aria-valuemin="0"
                aria-valuemax="100"
                style={{ width: "60%" }}
              ></div>
            </div>
          </div>

          <div className="progress-box">
            <p>
              PYTHON <span className="pull-right">50%</span>
            </p>
            <div className="progress">
              <div
                className="progress-bar"
                role="progressbar"
                aria-valuenow="50"
                aria-valuemin="0"
                aria-valuemax="100"
                style={{ width: "50%" }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
