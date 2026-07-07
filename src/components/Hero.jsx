import { useEffect, useState } from "react";
import "../styles/hero.css";

const roles = [
  "React Developer",
  "Frontend Developer",
  "Full Stack Developer",
];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout;
    const current = roles[roleIndex];

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 1500);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 40);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section className="hero" id="hero">

      {/* Background */}
      <div className="hero-bg">
        <div className="hero-circle circle-1" />
        <div className="hero-circle circle-2" />
        <div className="hero-grid" />
      </div>

      <div className="hero-content">

        {/* Badge */}
        <div className="hero-badge">
          <span className="badge-dot" />
          Available for work
        </div>

        {/* Heading */}
        <h1 className="hero-title">
          Hi, I'm <span className="hero-name">Chandru</span>
        </h1>

        {/* Typewriter */}
        <div className="hero-role">
          <span>{displayed}</span>
          <span className="cursor">|</span>
        </div>

        {/* Description */}
        <p className="hero-desc">
          I build beautiful, fast and responsive web applications
          using modern technologies. Passionate about clean code
          and great user experiences.
        </p>

        {/* Buttons */}
        <div className="hero-btns">
          <a href="#projects" className="btn-primary">
            View Projects →
          </a>
          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <p>Scroll down</p>
      </div>

    </section>
  );
}

export default Hero;