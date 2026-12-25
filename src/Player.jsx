import { useEffect, useRef } from "react";

// Plays a Short on the page. The YouTube player loads only when someone opens a story.
export default function Player({ story, onClose }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);

  useEffect(() => {
    if (!story) return;
    dialog.current.showModal();
    closeButton.current.focus({ focusVisible: false }); // so that Esc closes the player
  }, [story]);

  return (
    <dialog
      ref={dialog}
      className="player"
      aria-label={story?.title}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      {story && (
        <div className="player-box">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${story.id}?autoplay=1&playsinline=1&rel=0`}
            title={story.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <div className="player-bar">
            <a href={`https://www.youtube.com/shorts/${story.id}`}>Watch on YouTube</a>
            <button ref={closeButton} onClick={() => dialog.current.close()}>Close</button>
          </div>
        </div>
      )}
    </dialog>
  );
}
