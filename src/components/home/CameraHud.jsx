import { useEffect, useRef } from 'react';
import { CAMERA_HUD } from '../../data/site.js';

const HISTO = [3, 5, 8, 12, 15, 18, 20, 21, 19, 16, 14, 13, 11, 9, 7, 6, 5, 4, 3, 2];
const LEVELS = [0.9, 0.75, 0.82, 0.6, 0.7, 0.4];
const START = 12 * 25 + 18; // 00:00:12:18 in frames
const FPS = 25;
const p2 = (n) => String(n).padStart(2, '0');
const timecode = (f) => `${p2(Math.floor(f / (FPS * 3600)))}:${p2(Math.floor(f / (FPS * 60)) % 60)}:${p2(Math.floor(f / FPS) % 60)}:${p2(f % FPS)}`;

/**
 * Camera-zoeker, rustig: derdenlijnen, vier kaderhoeken, en per hoek één regel
 * (REC met een lopende timecode, instellingen, histogram met zebra, audiometers).
 * De timecode loopt op tijd zolang de zoeker in beeld is; de REC-stip is rood (live-indicator).
 */
export default function CameraHud({ className = '' }) {
  const root = useRef(null);
  const tc = useRef(null);

  useEffect(() => {
    let raf = 0;
    let t0 = 0;
    const tick = (now) => {
      if (!t0) t0 = now;
      tc.current.textContent = timecode(START + Math.floor(((now - t0) / 1000) * FPS));
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(root.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={root} className={`hud ${className}`} aria-hidden="true">
      <span className="hud__third hud__third--v1" />
      <span className="hud__third hud__third--v2" />
      <span className="hud__third hud__third--h1" />
      <span className="hud__third hud__third--h2" />

      <span className="hud__frame hud__frame--tl" />
      <span className="hud__frame hud__frame--tr" />
      <span className="hud__frame hud__frame--bl" />
      <span className="hud__frame hud__frame--br" />

      <span className="mono hud__c hud__c--tl">
        <span className="hud__rec" /> {CAMERA_HUD.rec} <span ref={tc}>{timecode(START)}</span>
      </span>
      <span className="mono hud__c hud__c--tr">{CAMERA_HUD.spec}</span>
      <span className="mono hud__c hud__c--bl">
        <svg className="hud__histo" viewBox="0 0 64 24">
          {HISTO.map((h, i) => (
            <rect key={i} x={i * 3.2} y={24 - h} width="2.4" height={h} />
          ))}
        </svg>
        {CAMERA_HUD.zebra}
      </span>
      <span className="mono hud__c hud__c--br">
        {CAMERA_HUD.audio}
        <span className="hud__levels">
          {LEVELS.map((l, i) => (
            <span key={i} style={{ '--l': l }} />
          ))}
        </span>
      </span>
    </div>
  );
}
