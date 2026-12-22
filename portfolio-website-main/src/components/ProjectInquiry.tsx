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
const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

type SubmissionStatus = {
  type: "idle" | "sending" | "success" | "error";
  message: string;
};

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
  const [status, setStatus] = useState<SubmissionStatus>({
    type: "idle",
    message: "Draft auto-saves on this device.",
  });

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

    setStatus({
      type: "idle",
      message: "Draft auto-saves on this device.",
    });
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!accessKey) {
      setStatus({
        type: "error",
        message: "Form is not configured. Please try again later.",
      });
      return;
    }

    setStatus({ type: "sending", message: "Sending your message..." });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio project inquiry from ${draft.name}`,
          ...draft,
        }),
      });

      const result: unknown = await response.json();
      const success =
        typeof result === "object" &&
        result !== null &&
        "success" in result &&
        result.success === true;

      if (!response.ok || !success) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "message" in result &&
          typeof result.message === "string"
            ? result.message
            : "Your message could not be sent. Please try again.";
        throw new Error(message);
      }

      window.localStorage.removeItem(draftKey);
      setDraft(emptyDraft);
      setStatus({
        type: "success",
        message: "Message sent successfully. Thank you for reaching out!",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Your message could not be sent. Please try again.",
      });
    }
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
          <button type="submit" disabled={status.type === "sending"}>
            {status.type === "sending" ? "Sending..." : "Send Message"}
          </button>

          {/* Status */}
          <p
            className={`project-inquiry-status project-inquiry-status-${status.type}`}
            role="status"
          >
            {status.message}
          </p>

        </form>
      </div>
    </section>
  );
};

export default ProjectInquiry;