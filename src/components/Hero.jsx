import React from "react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import Tilt from "./Tilt";

const heroLines = ["VEDANT", "VASUNDEKAR"];

const Hero = () => {
  return (
    <section className="hero">
      {/* Existing background — unchanged */}
      <div className="hero-glow" />
      <div className="hero-glow secondary-glow" />
      <div className="hero-backdrop" />

      <div id="home" />

      <div className="hero-content">
        {/* LEFT: Existing hero content */}
        <div className="hero-copy">
          <p className="eyebrow">Hello, I’m</p>

          <h1 className="hero-title">
            {heroLines.map((line, index) => (
              <span key={line} className="hero-line">
                {line}
                {index === 0 ? <br /> : null}
              </span>
            ))}
          </h1>

          <p className="availability">AVAILABLE FOR OPPORTUNITIES</p>

          <p className="hero-subtitle">
            Computer Science Engineer · Full Stack Developer · IoT Builder ·
            Cloud Enthusiast
          </p>

          <div className="hero-actions">
            <MagneticButton href="#projects" className="btn primary">
              View Work
            </MagneticButton>

            <MagneticButton
              href="/Resume_VasundekarVedant.pdf"
              download
              className="btn secondary"
            >
              Download Resume
            </MagneticButton>
          </div>
        </div>

        {/* RIGHT: Circular profile photo */}
        <motion.div
          className="hero-portrait-column"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease: "easeOut",
          }}
        >
          <Tilt className="hero-portrait-tilt" max={12} scale={1.03}>
            <div className="hero-portrait-frame">
              <img
                src="/images/vedant_profile.jpeg"
                alt="Vedant Vasundekar"
                className="hero-portrait"
              />
            </div>
          </Tilt>

          <button
            type="button"
            className="hero-kbd-hint"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("open-command-palette"))
            }
          >
            Press <kbd>Ctrl</kbd> <kbd>K</kbd> to explore
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
