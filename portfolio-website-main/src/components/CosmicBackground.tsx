import { useEffect, useRef } from "react";
import "./styles/CosmicBackground.css";

type StarConfig = {
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  variant: "dot" | "cross";
};

type BubbleConfig = {
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
};

const backgroundStars: StarConfig[] = Array.from({ length: 120 }, (_, index) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1 + Math.random() * 3,
  opacity: 0.18 + Math.random() * 0.55,
  duration: 4 + Math.random() * 12,
  delay: Math.random() * 7,
  variant: index % 12 === 0 ? "cross" : "dot",
}));

const midStars: StarConfig[] = Array.from({ length: 80 }, (_, index) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1.5 + Math.random() * 3.5,
  opacity: 0.25 + Math.random() * 0.6,
  duration: 5 + Math.random() * 10,
  delay: Math.random() * 8,
  variant: index % 10 === 0 ? "cross" : "dot",
}));

const foregroundStars: StarConfig[] = Array.from({ length: 35 }, (_, index) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 2.2 + Math.random() * 4.5,
  opacity: 0.35 + Math.random() * 0.6,
  duration: 4 + Math.random() * 9,
  delay: Math.random() * 6,
  variant: index % 7 === 0 ? "cross" : "dot",
}));

const floatingBubbles: BubbleConfig[] = Array.from({ length: 11 }, (_, index) => ({
  x: 6 + Math.random() * 88,
  y: 8 + Math.random() * 82,
  size: 16 + Math.random() * 54,
  opacity: 0.18 + index * 0.03,
  duration: 18 + Math.random() * 22,
  delay: Math.random() * 8,
}));

