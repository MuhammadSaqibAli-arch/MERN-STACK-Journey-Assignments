import React from "react";
import "./App.css";
import ProfileCard from "./Components/Profile";
function App() {

  const name = "Muhammad Saqib Ali";
  const profession = "Full Stack Developer";
  const experience = 2;

  const developers = [
    {
      id: 1,
      name: "Muhammad Saqib Ali",
      role: "MERN Stack Developer",
      experience: 2,
      location: "Peshawar, Pakistan",
      image: "https://i.pravatar.cc/300?img=12",
      bio: "Passionate Full Stack Developer building modern, scalable and user-friendly web applications.",
      skills: ["React", "Node.js", "MongoDB", "Express.js"],
      projects: 15,
      color: "#8B5CF6",
      available: true,
    },
    {
      id: 2,
      name: "Ahmed Khan",
      role: "Frontend Developer",
      experience: 3,
      location: "Islamabad, Pakistan",
      image: "https://i.pravatar.cc/300?img=11",
      bio: "Creative frontend developer focused on beautiful interfaces and amazing user experiences.",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      projects: 22,
      color: "#06B6D4",
      available: false,
    },
    {
      id: 3,
      name: "Ali Hassan",
      role: "Backend Developer",
      experience: 4,
      location: "Lahore, Pakistan",
      image: "https://i.pravatar.cc/300?img=13",
      bio: "Backend engineer passionate about APIs, databases and building powerful server-side systems.",
      skills: ["Node.js", "Python", "PostgreSQL", "Docker"],
      projects: 30,
      color: "#F59E0B",
      available: true,
    },
  ];



  return (
    <>

      {/* Main Header */}

      <header className="navbar">

        <div className="logo">
          <span className="logo-icon">{"</>"}</span>
          Dev<span>Connect</span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#developers">Developers</a>
          <a href="#about">About</a>
        </nav>

        <button className="join-button">
          Join Community ↗
        </button>

      </header>


      {/* Hero Section */}

      <main>

        <section className="hero-section" id="home">

          <div className="hero-content">

            <span className="hero-label">
              ✦ THE DEVELOPER COMMUNITY
            </span>

            <h1>
              Meet The Minds
              <br />
              Behind The <span>Code.</span>
            </h1>

            <p>
              Discover talented developers, explore their expertise
              and connect with creative minds building the future
              of technology.
            </p>

            <a href="#developers" className="explore-button">
              Explore Developers ↓
            </a>

          </div>

          <div className="hero-decoration">
            <div className="code-box">
              <span>const</span> developer = {"{"}
              <br />
              &nbsp;&nbsp;name: <span>"{name}"</span>,
              <br />
              &nbsp;&nbsp;role: <span>"{profession}"</span>,
              <br />
              &nbsp;&nbsp;experience: <span>{experience}</span>
              <br />
              {"}"};
              <div className="code-status">
                ● System Online
              </div>
            </div>
          </div>

        </section>


        {/* Developer Section */}

        <section className="developers-section" id="developers">

          <div className="section-heading">

            <div>
              <span className="section-label">
                OUR TALENT NETWORK
              </span>

              <h2>
                Featured <span>Developers</span>
              </h2>

              <p>
                Meet the people turning ideas into digital experiences.
              </p>
            </div>

            <div className="developer-count">
              <span>03</span>
              Developers
            </div>

          </div>



          <div className="profiles-container">

            {developers.map((developer) => (
              <ProfileCard
                key={developer.id}
                developer={developer}
              />
            ))}

          </div>

        </section>


        {/* Footer */}

        <footer id="about">

          <div className="logo">
            <span className="logo-icon">{"</>"}</span>
            Dev<span>Connect</span>
          </div>

          <p>
            Designed & Developed with ❤️ by Muhammad Saqib Ali
          </p>

          <span className="footer-year">
            © 2026 DevConnect. All rights reserved.
          </span>

        </footer>

      </main>

    </>
  );
}

export default App;