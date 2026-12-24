import { useEffect, useState } from "react";
import { useLoading } from "../../context/LoadingProvider";
import { setAllTimeline, setAssistantTimeline } from "../utils/GsapScroll";

const VisualScene = () => {
  const { setLoading } = useLoading();
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    setLoading(100);
    const assistantContext = setAssistantTimeline();
    const allContext = setAllTimeline();

    return () => {
      assistantContext.revert();
      allContext.revert();
    };
  }, [setLoading]);

  return (
    <div className="character-container">
      <div className="character-model">
        <div className="assistant-visual-path">
          <button
            className={`assistant-visual ${isClicked ? "assistant-visual-clicked" : ""}`}
            type="button"
            aria-label="AI assistant visual"
            onClick={() => {
              setIsClicked(true);
              window.setTimeout(() => setIsClicked(false), 480);
            }}
          >
            <span className="assistant-visual-float">
              <span className="assistant-visual-scale">
                <span className="assistant-visual-rings" aria-hidden="true" />
                <span className="assistant-visual-core" aria-hidden="true">
                  <span className="assistant-visual-core-light" />
                </span>
                <span className="assistant-visual-particles" aria-hidden="true">
                  {[...Array(8)].map((_, index) => (
                    <span key={index} />
                  ))}
                </span>
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VisualScene;
