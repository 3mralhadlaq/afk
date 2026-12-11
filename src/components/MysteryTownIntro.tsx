import { useEffect, useRef, useState } from 'react';
import { MT_AUDIO_SRC, MT_EMBLEM_SRC, MTF_FONT_DATA_URI } from '../data/originalAssets';

interface MysteryTownIntroProps {
  onComplete: () => void;
}

const INTRO_LINES: { text?: string; highlight?: string; suffix?: string; start: number; end: number }[] = [
  { text: 'Welcome', start: 0, end: 380 },
  { highlight: 'To', suffix: ' The', start: 400, end: 730 },
  { text: 'Mystery ', highlight: 'Town', start: 750, end: 1830 },
  { text: 'Where ', highlight: 'Dreams', start: 1950, end: 2630 },
  { text: 'Come ', highlight: 'True', start: 2700, end: 3850 }
];

export function MysteryTownIntro({ onComplete }: MysteryTownIntroProps) {
  const [started, setStarted] = useState(false);
  const [gone, setGone] = useState(false);
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    if (typeof FontFace === 'undefined') return;
    const face = new FontFace('MTF', `url(${MTF_FONT_DATA_URI})`);
    face
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
      })
      .catch(() => {});
  }, []);

  const playSound = () => {
    const audioEl = audioRef.current;
    const fallbackPlay = () => {
      if (!audioEl) return;
      try {
        audioEl.muted = false;
        audioEl.volume = 1;
        audioEl.currentTime = 0;
        audioEl.play()?.catch(() => {});
      } catch {
        // Ignore autoplay restrictions
      }
    };

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        fallbackPlay();
        return;
      }
      const ctx = new AudioCtx();
      ctx.resume?.();

      const base64 = MT_AUDIO_SRC.split(',')[1];
      const raw = atob(base64);
      const bytes = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i++) {
        bytes[i] = raw.charCodeAt(i);
      }

      ctx.decodeAudioData(
        bytes.buffer,
        (buffer) => {
          const src = ctx.createBufferSource();
          const gain = ctx.createGain();
          gain.gain.value = 1.6;
          src.buffer = buffer;
          src.connect(gain);
          gain.connect(ctx.destination);
          src.start(0);
        },
        fallbackPlay
      );
    } catch {
      fallbackPlay();
    }
  };

  const handleEnter = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setStarted(true);
    playSound();

    INTRO_LINES.forEach((line, index) => {
      window.setTimeout(() => setActiveLine(index), line.start);
      window.setTimeout(() => {
        setActiveLine((curr) => (curr === index ? null : curr));
      }, line.end);
    });

    window.setTimeout(() => {
      setGone(true);
      window.setTimeout(onComplete, 900);
    }, 4300);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="اضغط على الشاشة للدخول"
      onClick={handleEnter}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleEnter();
        }
      }}
      className={`fixed inset-0 z-50 grid cursor-pointer place-items-center overflow-hidden bg-black transition-all duration-900 ${
        gone ? 'pointer-events-none invisible opacity-0' : 'opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          started ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,90,20,0.10), transparent 55%)'
        }}
      />

      <div
        className={`col-start-1 row-start-1 flex flex-col items-center gap-7 transition-opacity duration-500 ${
          started ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          className="relative aspect-square w-[clamp(170px,30vw,260px)]"
          style={{
            filter: 'drop-shadow(0 0 30px rgba(255,90,20,0.5))'
          }}
        >
          <img
            src={MT_EMBLEM_SRC}
            alt="Mystery Town"
            className="h-full w-full object-cover mix-blend-lighten"
            style={{
              WebkitMaskImage: 'radial-gradient(circle, #000 52%, transparent 71%)',
              maskImage: 'radial-gradient(circle, #000 52%, transparent 71%)'
            }}
          />
        </div>

        <div className="flex flex-col items-center gap-1.5 text-[clamp(15px,2.4vw,19px)] text-[#cfd6e6]">
          <b className="animate-pulse font-bold">اضغط على الشاشة</b>
          <span className="text-[0.75em] tracking-[0.3em] text-[#8a93a8]">TAP TO ENTER</span>
        </div>
      </div>

      {INTRO_LINES.map((line, index) => (
        <div
          key={index}
          dir="ltr"
          className={`col-start-1 row-start-1 whitespace-nowrap italic text-white transition-opacity duration-75 ${
            activeLine === index ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
          style={{
            fontFamily: 'MTF, "Archivo Black", Impact, sans-serif',
            fontSize: 'clamp(40px, 10.5vw, 120px)',
            lineHeight: 1,
            transform: activeLine === index ? 'skewX(-10deg) scale(1)' : 'skewX(-10deg) scale(0.92)',
            textShadow: '0 0 28px rgba(255,255,255,0.25)',
            transition: 'opacity 120ms ease, transform 280ms cubic-bezier(0.2,0.8,0.2,1)'
          }}
        >
          {line.text}
          {line.highlight && (
            <em
              className="not-italic text-[#ff6a1a]"
              style={{
                fontStyle: 'inherit',
                textShadow: '0 0 30px rgba(255,100,20,0.7)'
              }}
            >
              {line.highlight}
            </em>
          )}
          {line.suffix}
        </div>
      ))}

      <audio ref={audioRef} preload="auto" src={MT_AUDIO_SRC} />
    </div>
  );
}