const CosmicBackground = () => {
  const trailRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const bubbleRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const hoverTarget = useRef<{ x: number; y: number }>({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const trail = Array.from({ length: 5 }, (_, index) => ({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      ease: 0.12 + index * 0.06,
    }));

    if (isCoarsePointer) {
      return undefined;
    }

    const handlePointerMove = (event: MouseEvent) => {
      hoverTarget.current.x = event.clientX;
      hoverTarget.current.y = event.clientY;
    };

    document.addEventListener("pointermove", handlePointerMove);

    let animationId = 0;

    const animate = () => {
      if (!prefersReducedMotion) {
        trail[0].x += (hoverTarget.current.x - trail[0].x) * 0.16;
        trail[0].y += (hoverTarget.current.y - trail[0].y) * 0.16;

        for (let index = 1; index < trail.length; index += 1) {
          const previous = trail[index - 1];
          trail[index].x += (previous.x - trail[index].x) * (0.12 + index * 0.06);
          trail[index].y += (previous.y - trail[index].y) * (0.12 + index * 0.06);
        }

        trailRefs.current.forEach((orb, index) => {
          if (!orb) return;

          const baseSize = 82 - index * 12;
          const scale = 1 - index * 0.17;
          const opacity = Math.max(0.14, 0.9 - index * 0.12);

          orb.style.transform = `translate(${trail[index].x - baseSize / 2}px, ${trail[index].y - baseSize / 2}px) scale(${scale})`;
          orb.style.opacity = opacity.toString();
        });

        bubbleRefs.current.forEach((bubble) => {
          if (!bubble) return;

          const rect = bubble.getBoundingClientRect();
          const bubbleCenterX = rect.left + rect.width / 2;
          const bubbleCenterY = rect.top + rect.height / 2;
          const dx = hoverTarget.current.x - bubbleCenterX;
          const dy = hoverTarget.current.y - bubbleCenterY;
          const distance = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - distance / 180);

          if (influence > 0) {
            const pullX = (dx / (distance || 1)) * influence * 12;
            const pullY = (dy / (distance || 1)) * influence * 12;
            bubble.style.transform = `translate(${pullX}px, ${pullY}px) scale(${1 + influence * 0.22})`;
            bubble.style.boxShadow = `0 0 ${18 + influence * 28}px rgba(149, 164, 255, ${0.18 + influence * 0.35}), 0 0 ${42 + influence * 40}px rgba(124, 99, 255, ${0.18 + influence * 0.2})`;
            bubble.style.opacity = String(Math.min(0.95, Number(bubble.dataset.baseOpacity) + influence * 0.45));
            bubble.style.filter = `saturate(${1 + influence * 0.7}) brightness(${1 + influence * 0.4})`;
          } else {
            bubble.style.transform = "translate(0, 0) scale(1)";
            bubble.style.boxShadow = "0 0 16px rgba(149, 164, 255, 0.16), 0 0 36px rgba(124, 99, 255, 0.12)";
            bubble.style.opacity = bubble.dataset.baseOpacity || "0.42";
            bubble.style.filter = "none";
          }
        });
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      document.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div className="cosmic-layer" aria-hidden="true">
      <div className="star-layer star-layer-back">
        {backgroundStars.map((star, index) => (
          <span
            key={`back-${index}`}
            className={`star ${star.variant === "cross" ? "star-cross" : ""}`}
            style={{
              ["--x" as string]: `${star.x}%`,
              ["--y" as string]: `${star.y}%`,
              ["--size" as string]: `${star.size}px`,
              ["--opacity" as string]: `${star.opacity}`,
              ["--duration" as string]: `${star.duration}s`,
              ["--delay" as string]: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="star-layer star-layer-mid">
        {midStars.map((star, index) => (
          <span
            key={`mid-${index}`}
            className={`star ${star.variant === "cross" ? "star-cross" : ""}`}
            style={{
              ["--x" as string]: `${star.x}%`,
              ["--y" as string]: `${star.y}%`,
              ["--size" as string]: `${star.size}px`,
              ["--opacity" as string]: `${star.opacity}`,
              ["--duration" as string]: `${star.duration}s`,
              ["--delay" as string]: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="star-layer star-layer-front">
        {foregroundStars.map((star, index) => (
          <span
            key={`front-${index}`}
            className={`star ${star.variant === "cross" ? "star-cross" : ""}`}
            style={{
              ["--x" as string]: `${star.x}%`,
              ["--y" as string]: `${star.y}%`,
              ["--size" as string]: `${star.size}px`,
              ["--opacity" as string]: `${star.opacity}`,
              ["--duration" as string]: `${star.duration}s`,
              ["--delay" as string]: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="nebula-layer" />

      <div className="cursor-orb-layer">
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={`trail-${index}`}
            className="cursor-orb"
            ref={(element) => {
              trailRefs.current[index] = element;
            }}
            style={{
              width: `${86 - index * 12}px`,
              height: `${86 - index * 12}px`,
            }}
          />
        ))}
        <span className="cursor-main" />
      </div>

      <div className="bubble-layer">
        {floatingBubbles.map((bubble, index) => (
          <span
            key={`bubble-${index}`}
            className="space-bubble"
            ref={(element) => {
              bubbleRefs.current[index] = element;
            }}
            data-base-opacity={String(bubble.opacity)}
            style={{
              ["--x" as string]: `${bubble.x}%`,
              ["--y" as string]: `${bubble.y}%`,
              ["--size" as string]: `${bubble.size}px`,
              ["--duration" as string]: `${bubble.duration}s`,
              ["--delay" as string]: `${bubble.delay}s`,
              ["--opacity" as string]: `${bubble.opacity}`,
            }}
          >
            {Array.from({ length: 6 }).map((_, particleIndex) => (
              <span
                key={`particle-${index}-${particleIndex}`}
                className="space-bubble-particle"
                style={{
                  ["--dx" as string]: `${(particleIndex - 2.5) * 9}px`,
                  ["--dy" as string]: `${(particleIndex % 2 === 0 ? -1 : 1) * (10 + particleIndex * 4)}px`,
                  ["--particle-delay" as string]: `${particleIndex * 0.08}s`,
                }}
              />
            ))}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CosmicBackground;
