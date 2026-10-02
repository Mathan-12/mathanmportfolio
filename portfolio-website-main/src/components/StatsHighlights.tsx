import { Link } from "react-router-dom";
import "./styles/StatsHighlights.css";

const highlights = [
  { value: "15+", label: "Certified Courses", anchor: "certified-courses" },
  { value: "4+", label: "Projects Completed", anchor: "project-posts" },
  { value: "4+", label: "Internships", anchor: "internships" },
  { value: "1+", label: "Competitions", anchor: "competitions" },
];

const StatsHighlights = () => (
  <section className="stats-highlights" aria-label="Portfolio highlights">
    <div className="stats-highlights-grid">
      {highlights.map((highlight) => (
        <Link
          key={highlight.anchor}
          to={`/skills#${highlight.anchor}`}
          className="stats-highlight"
          data-cursor="disable"
        >
          <strong>{highlight.value}</strong>
          <span>{highlight.label}</span>
        </Link>
      ))}
    </div>
  </section>
);

export default StatsHighlights;
