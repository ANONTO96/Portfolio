
import { useEffect, useRef, useState } from "react";

const ScrollReveal = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 1400,
}) => {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const hiddenPositions = {
    up: "translateY(40px)",
    down: "translateY(-40px)",
    left: "translateX(48px)",
    right: "translateX(-48px)",
    scale: "scale(0.96)",

    "card-up": "translateY(65px) scale(0.96)",

    "card-left":
      "translate(-48px, 32px) rotate(-3deg) scale(0.95)",

    "card-right":
      "translate(48px, 32px) rotate(3deg) scale(0.95)",

    "education-card":
      "translate3d(56px, 24px, -60px) rotateY(-10deg) scale(0.95)",

    "education-icon": "translateY(60px)",

    "education-header":
      "translateY(40px) scale(0.96)",
  };

  return (
    <div
      ref={elementRef}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translate3d(0, 0, 0) rotate(0deg) rotateY(0deg) scale(1)"
          : hiddenPositions[direction] || hiddenPositions.up,
        filter: isVisible ? "blur(0px)" : "blur(6px)",
        transitionProperty: "opacity, transform, filter",
        transitionDuration: `${duration}ms`,
        transitionDelay: isVisible ? `${delay}ms` : "0ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        perspective: "1200px",
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        willChange: isVisible ? "auto" : "transform, opacity, filter",
      }}
      className={`
        ${className}
        motion-reduce:transform-none!
        motion-reduce:opacity-100!
        motion-reduce:blur-0!
        motion-reduce:transition-none!
      `}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
