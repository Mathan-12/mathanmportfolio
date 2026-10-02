import { useEffect } from "react";
import { Link } from "react-router-dom";
import CosmicBackground from "../components/CosmicBackground";
import Navbar from "../components/Navbar";
import { config } from "../config";
import "./SkillsPage.css";

const certifiedCourses = [
  { provider: "Infosys Springboard", items: [["Basics of Python", "August 29, 2023"], ["What is Machine Learning?", "March 1, 2024"]] },
  { provider: "Let's Upgrade", items: [["C++ Bootcamp", "June 18, 2024 to June 22, 2024"], ["Machine Learning Using Python Bootcamp", "July 22, 2024 to July 26, 2024"], ["Data Analytics Using Power BI Bootcamp", "July 29, 2024 to August 2, 2024"], ["Building YouTube Clone API Bootcamp", "August 10, 2024 to August 11, 2024"], ["Cyber Security and Ethical Hacking Bootcamp", "August 13, 2024 to August 17, 2024"]] },
  { provider: "Simplilearn", items: [["Statistics for Data Science", "June 14, 2024"], ["Basics of UI/UX", "May 29, 2025"], ["Introduction to MERN Stack", "June 16, 2025"]] },
  { provider: "Great Learning", items: [["Basics of Computer Networking", "November 2024"]] },
  { provider: "LinkedIn Learning", items: [["HTML Essential Training (2020)", "Jan 04, 2024"], ["C Programming Basics: Flow Control, Variables, and Pointers", "Jan 07, 2024"], ["Python Essential", "Jun 16, 2025"], ["Introduction to SQLite", "Jul 06, 2025"], ["Node.js Essential Training", "Jul 22, 2025"], ["React Essential Training", "Mar 11, 2026"], ["Learning npm: A Package Manager", "Mar 12, 2026"], ["React: Authentication", "Mar 12, 2026"], ["CSS Essential Training (2023)", "Feb 20, 2026"], ["Java Object-Oriented Programming", "Feb 20, 2026"], ["Learning PHP", "Feb 20, 2026"], ["PHP with MySQL Essential Training", "Feb 20, 2026"]] },
  { provider: "HackerRank", items: [["CSS (Basic)", "March 24, 2024"], ["SQL (Basic)", "June 10, 2024"], ["Python (Basic)", "October 22, 2024"], ["Problem Solving (Basic)", "October 22, 2024"]] },
];

const trainingPrograms = [
  ["Junior Software Developer – NSDC / NASSCOM", "Completed the Junior Software Developer course offered by the National Association of Software and Service Companies (NASSCOM) through the Skill India Digital Hub, under the IT & ITeS sector.", "Completed: August 1, 2026"],
  ["Career Guidance Webinar", "Participated in a Career Guidance Webinar conducted in collaboration with E-Cell IIT Hyderabad and Skill Dunia Edutech, where industry experts discussed important strategies for improving career opportunities.", "Date: October 19, 2025"],
  ["UI/UX Design Webinar", "Participated in the UI/UX Design Webinar conducted by Dot Upskill Academy.", "Date: July 12, 2025"],
  ["Crafting Engaging Interactive Webs on Turning UI-UX Design", "Participated in a UI/UX Design workshop organized by the Professional Society Cell and IEEE Student Branch of NSCET, focusing on creating engaging and interactive web experiences.", ""],
];

const competitions = [
  ["Darpan: The Business Quiz – Sankalp 9.0", "Participated as part of Team mathannscet2022 in Darpan: The Business Quiz at Sankalp 9.0, organized by the National Academy of Agricultural Research Management (NAARM), Hyderabad."],
  ["QuizOff 2026 – India's Biggest AI Quiz", "Competed in QuizOff 2026: India's Biggest AI Quiz, organized by CampusCrew and hosted on Unstop, alongside students from thousands of institutions worldwide."],
  ["Tata Crucible Campus Quiz 2025", "Participated in the Tata Crucible Campus Quiz 2025, gaining experience in a competitive business and knowledge-based quiz environment."],
  ["NSCET Hackathon", "Took part in the NSCET Hackathon and contributed to developing an Audio and Video Translator, focusing on real-time language conversion."],
  ["Kalam Young Achiever Award 2025 (Participant)", "Participated in the Kalam Young Achiever Award 2025 – Waste Wise Category, showcasing innovative ideas focused on sustainable waste management."],
  ["Free Online Coding Challenge – Coding Round", "Participated as Team mathannscet2022 in the Coding Round of the Free Online Coding Challenge, organized by Engiversee on Unstop."],
];

const mySkills = [
  ["Web Development", "Building responsive and modern web experiences using clean front-end architecture, smooth user flows, and reliable application structure."],
  ["UI/UX Design", "I use Figma to create clear, intuitive, and user-focused interface designs."],
  ["Full Stack Development", "I build complete web applications from user-facing interfaces to backend logic, ensuring smooth functionality and scalable architecture."],
  ["MERN Stack", "React for frontend, Node.js + Express.js for backend API development, and MongoDB for scalable NoSQL database management."],
  ["Database Management", "Oracle Database helps store and retrieve data efficiently using SQL queries."],
  ["Java", "Strong understanding of object-oriented programming concepts and Java fundamentals."],
  ["Python", "Good knowledge of problem-solving techniques and Python programming fundamentals."],
];

const SkillsPage = () => {
  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflowY;
    document.body.style.overflow = "auto";
    document.documentElement.style.overflowY = "auto";

    if (window.location.hash) {
      requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView());
    }

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflowY = previousDocumentOverflow;
    };
  }, []);

  return (
    <div className="skills-page">
      <CosmicBackground />
      <Navbar />
      <div className="skills-page-inner">
        <Link to="/" className="skills-return" data-cursor="disable">← RETURN TO HOME</Link>
        <header className="skills-page-header">
          <h1>Skills</h1>
        </header>

        <section className="skills-page-section" id="certified-courses">
          <h2>Certified Courses</h2>
          <div className="skills-provider-grid">
            {certifiedCourses.map((course) => (
              <article className="skills-card" key={course.provider}>
                <h3>{course.provider}</h3>
                {course.items.map(([title, date]) => <div className="skills-item" key={title}><strong>{title}</strong><time>{date}</time></div>)}
              </article>
            ))}
          </div>
        </section>

        <section className="skills-page-section" id="internships">
          <h2>Training Programs</h2>
          <div className="skills-list-grid">
            {trainingPrograms.map(([title, description, date]) => <article className="skills-card" key={title}><h3>{title}</h3><p>{description}</p>{date && <time>{date}</time>}</article>)}
          </div>
        </section>

        <section className="skills-page-section" id="competitions">
          <h2>Competitions and Participations</h2>
          <div className="skills-list-grid">
            {competitions.map(([title, description]) => <article className="skills-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </section>

        <section className="skills-page-section" id="project-posts">
          <h2>Projects Completed</h2>
          <div className="skills-list-grid">
            {config.projects.map((project) => <article className="skills-card" key={project.id}><h3>{project.title}</h3><p>{project.description}</p><time>{project.technologies}</time></article>)}
          </div>
        </section>

        <section className="skills-page-section">
          <h2>My Skills</h2>
          <div className="skills-list-grid">
            {mySkills.map(([title, description]) => <article className="skills-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </section>
      </div>
    </div>
  );
};

export default SkillsPage;
