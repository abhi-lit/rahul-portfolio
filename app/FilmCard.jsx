"use client";
import { useEffect, useRef, useState } from "react";

export default function FilmCard({ id, title, note }) {
  const video = useRef(null);
  const screen = useRef(null);
  const active = useRef(false);
  const userMuted = useRef(false);
  const mutedByPolicy = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  function stop() {
    active.current = false;
    mutedByPolicy.current = false;
    setPlaying(false);
    const v = video.current;
    if (!v) return;
    v.pause();
    try {
      v.currentTime = 0;
    } catch {}
    v.muted = userMuted.current;
    setMuted(userMuted.current);
  }

  async function start() {
    window.dispatchEvent(new CustomEvent("loop-film-play", { detail: id }));
    const v = video.current;
    if (!v) return;
    active.current = true;
    mutedByPolicy.current = false;
    const wantMuted = userMuted.current;
    v.muted = wantMuted;
    setMuted(wantMuted);
    try {
      await v.play();
      if (!active.current) {
        v.pause();
      }
    } catch (err) {
      if (!active.current || err?.name === "AbortError") return;
      // Browsers block unmuted autoplay before the first user gesture on the page.
      // Fall back to muted playback so hover still plays, then unmute on interaction.
      mutedByPolicy.current = true;
      v.muted = true;
      setMuted(true);
      v.play().catch(() => {});
    }
  }

  function enter(e) {
    if (e.pointerType !== "touch") start();
  }

  function leave(e) {
    if (e.pointerType !== "touch") stop();
  }

  function togglePlay() {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      start();
    } else if (mutedByPolicy.current && v.muted) {
      mutedByPolicy.current = false;
      userMuted.current = false;
      v.muted = false;
      setMuted(false);
    } else {
      stop();
    }
  }

  function toggleMute(e) {
    e.stopPropagation();
    const v = video.current;
    const nextMuted = v ? !v.muted : !muted;
    userMuted.current = nextMuted;
    mutedByPolicy.current = false;
    if (v) {
      v.muted = nextMuted;
    }
    setMuted(nextMuted);
  }

  useEffect(() => {
    const other = (e) => {
      if (e.detail !== id) stop();
    };
    const visibility = () => {
      if (document.hidden) stop();
    };
    const unlockAudio = (e) => {
      const v = video.current;
      if (
        v &&
        !v.paused &&
        mutedByPolicy.current &&
        !userMuted.current &&
        !screen.current?.contains(e.target)
      ) {
        mutedByPolicy.current = false;
        v.muted = false;
        setMuted(false);
      }
    };
    window.addEventListener("loop-film-play", other);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("click", unlockAudio);
    window.addEventListener("keydown", unlockAudio);
    const observer = new IntersectionObserver(
      ([entry]) => {
        const v = video.current;
        if (entry.isIntersecting) {
          if (v && v.preload === "none") v.preload = "metadata";
        } else {
          stop();
        }
      },
      { rootMargin: "240px 0px" }
    );
    if (video.current) observer.observe(video.current);
    return () => {
      observer.disconnect();
      window.removeEventListener("loop-film-play", other);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, [id]);

  return (
    <article className="motion-card" aria-labelledby={`${id}-title`}>
      <div
        ref={screen}
        className="motion-screen"
        data-playing={playing}
        onPointerEnter={enter}
        onPointerLeave={leave}
      >
        <button
          type="button"
          className="motion-trigger"
          aria-label={`${playing ? "Pause" : "Preview"} ${title}`}
          aria-pressed={playing}
          onClick={togglePlay}
        >
          <video
            ref={video}
            playsInline
            loop
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onVolumeChange={() => {
              if (video.current) setMuted(video.current.muted);
            }}
            poster={`/assets/images/${id}.webp`}
            src={`/assets/videos/${id}.mp4`}
          />
        </button>
        <button
          type="button"
          className="sound-badge"
          aria-label={`${muted ? "Unmute" : "Mute"} ${title}`}
          aria-pressed={muted}
          onClick={toggleMute}
        >
          <svg aria-hidden="true">
            <use href={muted ? "#mute" : "#volume"} />
          </svg>
        </button>
      </div>
      <h3 id={`${id}-title`}>{title}</h3>
      <p>{note}</p>
      <span className="touch-hint">
        {playing ? "Tap to pause" : "Tap to preview"}
      </span>
    </article>
  );
}
