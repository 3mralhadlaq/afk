import { useEffect, useState } from 'react';
import { OUTFITS } from './data/characterData';
import { ORIGINAL_PORTRAIT_SRC } from './data/originalAssets';
import { removeWhiteBackground } from './utils/removeBackground';
import { DossierDrawer } from './components/DossierDrawer';
import { MysteryTownIntro } from './components/MysteryTownIntro';
import { OutfitPage } from './components/OutfitPage';

type ActivePage = 'home' | 'outfit';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [dossierOpen, setDossierOpen] = useState(false);
  const [processedUrls, setProcessedUrls] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(true);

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

  return (
    <div className="min-h-screen bg-[#060b19] text-[#e9edf7]">
      {!introDone && <MysteryTownIntro onComplete={() => setIntroDone(true)} />}

      {/* Top Navigation Bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 px-[clamp(18px,5vw,56px)] py-5 bg-[#060b19]/80 backdrop-blur-sm border-b border-[#c9a95c]/15">
        {/* Brand */}
        <button
          type="button"
          onClick={() => setActivePage('home')}
          className="flex items-center gap-3 text-sm font-semibold text-[#e9edf7] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="font-latin grid h-10 w-10 place-items-center rounded-full border border-[#c9a95c]/30 text-[11px] font-black text-[#c9a95c]">
            IAA
          </span>
          <span>قطاع الاستخبارات</span>
        </button>

        {/* Top Pages: الرئيسية / الزي */}
        <nav className="flex items-center gap-6 text-sm font-semibold" aria-label="التنقل الرئيسي">
          <button
            type="button"
            onClick={() => setActivePage('home')}
            className={`cursor-pointer pb-1 transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'home'
                ? 'border-b border-[#c9a95c] text-[#c9a95c]'
                : 'text-[#93a3c4] hover:text-white'
            }`}
          >
            الرئيسية
          </button>
          <button
            type="button"
            onClick={() => setActivePage('outfit')}
            className={`cursor-pointer pb-1 transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'outfit'
                ? 'border-b border-[#c9a95c] text-[#c9a95c]'
                : 'text-[#93a3c4] hover:text-white'
            }`}
          >
            الزي
          </button>
        </nav>

        {/* Confidential label */}
        <span className="hidden text-[13px] text-[#93a3c4] sm:inline whitespace-nowrap shrink-0">
          ملف التقديم · سري
        </span>
      </header>

      {activePage === 'home' ? (
        <main
          className="relative flex min-h-screen items-center overflow-hidden px-[clamp(18px,5vw,56px)] pt-28 pb-16"
          style={{
            background:
              'radial-gradient(900px 600px at 25% 40%, #14295a 0, transparent 70%), linear-gradient(180deg, #07102a, #050914)'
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
            <p className="flex items-center gap-3.5 text-[15px] font-semibold text-[#c9a95c]">
              <span className="inline-block h-px w-11 bg-[#c9a95c]" aria-hidden="true" />
              <span>مقدّم لقطاع الاستخبارات IAA</span>
            </p>

            <h1
              className="my-3.5 font-black leading-[1.1] text-transparent"
              style={{
                fontSize: 'clamp(52px, 10vw, 118px)',
                backgroundImage: 'linear-gradient(180deg, #ffffff, #8c98b6)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text'
              }}
            >
              مساعد
              <br />
              بن عبدالله
            </h1>

            <p className="text-[clamp(16px,2.4vw,22px)] font-semibold text-[#c9a95c]">
              عسكري سابق · LSPD · أكثر من 6 سنوات
            </p>
            <p className="mt-2 mb-7 text-[#e9edf7]">التقديم على: قطاع الاستخبارات IAA</p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDossierOpen(true)}
                className="cursor-pointer border border-[#c9a95c] bg-[#c9a95c]/[0.08] px-7 py-3 font-semibold text-[#c9a95c] transition-colors hover:bg-[#c9a95c]/20 whitespace-nowrap shrink-0"
              >
                فتح السيرة الذاتية
              </button>
              <button
                type="button"
                onClick={() => setActivePage('outfit')}
                className="cursor-pointer border border-[#c9a95c]/35 bg-[#0a1530]/70 px-6 py-3 font-semibold text-[#e9edf7] transition-colors hover:border-[#c9a95c] hover:text-[#c9a95c] whitespace-nowrap shrink-0"
              >
                الزي
              </button>
            </div>
          </div>

          {/* Original Portrait */}
          <img
            src={ORIGINAL_PORTRAIT_SRC}
            alt="مساعد بن عبدالله"
            className="pointer-events-none absolute bottom-0 left-0 h-full max-w-full object-cover object-top opacity-30 mix-blend-screen md:max-w-[58%] md:opacity-95"
            style={{
              WebkitMaskImage: 'radial-gradient(closest-side, #000 62%, transparent)',
              maskImage: 'radial-gradient(closest-side, #000 62%, transparent)'
            }}
          />
        </main>
      ) : (
        <OutfitPage processedUrls={processedUrls} isProcessing={isProcessing} />
      )}

      <DossierDrawer
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        avatarSrc={ORIGINAL_PORTRAIT_SRC}
      />
    </div>
  );
}
