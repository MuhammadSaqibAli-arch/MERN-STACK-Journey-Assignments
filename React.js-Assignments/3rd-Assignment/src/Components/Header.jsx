function Navbar() {
  return (
    <header className="navbar">

      <a href="#home" className="logo">
        <span className="logo-icon">D</span>
        Dev<span>Academy</span>
      </a>

      <nav>
        <a href="#home">Home</a>
        <a href="#courses">Courses</a>
        <a href="#about">About</a>
      </nav>

      <button className="nav-button">
        Get Started ↗
      </button>

    </header>
  );
}

export default Navbar;