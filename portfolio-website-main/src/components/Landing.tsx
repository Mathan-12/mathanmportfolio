import { PropsWithChildren, useEffect, useState } from "react";
import "./styles/Landing.css";
import { config } from "../config";

const animatedRoles = [
  ["FULL", "STACK", "DEVELOPER"],
  ["DATABASE", "DEVELOPER"],
] as const;

const Landing = ({ children }: PropsWithChildren) => {
  const firstName = "Mathan";
  const lastName: string = "";
  const [animatedRole, setAnimatedRole] = useState("");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setAnimatedRole("FULL STACK DEVELOPER");
      return undefined;
    }

    const timeouts: number[] = [];
    const clearTimers = () => timeouts.forEach((timerId) => window.clearTimeout(timerId));

    const typeWords = (words: readonly string[], index = 1, onDone?: () => void) => {
      const nextValue = words.slice(0, index).join(" ");
      setAnimatedRole(nextValue);

      if (index < words.length) {
        timeouts.push(window.setTimeout(() => typeWords(words, index + 1, onDone), 420));
        return;
      }

      timeouts.push(window.setTimeout(() => onDone?.(), 1400));
    };

    const eraseWords = (words: readonly string[], index = words.length, onDone?: () => void) => {
      const nextValue = words.slice(0, index).join(" ");
      setAnimatedRole(nextValue);

      if (index > 0) {
        timeouts.push(window.setTimeout(() => eraseWords(words, index - 1, onDone), 260));
        return;
      }

      timeouts.push(window.setTimeout(() => onDone?.(), 160));
    };

    let roleIndex = 0;

    const loopRoles = () => {
      const words = animatedRoles[roleIndex];

      typeWords(words, 1, () => {
        eraseWords(words, words.length, () => {
          roleIndex = (roleIndex + 1) % animatedRoles.length;
          loopRoles();
        });
      });
    };

    loopRoles();

    return clearTimers;
  }, []);

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {firstName.toUpperCase()}
              {' '}
              <br />
              {lastName && <span>{lastName.toUpperCase()}</span>}
            </h1>
          </div>
          <div className="landing-info">
            <h2 className="landing-info-h2">
              <span className="landing-h2-1">SOFTWARE</span>
              <br />
              <span className="landing-h2-1 landing-h2-1-second">DEVELOPER</span>
            </h2>
            <h3 className="landing-role-title">MERN STACK DEVELOPER</h3>
            <div className="landing-animated-role" aria-live="polite">
              <span className="landing-animated-text">{animatedRole}</span>
              <span className="landing-animated-cursor" aria-hidden="true">|</span>
            </div>
          </div>
          <div className="landing-email-wrap">
            <a
              href={`mailto:${config.contact.email}`}
              className="landing-email"
              data-cursor="disable"
            >
              {config.contact.email}
            </a>
          </div>
          
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
