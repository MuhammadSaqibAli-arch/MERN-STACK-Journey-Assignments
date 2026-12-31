  function ProfileCard({ developer }) {
    return (
      <div className="profile-card">

        <div
          className="card-top-line"
          style={{ backgroundColor: developer.color }}
        ></div>

        <div className="card-header">
          <span className="developer-badge">
            ✦ Developer
          </span>

          <span className="card-menu">•••</span>
        </div>

        <div className="profile-image-wrapper">

          <img
            src={developer.image}
            alt={developer.name}
            className="profile-image"
          />

          <span
            className={`status-dot ${
              developer.available ? "online" : "offline"
            }`}
          ></span>

        </div>

        <h2 className="profile-name">
          {developer.name}
        </h2>

        <p className="profile-role">
          {developer.role}
        </p>

        <p className="profile-location">
          📍 {developer.location}
        </p>

        <p className="profile-bio">
          {developer.bio}
        </p>

        <div className="profile-stats">

          <div>
            <h3>{developer.experience}+</h3>
            <span>Years Exp.</span>
          </div>

          <div>
            <h3>{developer.projects}+</h3>
            <span>Projects</span>
          </div>

          <div>
            <h3>{developer.skills.length}</h3>
            <span>Skills</span>
          </div>

        </div>

        <div className="skills-section">

          <h4>TECHNICAL SKILLS</h4>

          <div className="skills-list">

            {developer.skills.map((skill, index) => (
              <span className="skill-tag" key={index}>
                {skill}
              </span>
            ))}

          </div>

        </div>

        <button
          className="contact-button"
          style={{
            background: `linear-gradient(135deg, ${developer.color}, #6366F1)`,
          }}
          onClick={() =>
            alert(`Hello! You are contacting ${developer.name}`)
          }
        >
          Contact Developer <span>↗</span>
        </button>

      </div>
    );
  }
 export default ProfileCard; 
