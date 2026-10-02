import { FormEvent, useEffect, useState } from "react";
import "./styles/ProjectInquiry.css";

interface InquiryDraft {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}

const draftKey = "mathan-project-inquiry-draft";

const emptyDraft: InquiryDraft = {
  name: "",
  email: "",
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
};

const ProjectInquiry = () => {
  const [draft, setDraft] = useState<InquiryDraft>(emptyDraft);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const savedDraft = window.localStorage.getItem(draftKey);

    if (savedDraft) {
      try {
        setDraft({
          ...emptyDraft,
          ...JSON.parse(savedDraft),
        });
      } catch {
        window.localStorage.removeItem(draftKey);
      }
    }
  }, []);

  const updateDraft = (
    field: keyof InquiryDraft,
    value: string
  ) => {
    const nextDraft = {
      ...draft,
      [field]: value,
    };

    setDraft(nextDraft);

    window.localStorage.setItem(
      draftKey,
      JSON.stringify(nextDraft)
    );

    setSubmitted(false);
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    window.localStorage.setItem(
      draftKey,
      JSON.stringify(draft)
    );

    setSubmitted(true);
  };

  return (
    <section
      className="project-inquiry section-container"
      id="project-inquiry"
    >
      <div className="project-inquiry-inner">

        <div className="project-inquiry-heading">
          <p className="project-inquiry-kicker">
            LET'S BUILD SOMETHING USEFUL
          </p>

          <h2>Project Inquiry</h2>

          <p>
            Share scope, timeline, and goals. I will reply with a
            clear action plan.
          </p>
        </div>

        <form
          className="project-inquiry-form"
          onSubmit={handleSubmit}
        >

          {/* Name */}
          <label>
            Name

            <input
              value={draft.name}
              onChange={(event) =>
                updateDraft(
                  "name",
                  event.target.value
                )
              }
              required
            />
          </label>

          {/* Email */}
          <label>
            Email

            <input
              type="email"
              value={draft.email}
              onChange={(event) =>
                updateDraft(
                  "email",
                  event.target.value
                )
              }
              required
            />
          </label>

          {/* Project Type */}
          <label>
            Project Type <span>(Optional)</span>

            <select
              value={draft.projectType}
              onChange={(event) =>
                updateDraft(
                  "projectType",
                  event.target.value
                )
              }
            >
              <option value="">
                Select type
              </option>

              <option>
                Frontend Development
              </option>

              <option>
                Backend Development
              </option>

              <option>
                Full Stack Development
              </option>

              <option>
                MERN Stack Development
              </option>
            </select>
          </label>

          {/* Budget */}
          <label>
            Budget <span>(Optional)</span>

            <select
              value={draft.budget}
              onChange={(event) =>
                updateDraft(
                  "budget",
                  event.target.value
                )
              }
            >
              <option value="">
                Select budget
              </option>

              <option>
                Below $1k
              </option>

              <option>
                $1k - $3k
              </option>

              <option>
                $3k - $8k
              </option>

              <option>
                $8k+
              </option>
            </select>
          </label>

          {/* Timeline */}
          <label>
            Timeline <span>(Optional)</span>

            <select
              value={draft.timeline}
              onChange={(event) =>
                updateDraft(
                  "timeline",
                  event.target.value
                )
              }
            >
              <option value="">
                Select timeline
              </option>

              <option>
                ASAP
              </option>

              <option>
                Within 2 weeks
              </option>

              <option>
                Within 1 month
              </option>

              <option>
                1-3 months
              </option>

              <option>
                Flexible
              </option>
            </select>
          </label>

          {/* Message */}
          <label className="project-inquiry-message">
            Message

            <textarea
              value={draft.message}
              onChange={(event) =>
                updateDraft(
                  "message",
                  event.target.value
                )
              }
              rows={5}
              required
            />
          </label>

          {/* Submit */}
          <button type="submit">
            Send Message
          </button>

          {/* Status */}
          <p
            className="project-inquiry-status"
            role="status"
          >
            {submitted
              ? "Draft saved. Your message has not been sent."
              : "Draft auto-saves on this device."}
          </p>

        </form>
      </div>
    </section>
  );
};

export default ProjectInquiry;