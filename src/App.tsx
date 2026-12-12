import { useEffect, useRef, useState } from 'react';
import { FileText, Shirt, Users } from 'lucide-react';
import { OUTFITS } from './data/characterData';
import { ORIGINAL_PORTRAIT_SRC } from './data/originalAssets';
import { removeWhiteBackground } from './utils/removeBackground';
import { CreatorsDrawer } from './components/CreatorsDrawer';
import { DossierDrawer } from './components/DossierDrawer';
import { MysteryTownIntro } from './components/MysteryTownIntro';
import { OutfitPage } from './components/OutfitPage';

type ActivePage = 'home' | 'outfit';

interface SilhouetteMask {
  width: number;
  height: number;
  data: Uint8Array;
}

const HERO_CHARACTER_SRC = '/assets/aistudio/image_71c92b54.png';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [dossierOpen, setDossierOpen] = useState(false);
  const [creatorsOpen, setCreatorsOpen] = useState(false);
  const [processedUrls, setProcessedUrls] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(true);

  const heroCharRef = useRef<HTMLImageElement | null>(null);
  const heroMaskRef = useRef<SilhouetteMask | null>(null);
  const targetMenuRef = useRef<HTMLDivElement | null>(null);

  const [altActive, setAltActive] = useState(false);
  const [targetMenuOpen, setTargetMenuOpen] = useState(false);
  const [targetMenuPos, setTargetMenuPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const cursorPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const altActiveRef = useRef(false);
  const altDownTimeRef = useRef(0);
  const altWasAlreadyActiveRef = useRef(false);
  const targetMenuOpenRef = useRef(false);
  const hasPointerMovedRef = useRef(false);

  altActiveRef.current = altActive;
  targetMenuOpenRef.current = targetMenuOpen;

  const heroCharSrc = processedUrls[HERO_CHARACTER_SRC];

  useEffect(() => {
    let active = true;
    const allSources = [
      ...OUTFITS.lsbd.angles.map((a) => a.src),
      ...OUTFITS.iaa.angles.map((a) => a.src)
    ];

    Promise.all(
      allSources.map(async (src) => {
        const cleanUrl = await removeWhiteBackground(src);
        return [src, cleanUrl] as const;
      })
    ).then((entries) => {
      if (!active) return;
      const map: Record<string, string> = {};
      for (const [orig, clean] of entries) {
        map[orig] = clean;
      }
      setProcessedUrls(map);
      setIsProcessing(false);
    });

    return () => {
      active = false;
    };
  }, []);

  // Build exact pixel silhouette mask from the background-removed character alpha channel
  useEffect(() => {
    if (!heroCharSrc) return;
    let cancelled = false;
    const img = new Image();
    img.src = heroCharSrc;
    img.onload = () => {
      if (cancelled) return;
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      if (!width || !height) return;

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, width, height);

      const total = width * height;
      const charMask = new Uint8Array(total);
      for (let i = 0; i < total; i++) {
        charMask[i] = data[i * 4 + 3] > 20 ? 1 : 0;
      }
      heroMaskRef.current = { width, height, data: charMask };
    };

    return () => {
      cancelled = true;
    };
  }, [heroCharSrc]);

  // Pixel-exact check: true only when cursor points directly on the character silhouette
  const isPointOnHeroCharacter = (clientX: number, clientY: number): boolean => {
    const img = heroCharRef.current;
    const mask = heroMaskRef.current;
    if (!img || !mask) return false;

    const rect = img.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;

    const scale = Math.min(rect.width / mask.width, rect.height / mask.height);
    const drawnW = mask.width * scale;
    const drawnH = mask.height * scale;
    const drawnLeft = rect.left + (rect.width - drawnW) / 2;
    const drawnTop = rect.top + (rect.height - drawnH);

    const nx = (clientX - drawnLeft) / drawnW;
    const ny = (clientY - drawnTop) / drawnH;
    if (nx < 0 || nx >= 1 || ny < 0 || ny >= 1) return false;

    const px = Math.floor(nx * mask.width);
    const py = Math.floor(ny * mask.height);
    return mask.data[py * mask.width + px] === 1;
  };

  // Place floating menu right next to pointer, clamped inside viewport
  const computeMenuPosition = (x: number, y: number) => {
    const menuW = 224;
    const menuH = 148;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const clampedX = Math.min(Math.max(12, x + 10), vw - menuW - 12);
    const clampedY = Math.min(Math.max(76, y - 14), vh - menuH - 12);
    return { x: clampedX, y: clampedY };
  };

  // Global Alt-key + exact character targeting
  useEffect(() => {
    if (activePage !== 'home' || !introDone) {
      setAltActive(false);
      setTargetMenuOpen(false);
      return;
    }

    const isInsideMenu = (x: number, y: number) => {
      const menuEl = targetMenuRef.current;
      if (!menuEl) return false;
      const r = menuEl.getBoundingClientRect();
      return x >= r.left - 14 && x <= r.right + 14 && y >= r.top - 14 && y <= r.bottom + 14;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Alt') {
        e.preventDefault();
        if (e.repeat) return;
        altDownTimeRef.current = performance.now();
        altWasAlreadyActiveRef.current = altActiveRef.current;

        if (!altActiveRef.current) {
          setAltActive(true);
          if (
            hasPointerMovedRef.current &&
            isPointOnHeroCharacter(cursorPosRef.current.x, cursorPosRef.current.y)
          ) {
            setTargetMenuPos(
              computeMenuPosition(cursorPosRef.current.x, cursorPosRef.current.y)
            );
            setTargetMenuOpen(true);
          }
        }
      } else if (e.key === 'Escape') {
        setAltActive(false);
        setTargetMenuOpen(false);
      } else if (targetMenuOpenRef.current) {
        if (e.key === '1') {
          setTargetMenuOpen(false);
          setAltActive(false);
          setDossierOpen(true);
        } else if (e.key === '2') {
          setTargetMenuOpen(false);
          setAltActive(false);
          setActivePage('outfit');
        } else if (e.key === '3') {
          setTargetMenuOpen(false);
          setAltActive(false);
          setCreatorsOpen(true);
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key !== 'Alt') return;
      const heldMs = performance.now() - altDownTimeRef.current;
      if (heldMs >= 250 || altWasAlreadyActiveRef.current || targetMenuOpenRef.current) {
        setAltActive(false);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      cursorPosRef.current = { x, y };
      hasPointerMovedRef.current = true;

      const onChar = isPointOnHeroCharacter(x, y);

      if (e.altKey || altActiveRef.current) {
        if (onChar && !targetMenuOpenRef.current) {
          setTargetMenuPos(computeMenuPosition(x, y));
          setTargetMenuOpen(true);
        } else if (!onChar && targetMenuOpenRef.current && !isInsideMenu(x, y)) {
          setTargetMenuOpen(false);
        }
      } else if (targetMenuOpenRef.current && !onChar && !isInsideMenu(x, y)) {
        setTargetMenuOpen(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      cursorPosRef.current = { x: e.clientX, y: e.clientY };
      hasPointerMovedRef.current = true;
      const menuEl = targetMenuRef.current;
      if (menuEl && menuEl.contains(e.target as Node)) return;
      if (targetMenuOpenRef.current) {
        setTargetMenuOpen(false);
      }
      if (altActiveRef.current && !e.altKey) {
        setAltActive(false);
      }
    };

    const handleBlur = () => {
      setAltActive(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('blur', handleBlur);
    };
  }, [activePage, introDone]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#f4f4f5]">
      {!introDone && <MysteryTownIntro onComplete={() => setIntroDone(true)} />}

      {/* Top Navigation Bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 px-[clamp(18px,5vw,56px)] py-5 bg-[#050505]/85 backdrop-blur-sm border-b border-[#f97316]/20">
        {/* Brand */}
        <button
          type="button"
          onClick={() => setActivePage('home')}
          className="flex items-center gap-3 text-sm font-semibold text-[#f4f4f5] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="font-latin grid h-10 w-10 place-items-center rounded-full border border-[#f97316]/40 text-[11px] font-black text-[#f97316]">
            IAA
          </span>
          <span>قطاع الاستخبارات</span>
        </button>

        {/* Top Pages: الرئيسية */}
        <nav className="flex items-center gap-6 text-sm font-semibold" aria-label="التنقل الرئيسي">
          <button
            type="button"
            onClick={() => setActivePage('home')}
            className={`cursor-pointer pb-1 transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'home'
                ? 'border-b border-[#f97316] text-[#f97316]'
                : 'text-[#a1a1aa] hover:text-white'
            }`}
          >
            الرئيسية
          </button>
        </nav>

        {/* Confidential label */}
        <span className="hidden text-[13px] text-[#a1a1aa] sm:inline whitespace-nowrap shrink-0">
          ملف التقديم · سري
        </span>
      </header>

      {activePage === 'home' ? (
        <main
          className="relative flex min-h-screen items-center overflow-hidden px-[clamp(18px,5vw,56px)] pt-28 pb-16"
          style={{
            background:
              'radial-gradient(900px 600px at 25% 40%, rgba(249, 115, 22, 0.14) 0, transparent 70%), linear-gradient(180deg, #0b0b0e, #050505)'
          }}
        >
          {/* Subtle architectural grid lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 48px), repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 48px)'
            }}
          />

          <div className="relative z-10 max-w-[640px]">
            <h1
              className="my-3.5 font-black leading-[1.1] text-transparent"
              style={{
                fontSize: 'clamp(52px, 10vw, 118px)',
                backgroundImage: 'linear-gradient(180deg, #ffffff, #d4d4d8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text'
              }}
            >
              مساعد
              <br />
              بن عبدالله
            </h1>
          </div>

          {/* Hero Character Portrait */}
          {heroCharSrc && (
            <img
              ref={heroCharRef}
              src={heroCharSrc}
              alt="مساعد بن عبدالله"
              className="pointer-events-none absolute bottom-0 left-0 h-[76%] max-w-full object-contain object-bottom opacity-30 md:left-[5%] md:h-[82%] md:max-w-[46%] md:opacity-95"
            />
          )}

          {/* 3-Option Target Context Menu */}
          {targetMenuOpen && (
            <div
              ref={targetMenuRef}
              role="menu"
              aria-label="خيارات الشخصية"
              className="fixed z-50 w-56 border border-[#f97316]/50 bg-[#0b0b0f]/95 shadow-[0_18px_42px_rgba(0,0,0,0.85)]"
              style={{ left: targetMenuPos.x, top: targetMenuPos.y }}
            >
              <div className="divide-y divide-white/10">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setTargetMenuOpen(false);
                    setAltActive(false);
                    setDossierOpen(true);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between px-3.5 py-3 text-right text-sm font-semibold text-[#f4f4f5] transition-colors hover:bg-[#f97316]/15 hover:text-[#f97316]"
                >
                  <span className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#f97316]" />
                    <span>فتح السيرة الذاتية</span>
                  </span>
                  <span className="font-latin text-xs tabular-nums text-[#a1a1aa]">1</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setTargetMenuOpen(false);
                    setAltActive(false);
                    setActivePage('outfit');
                  }}
                  className="flex w-full cursor-pointer items-center justify-between px-3.5 py-3 text-right text-sm font-semibold text-[#f4f4f5] transition-colors hover:bg-[#f97316]/15 hover:text-[#f97316]"
                >
                  <span className="flex items-center gap-2.5">
                    <Shirt className="h-4 w-4 text-[#f97316]" />
                    <span>اللبس</span>
                  </span>
                  <span className="font-latin text-xs tabular-nums text-[#a1a1aa]">2</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setTargetMenuOpen(false);
                    setAltActive(false);
                    setCreatorsOpen(true);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between px-3.5 py-3 text-right text-sm font-semibold text-[#f4f4f5] transition-colors hover:bg-[#f97316]/15 hover:text-[#f97316]"
                >
                  <span className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 text-[#f97316]" />
                    <span>صناع المحتوى</span>
                  </span>
                  <span className="font-latin text-xs tabular-nums text-[#a1a1aa]">3</span>
                </button>
              </div>
            </div>
          )}
        </main>
      ) : (
        <OutfitPage processedUrls={processedUrls} isProcessing={isProcessing} />
      )}

      <DossierDrawer
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        avatarSrc={ORIGINAL_PORTRAIT_SRC}
      />

      <CreatorsDrawer
        open={creatorsOpen}
        onClose={() => setCreatorsOpen(false)}
      />
    </div>
  );
}
