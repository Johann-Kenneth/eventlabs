import React, { useEffect, useRef, useState } from "react";

// Replace the remaining "Client name" / "Event name" placeholders
const video = {
  src: "/media/videos/testimonial1.mp4",
  poster: "/media/testimonial-poster.jpg",
  name: "Amina",
  event: "Union Inaugration 2026",
};

const quotes = [
  { text: "Thank you Event lab Actually initially nalla tensed aayirunnu because this was our first program as a Union. But you made us relieved with your commitment... Everything went so perfect and prepared. From the official function, cultural and pro show, everything was well planned and  executed. Moreover everyone enjoyed the night which is the best thing that happened.", name: "Aleena", event: "Union Inaugration 2025" },
  { text: "A heartfelt thank you to the entire team EVENT LABS ENTERTAINMENTS for making EKTARA ’26– Allied Health Sciences, Kozhikode Medical College even more beautiful and memorable. ❤️From the stage setup to every little detail of the decorations, you brought our vision to life in a way that was beyond what we had imagined. You didn’t just decorate a venue—you created the perfect atmosphere for us to celebrate one of the most special milestones of our lives. What made us even happier was how smoothly the entire programme went, without any interruptions or unexpected issues. Your dedication, coordination and constant support gave us the confidence to simply enjoy our day and make memories. You helped us more than we could have wished for, and we are truly grateful for that. Every time we look back at EKTARA 26, the beautiful stage and the wonderful ambience you created will be a part of those memories. Thank you, EVENT LABS ENTERTAINMENTS, for being a part of our special day and for making our memories even more beautiful. ✨❤️Ektara ’26 will always be a beautiful memory, and you played a special part in making it so.", name: "Arun", event: "Ektara '26" },
];

function Testimonials() {
  const player = useRef(null);
  const section = useRef(null);
  const dragStart = useRef(null);
  const [inView, setInView] = useState(false);
  const [videoRunning, setVideoRunning] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);

  const play = () => {
    player.current.play().then(() => setPlaying(true)).catch(() => {});
  };

  const step = (direction) => {
    setExpanded(false);
    setCurrent((current + direction + quotes.length) % quotes.length);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  const paused = !inView || videoRunning || hovered || held || stopped || expanded;

  // Longer quotes stay on screen longer (8 to 30 seconds)
  const seconds = Math.min(30, Math.max(8, quotes[current].text.length / 25));

  const release = (e) => {
    setHeld(false);
    if (dragStart.current === null) return;

    const distance = e.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(distance) > 50) step(distance < 0 ? 1 : -1);
  };

  return (
    <section className="voices" id="testimonials" ref={section}>
      <header className="voices-head">
        <div className="tag">05 / 06</div>
        <div>
          <p className="eyebrow">CLIENT VOICES</p>
          <h2>
            THEY WERE
            <br />
            <span className="red">THERE.</span>
          </h2>
        </div>
      </header>

      <div className="voices-track">
        <figure className="voices-video">
          <video
            ref={player}
            src={video.src}
            poster={video.poster}
            preload="metadata"
            playsInline
            controls={playing}
            onPlay={() => {
              setPlaying(true);
              setVideoRunning(true);
            }}
            onPause={() => setVideoRunning(false)}
          />
          {!playing && (
            <button type="button" onClick={play} aria-label="Play video testimonial">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
                </svg>
            </button>
          )}
          <figcaption>
            <strong>{video.name}</strong>
            <span>{video.event}</span>
          </figcaption>
        </figure>

        <div
          className="voices-carousel"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          <div
            className="voices-window"
            onPointerDown={(e) => {
              dragStart.current = e.clientX;
              setHeld(true);
            }}
            onPointerUp={release}
            onPointerCancel={() => {
              dragStart.current = null;
              setHeld(false);
            }}
          >
            {quotes.map((quote, i) => (
              <figure
                className="voices-quote"
                key={i}
                style={{
                  transform: `translateX(${(i - current) * 100}%)`,
                  visibility: i === current ? "visible" : "hidden",
                }}
              >
                <span className="voices-mark" aria-hidden="true">“</span>
                <div className="voices-text">
                  <blockquote className={expanded && i === current ? "" : "is-clamped"}>
                    {quote.text}
                  </blockquote>
                  {quote.text.length > 400 && (
                    <button type="button" onClick={() => setExpanded(!expanded)}>
                      {expanded && i === current ? "Show less ↑" : "Read more ↓"}
                    </button>
                  )}
                </div>
                <figcaption>
                  <i aria-hidden="true">{quote.name.charAt(0)}</i>
                  <div>
                    <strong>{quote.name}</strong>
                    <span>{quote.event}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="voices-progress">
            <span
              key={current}
              style={{
                animationDuration: `${seconds}s`,
                animationPlayState: paused ? "paused" : "running",
              }}
              onAnimationEnd={() => step(1)}
            />
          </div>

          <div className="voices-controls">
            <span>{current + 1} / {quotes.length}</span>
            <button type="button" onClick={() => setStopped(!stopped)} aria-label={stopped ? "Start auto slide" : "Pause auto slide"}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={stopped ? "M8 5v14l11-7z" : "M6 5h4v14H6zM14 5h4v14h-4z"} />
                </svg>
            </button>
            <button type="button" onClick={() => step(-1)} aria-label="Previous testimonial">←</button>
            <button type="button" onClick={() => step(1)} aria-label="Next testimonial">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;