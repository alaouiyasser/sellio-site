'use client';
import { useRef, useState } from 'react';
import Icon from './Icon';

/** Self-hosted video: nothing is downloaded before the visitor presses play. */
export default function VideoBlock({ src, poster, label }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const play = () => { setPlaying(true); ref.current?.play(); };
  return (
    <div className={`video ${playing ? 'video--playing' : ''}`}>
      <video
        ref={ref} src={src} poster={poster} preload="none" playsInline
        controls={playing} onEnded={() => setPlaying(false)}
      />
      {!playing && (
        <button className="video__play" onClick={play} aria-label={label}>
          <span className="video__btn"><Icon name="play" size={28} /></span>
          <span className="video__label">{label}</span>
        </button>
      )}
    </div>
  );
}
