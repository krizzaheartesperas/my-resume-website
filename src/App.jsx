import "./App.css";
import profilePic from "./assets/profile.png";

function App() {
  return (
    <div className="app">

      {/* ================= HERO INFO ================= */}
      <header className="hero-info">
        <div className="hero-left">
          <img src={profilePic} alt="Krizza Heart Esperas" className="profile-pic" />
        </div>

        <div className="hero-right">
          <h1>Krizza Heart Esperas</h1>
          <p className="location">Camarines Norte, Philippines</p>
          <p className="role">IT Student | Developer | Innovator</p>

          <div className="hero-buttons">
            <a href="/resume.pdf" download className="btn primary">
              Download Resume
            </a>
            <a href="#contact" className="btn">Contact Me</a>
          </div>
        </div>
      </header>

      {/* ================= TWO-COLUMN SECTION ================= */}
      <section className="two-columns">
        {/* Left: About Me */}
        <div className="about-card card">
          <h2>About Me</h2>
          <p>
            I am an Information Technology student passionate about web development,
            IoT innovations, and real-world tech solutions. I enjoy creating projects
            that solve problems and make life easier.
          </p>
        </div>

        {/* Right: Education */}
        <div className="education-card card">
          <h2>Education</h2>
          <div className="timeline">
            <div className="timeline-item">
              <h3>Camarines Norte State College</h3>
              <p>Bachelor of Science in Information Technology (2024-2028)</p>
            </div>
            <div className="timeline-item">
              <h3>D.Q. Liwag National High School</h3>
              <p>High School Diploma (2020-2024)</p>
            </div>
            <div className="timeline-item">
              <h3>San Isidro Elementary</h3>
              <p>Elementary Education (2014-2020)</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section className="section experience">
        <h2>Experience</h2>
        <div className="experience-cards">
          <div className="card experience-card">
            <h3>Smart Campus Project Lead</h3>
            <p className="experience-org">Camarines Norte State College</p>
            <p className="experience-year">2026</p>
          </div>
          <div className="card experience-card">
            <h3>IoT Fare Collection Developer</h3>
            <p className="experience-org">TricyPay Project</p>
            <p className="experience-year">2025</p>
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section className="section skills">
        <h2>Skills & Tech Stack</h2>
        <div className="skills-list">
          <span className="skill html">HTML</span>
          <span className="skill css">CSS</span>
          <span className="skill js">JavaScript</span>
          <span className="skill react">React</span>
          <span className="skill python">Python</span>
          <span className="skill iot">Arduino & IoT</span>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="section projects">
        <h2>Projects</h2>
        <div className="project-cards">
          <div className="card">
            <h3>Smart Campus Initiative</h3>
            <p>Campus digital transformation project.</p>
          </div>
          <div className="card">
            <h3>Fare Collection System</h3>
            <p>IoT-based fare collection prototype.</p>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="section contact">
        <h2>Let’s Connect</h2>
        <p>Email: <a href="mailto:yourname@gmail.com">yourname@gmail.com</a></p>
        <div className="social-links">
          <a href="https://github.com/krizzaheartesperas" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/krizzaheartesperas" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Krizza Heart Esperas. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
