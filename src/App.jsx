import { useState } from "react";
import { footer, hero, links, topics } from "./content.js";
import Muggu from "./Muggu.jsx";
import Player from "./Player.jsx";
import Stories from "./Stories.jsx";

export default function App() {
  const [playing, setPlaying] = useState(null);

  return (
    <>
      <header className="bar">
        <nav className="wrap" aria-label="Main menu">
          <a href="#top" className="logo">
            <img src="/images/wordmark.webp" width="440" height="136" alt="Kathaloomi" />
          </a>
          <a href="#kathalu">Stories</a>
          <a href="#memu">About</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="wrap">
            <div className="hero-text">
              <h1>{hero.title}</h1>
              <p>{hero.text}</p>
              <div className="actions">
                <a className="button" href={links.subscribe}>
                  Subscribe on YouTube
                </a>
                <a className="button quiet" href={links.instagram}>
                  Follow on Instagram
                </a>
              </div>
            </div>
            <div className="emblem">
              <Muggu />
              <img
                src="/images/badge.webp"
                width="600"
                height="600"
                alt="The Kathaloomi boy daydreaming in front of a glowing book"
              />
            </div>
          </div>
        </section>

        <Stories onPlay={setPlaying} />

        <section className="topics" id="memu">
          <div className="wrap">
            <h2>What we tell</h2>
            <dl>
              {topics.map((topic) => (
                <div key={topic.title}>
                  <dt>{topic.title}</dt>
                  <dd>{topic.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div>
            <p>{footer.collab}</p>
            <p className="note">{footer.note}</p>
          </div>
          <nav aria-label="Social media">
            <a href={links.youtube}>YouTube</a>
            <a href={links.instagram}>Instagram</a>
            <a href={links.facebook}>Facebook</a>
          </nav>
        </div>
      </footer>

      <Player story={playing} onClose={() => setPlaying(null)} />
    </>
  );
}
