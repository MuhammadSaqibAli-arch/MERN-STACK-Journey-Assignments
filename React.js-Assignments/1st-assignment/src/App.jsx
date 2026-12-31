import React from "react";
import "./App.css";

function App() {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "TypeScript",
  ];

  return (
    <>
      <div className="profile-container">

        <div className="profile-card">

          {/* Profile Image */}
          <div className="image-section">
            <img
              src="/cinematics.png"
              alt="Profile"
              className="profile-image"
            />
          </div>

          {/* Introduction */}
          <div className="profile-content">
            <h1 className="profile-name">Muhammad Saqib Ali</h1>

            <h3 className="profile-title">
              MERN Stack Developer | Software Engineer
            </h3>

            <p className="profile-bio">
              Hello! I am Muhammad Saqib Ali, a passionate Software
              Engineer and MERN Stack Developer. I enjoy building
              modern, responsive, and user-friendly web applications.
              I am continuously learning new technologies and
              improving my development skills.
            </p>

            {/* Skills */}
            <div className="skills-section">
              <h2>My Skills</h2>

              <ul className="skills-list">
                {skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>

            {/* Footer */}
            <footer className="footer">
              <p>
                © 2026 Muhammad Saqib Ali | All Rights Reserved.
              </p>
            </footer>

          </div>
        </div>
      </div>
    </>
  );
}

export default App;