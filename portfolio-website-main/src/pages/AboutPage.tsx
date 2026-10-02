import { Link } from "react-router-dom";
import CosmicBackground from "../components/CosmicBackground";
import "../components/styles/About.css";

const AboutPage = () => {
  const summary =
    "Computer Science and Engineering Graduate with hands-on experience in Software Development, MERN Stack Development, and Full Stack Development through internship and project work. Skilled in building responsive web applications, RESTful APIs, database-driven solutions, and user-focused interfaces using JavaScript, React.js, Node.js, Express.js, MongoDB, PostgreSQL, HTML, and CSS. Experienced in GitHub-based development and project collaboration, with strong problem-solving, debugging, and learning abilities. Focused on writing clean, maintainable code and delivering reliable software solutions.";

  return (
    <div className="about-page-shell">
      <CosmicBackground />
      <div className="about-page-inner">
        <header className="about-page-header">
          <h1>About Me</h1>
        </header>

        <div className="about-page-layout">
          <main className="about-page-content">
            <Link to="/" className="about-back-button">← BACK TO HOME</Link>

            <section className="about-page-section">
              <h2>Professional Summary</h2>
              <p>{summary}</p>
            </section>

            <section className="about-page-section">
              <h2>Education</h2>

              <div className="about-education-item">
                <h3>Bachelor of Engineering (B.E.) in Computer Science and Engineering</h3>
                <p>Nadar Saraswathi College of Engineering and Technology, Theni</p>
                <p><strong>CGPA:</strong> 8.2</p>
              </div>

              <div className="about-education-item">
                <h3>Higher Secondary (12th Standard)</h3>
                <p>75%</p>
              </div>

              <div className="about-education-item">
                <h3>Secondary School (10th Standard)</h3>
                <p>70%</p>
              </div>
            </section>
          </main>
          <img className="about-page-image" src="/about-mathan.jpeg" alt="M. Mathan" />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
