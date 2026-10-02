import "./styles/Career.css";
import { config } from "../config";

const getDisplayYear = (period: string) => {
  if (period.includes("Present")) return "NOW";
  if (period.includes(" to ")) return period;
  if (period.includes(" - ")) {
    return period.split(" - ")[0]; // Show start year for ranges
  }
  return period; // Single year like "2021"
};

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {config.experiences.map((exp, index) => (
            <div key={index} className="career-info-box">
              <div className="career-left">
                <h4>{exp.position}</h4>
                <h5>{exp.company}</h5>
              </div>
              <div className="career-right">
                <h3>{"displayPeriod" in exp ? exp.displayPeriod : getDisplayYear(exp.period)}</h3>
                <p>{exp.description}</p>
                {"role" in exp && <p>{exp.role}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
