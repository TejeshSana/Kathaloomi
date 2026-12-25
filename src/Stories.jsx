import { useEffect, useRef, useState } from "react";
import { links, stories } from "./content.js";

export default function Stories({ onPlay }) {
  const rail = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  function checkEdges() {
    const r = rail.current;
    setEdge({
      start: r.scrollLeft < 8,
      end: r.scrollLeft + r.clientWidth > r.scrollWidth - 8,
    });
  }

  useEffect(() => {
    checkEdges();
    window.addEventListener("resize", checkEdges);
    return () => window.removeEventListener("resize", checkEdges);
  }, []);

  const move = (direction) =>
    rail.current.scrollBy({ left: direction * rail.current.clientWidth * 0.75, behavior: "smooth" });

  function play(event, story) {
    // Ctrl/Cmd-click still opens YouTube in a new tab.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    onPlay(story);
  }

  return (
    <section className="stories" id="kathalu">
      <div className="wrap stories-head">
        <h2>Stories to watch</h2>
        <a className="text-link" href={links.allVideos}>
          All videos
        </a>
        <div className="arrows">
          <button onClick={() => move(-1)} disabled={edge.start} aria-label="Previous stories">
            <Chevron flip />
          </button>
          <button onClick={() => move(1)} disabled={edge.end} aria-label="Next stories">
            <Chevron />
          </button>
        </div>
      </div>
      <ul className="rail" ref={rail} onScroll={checkEdges}>
        {stories.map((story) => (
          <li key={story.id}>
            <a href={`https://www.youtube.com/shorts/${story.id}`} onClick={(e) => play(e, story)}>
              <span className="cover">
                <img src={`/images/${story.cover}`} width="400" height="600" loading="lazy" alt="" />
              </span>
              <span className="story-title">
                <span className="play" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
                {story.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Chevron({ flip }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={flip && { transform: "scaleX(-1)" }}>
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}
