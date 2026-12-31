import Navbar from "./Components/Header";
import CardList from "./Components/CardList";
import Footer from "./Components/Footer";

import "./index.css";

function App() {

  return (
    <>

      <Navbar />

      <main>

        <section className="hero-section" id="home">

          <div className="hero-content">

            <span className="hero-badge">
              ✨ YOUR JOURNEY STARTS HERE
            </span>

            <h1>
              Upgrade Your Skills.
              <br />
              <span>Upgrade Your Future.</span>
            </h1>

            <p>
              Learn modern technologies, develop practical skills
              and become a professional developer with our
              carefully designed learning programs.
            </p>

            <a href="#courses" className="hero-button">
              Explore Courses ↓
            </a>

          </div>

          <div className="hero-visual">

            <div className="floating-card">
              <span>🚀</span>
              <div>
                <strong>Learn & Grow</strong>
                <p>Build your future today</p>
              </div>
            </div>

            <div className="hero-circle">
              <span>{"</>"}</span>
            </div>

            <div className="floating-card second-card">
              <span>💡</span>
              <div>
                <strong>Real World Skills</strong>
                <p>Learn by building projects</p>
              </div>
            </div>

          </div>

        </section>

        <CardList />

      </main>

      <Footer />

    </>
  );
}

export default App;