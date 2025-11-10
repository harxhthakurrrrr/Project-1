import React, { useEffect, useRef } from "react";

const BACKGROUNDS = [
  "https://assets.codepen.io/7558/flame-glow-blur-001.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-002.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-003.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-004.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-005.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-006.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-007.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-008.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-009.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-010.jpg",
];

const ARTISTS = [
  "Silence",
  "Meditation",
  "Intuition",
  "Authenticity",
  "Presence",
  "Listening",
  "Curiosity",
  "Patience",
  "Surrender",
  "Simplicity",
];

const FEATURED = [
  "Creative Elements",
  "Inner Stillness",
  "Deep Knowing",
  "True Expression",
  "Now Moment",
  "Deep Attention",
  "Open Exploration",
  "Calm Waiting",
  "Let Go Control",
  "Pure Essence",
];

const CATEGORIES = [
  "Reduction",
  "Essence",
  "Space",
  "Resonance",
  "Truth",
  "Feeling",
  "Clarity",
  "Emptiness",
  "Awareness",
  "Minimalism",
];

export default function FixedSection() {
  const fixedSectionRef = useRef(null);
  const backgroundsRef = useRef([]);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % BACKGROUNDS.length;
      backgroundsRef.current.forEach((img, i) => {
        if (img) img.classList.toggle("active", i === index);
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="scroll-container">
      <div className="fixed-section" ref={fixedSectionRef}>
        <div className="fixed-container">
          <div className="background-container">
            {BACKGROUNDS.map((src, i) => (
              <img
                key={i}
                ref={(el) => (backgroundsRef.current[i] = el)}
                src={src}
                alt={`Background ${i + 1}`}
                className={`background-image ${i === 0 ? "active" : ""}`}
              />
            ))}
          </div>

          <div className="grid-container">
            <div className="header">
              <div className="header-row">The Creative</div>
              <div className="header-row">Process</div>
            </div>

            <div className="content">
              <div className="left-column">
                {ARTISTS.map((artist, i) => (
                  <div key={i} className={`artist ${i === 0 ? "active" : ""}`}>
                    {artist}
                  </div>
                ))}
              </div>

              <div className="featured">
                {FEATURED.map((feature, i) => (
                  <div
                    key={i}
                    className={`featured-content ${i === 0 ? "active" : ""}`}
                  >
                    <h3>{feature}</h3>
                  </div>
                ))}
              </div>

              <div className="right-column">
                {CATEGORIES.map((cat, i) => (
                  <div key={i} className={`category ${i === 0 ? "active" : ""}`}>
                    {cat}
                  </div>
                ))}
              </div>
            </div>

            <div className="footer">
              <div className="header-row">Beyond</div>
              <div className="header-row">Thinking</div>
              <div className="progress-indicator">
                <div className="progress-numbers">
                  <span id="current-section">01</span>
                  <span id="total-sections">10</span>
                </div>
                <div className="progress-fill"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="end-section">
        <p className="fin">fin</p>
      </div>
    </div>
  );
}
