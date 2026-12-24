import * as THREE from "three";
import gsap from "gsap";

export function setAssistantTimeline() {
  return gsap.context(() => {
    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: ".landing-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    const aboutTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".about-section",
        start: "top 80%",
        end: "top 55%",
        scrub: 0.35,
        invalidateOnRefresh: true,
      },
    });
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".about-section",
        start: "center 55%",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    if (window.innerWidth > 1024) {
      const getNameBounds = () =>
        document.querySelector(".landing-intro h1")?.getBoundingClientRect();
      const getBallBounds = () =>
        document.querySelector(".assistant-visual")?.getBoundingClientRect();
      const getPathCenter = () => {
        const bounds = document
          .querySelector(".character-model")
          ?.getBoundingClientRect();
        return bounds
          ? {
              x: bounds.left + bounds.width / 2,
              y: bounds.top + bounds.height / 2,
            }
          : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      };
      const nameCenterX = () => {
        const bounds = getNameBounds();
        const center = getPathCenter();
        return bounds
          ? bounds.left + bounds.width / 2 - center.x
          : 0;
      };
      const nameBottomOffset = () => {
        const bounds = getNameBounds();
        const ball = getBallBounds();
        const center = getPathCenter();
        return bounds && ball
          ? bounds.bottom +
              window.scrollY +
              ball.height / 2 +
              12 -
              center.y
          : 0;
      };
      const whatSectionStopOffset = () => {
        const ball = getBallBounds();
        if (!ball) return 0;

        const center = getPathCenter();
        const nameBottom = nameBottomOffset() + center.y;
        const stopY = Math.max(nameBottom, window.innerHeight * 0.7);
        return stopY - center.y;
      };
      const pathTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".landing-section",
          start: "top top",
          endTrigger: ".whatIDO",
          end: "top top",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      pathTimeline
        .to(
          ".assistant-visual-path",
          {
            x: nameCenterX,
            y: nameBottomOffset,
            duration: 0.22,
            ease: "power2.inOut",
          },
          0
        )
        .to(
          ".assistant-visual-path",
          {
            y: whatSectionStopOffset,
            duration: 0.78,
            ease: "none",
          },
          0.22
        );

      gsap.fromTo(
        ".assistant-visual",
        { autoAlpha: 1 },
        {
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".whatIDO",
            start: "bottom 70%",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );

      tl1.to(".landing-container", { opacity: 0, duration: 0.4 }, 0);
      aboutTimeline.fromTo(
        ".about-me",
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: "none" },
        0
      );
      tl2.fromTo(
        ".character-model",
        { pointerEvents: "inherit" },
        { pointerEvents: "none", delay: 2, duration: 5 },
        0
      );
    }
  });
}

export function setCharTimeline(
  character: THREE.Object3D<THREE.Object3DEventMap> | null,
  camera: THREE.PerspectiveCamera
) {
  let intensity: number = 0;
  setInterval(() => {
    intensity = Math.random();
  }, 200);
  const tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-section",
      start: "center 55%",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: ".whatIDO",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  let screenLight: any, monitor: any;
  character?.children.forEach((object: any) => {
    if (object.name === "Plane004") {
      object.children.forEach((child: any) => {
        child.material.transparent = true;
        child.material.opacity = 0;
        if (child.material.name === "Material.027") {
          monitor = child;
          child.material.color.set("#FFFFFF");
        }
      });
    }
    if (object.name === "screenlight") {
      object.material.transparent = true;
      object.material.opacity = 0;
      object.material.emissive.set("#C8BFFF");
      gsap.timeline({ repeat: -1, repeatRefresh: true }).to(object.material, {
        emissiveIntensity: () => intensity * 8,
        duration: () => Math.random() * 0.6,
        delay: () => Math.random() * 0.1,
      });
      screenLight = object;
    }
  });
  let neckBone = character?.getObjectByName("spine005");
  if (window.innerWidth > 1024) {
    if (character) {
      tl1
        .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
        .to(camera.position, { z: 22 }, 0)
        .to(".landing-container", { opacity: 0, duration: 0.4 }, 0);

      tl2
        .to(
          camera.position,
          { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" },
          0
        )
        .fromTo(
          ".character-model",
          { pointerEvents: "inherit" },
          { pointerEvents: "none", delay: 2, duration: 5 },
          0
        )
        .to(character.rotation, { y: 0.92, x: 0.12, delay: 3, duration: 3 }, 0)
        .to(neckBone!.rotation, { x: 0.6, delay: 2, duration: 3 }, 0)
        .to(monitor.material, { opacity: 1, duration: 0.8, delay: 3.2 }, 0)
        .to(screenLight.material, { opacity: 1, duration: 0.8, delay: 4.5 }, 0)
        .fromTo(
          ".what-box-in",
          { display: "none" },
          { display: "flex", duration: 0.1, delay: 6 },
          0
        )
        .fromTo(
          monitor.position,
          { y: -10, z: 2 },
          { y: 0, z: 0, delay: 1.5, duration: 3 },
          0
        )
        .fromTo(
          ".character-rim",
          { opacity: 1, scaleX: 1.4 },
          { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
          0.3
        );

      tl3
        .to(character.rotation, { x: -0.04, duration: 2, delay: 1 }, 0);
    }
  } else {
    if (character) {
      const tM2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".what-box-in",
          start: "top 70%",
          end: "bottom top",
        },
      });
      tM2.to(".what-box-in", { display: "flex", duration: 0.1, delay: 0 }, 0);
    }
  }
}

export function setAllTimeline() {
  return gsap.context(() => {
    const careerTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".career-section",
        start: "top 50%",
        end: "bottom 30%",
        scrub: 1.5,
        invalidateOnRefresh: true,
      },
    });
    careerTimeline
      .fromTo(
        ".career-timeline",
        { maxHeight: "0%" },
        { maxHeight: "100%", duration: 1, ease: "none" },
        0
      )
      .fromTo(
        ".career-timeline",
        { opacity: 0 },
        { opacity: 1, duration: 0.2 },
        0
      )
      .fromTo(
        ".career-info-box",
        { opacity: 0 },
        { opacity: 1, stagger: 0.1, duration: 0.5 },
        0
      )
      .fromTo(
        ".career-dot",
        { animationIterationCount: "infinite" },
        {
          animationIterationCount: "1",
          delay: 0.3,
          duration: 0.1,
        },
        0
      );
  });
}
