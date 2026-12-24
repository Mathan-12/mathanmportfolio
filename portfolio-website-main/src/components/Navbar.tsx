import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const Navbar = () => {
  useEffect(() => {
    if (window.location.pathname !== "/") {
      return;
    }

    // Initialize Lenis smooth scroll
    lenis = new Lenis({
      duration: 1.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.7,
      touchMultiplier: 2,
      infinite: false,
    });

    // Start paused
    lenis.stop();

    // Handle smooth scroll animation frame
    function raf(time: number) {
      lenis?.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Handle navigation links
    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          if (section && lenis) {
            e.preventDefault();
            const target = document.querySelector(section) as HTMLElement;
            if (target) {
              lenis.scrollTo(target, {
                offset: 0,
                duration: 1.5,
              });
            }
          }
        }
      });
    });

    // Handle resize
    window.addEventListener("resize", () => {
      lenis?.resize();
    });

    return () => {
      lenis?.destroy();
    };
  }, []);
  return (
    <>
      <div className="header" data-cursor="disable">
        <a href="/#" className="navbar-logo" data-cursor="disable" aria-label="Home">
          M
        </a>
        <a
          href="mailto:mathannscet2022@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          mathannscet2022@gmail.com
        </a>
        <ul className="nav-links">
          <li>
            <a data-href="#about" href="/#about">
              About
            </a>
          </li>
          <li>
            <a data-href="#work" href="/#work">
              Projects
            </a>
          </li>
          <li>
            <a href="/skills">
              Skills
            </a>
          </li>
          <li>
            <a data-href="#project-inquiry" href="/#project-inquiry">
              Contact
            </a>
          </li>
          <li>
            <a
              href="/mathan-software-developer.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </li>
          <li className="nav-hire-item">
            <a data-href="#project-inquiry" href="/#project-inquiry" className="hire-me-button">
              Hire Me
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
