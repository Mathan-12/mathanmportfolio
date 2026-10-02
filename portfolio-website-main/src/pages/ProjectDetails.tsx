import { Link, useParams } from "react-router-dom";
import CosmicBackground from "../components/CosmicBackground";
import { config } from "../config";
import "./ProjectDetails.css";

const ProjectDetails = () => {
  const { projectId } = useParams();
  const project = config.projects.find((item) => String(item.id) === projectId);

  if (!project) {
    return (
      <div className="project-details-page">
        <CosmicBackground />
        <div className="project-details-inner">
          <Link to="/myworks" className="project-details-back" data-cursor="disable">
            ← Back to Work
          </Link>
          <h1>Project not found</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="project-details-page">
      <CosmicBackground />
      <div className="project-details-inner">
        <Link to="/myworks" className="project-details-back" data-cursor="disable">
          ← Back to Work
        </Link>
        <main className="project-details-content">
          <p className="project-details-number">PROJECT {String(project.id).padStart(2, "0")}</p>
          <h1>{project.title}</h1>
          <section>
            <h2>Technology Stack</h2>
            <p>{project.technologies}</p>
          </section>
          <section>
            <h2>Project Details</h2>
            <p>{project.description}</p>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ProjectDetails;
