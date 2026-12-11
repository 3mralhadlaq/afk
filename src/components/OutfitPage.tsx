import { useEffect, useState } from 'react';
import { Eye, Shield } from 'lucide-react';
import { OUTFITS, OutfitId } from '../data/characterData';
import { CharacterStage } from './CharacterStage';

interface OutfitPageProps {
  processedUrls: Record<string, string>;
  isProcessing: boolean;
}

export function OutfitPage({ processedUrls, isProcessing }: OutfitPageProps) {
  const [outfitId, setOutfitId] = useState<OutfitId>('lsbd');
  const [angleIndex, setAngleIndex] = useState<number>(0);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const activeOutfit = OUTFITS[outfitId];

  // Keyboard arrow / WASD movement for moving the character freely
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const step = 22;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        setPosition((p) => ({ ...p, y: Math.max(-200, p.y - step) }));
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setPosition((p) => ({ ...p, y: Math.min(200, p.y + step) }));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        setPosition((p) => ({ ...p, x: Math.min(280, p.x + step) }));
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        setPosition((p) => ({ ...p, x: Math.max(-280, p.x - step) }));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOutfitSwitch = (nextOutfit: OutfitId) => {
    setOutfitId(nextOutfit);
    setAngleIndex(0);
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-[1200px] items-center px-4 pt-24 pb-12 sm:px-6 lg:px-8">
      <section className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Clean Background-Free Movable Character */}
        <div className="lg:col-span-7">
          <CharacterStage
            outfitId={outfitId}
            angles={activeOutfit.angles}
            angleIndex={angleIndex}
            processedUrls={processedUrls}
            isProcessing={isProcessing}
            position={position}
            onPositionChange={setPosition}
            onResetPosition={() => setPosition({ x: 0, y: 0 })}
          />
        </div>

        {/* Clean Essential Controls: L.S.B.D / I.A.A + Outfit Angles */}
        <div className="space-y-6 lg:col-span-5">
          <h1 className="text-3xl font-black text-white sm:text-4xl">الزي</h1>

          {/* Primary Outfit Buttons: L.S.B.D & I.A.A */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleOutfitSwitch('lsbd')}
              className={`flex cursor-pointer items-center justify-center gap-2 border px-5 py-4 transition-colors ${
                outfitId === 'lsbd'
                  ? 'border-[#c9a95c] bg-[#c9a95c] text-[#060b19]'
                  : 'border-[#c9a95c]/30 bg-[#0a1530] text-[#e9edf7] hover:border-[#c9a95c]/70 hover:bg-[#0e1d40]'
              }`}
            >
              <Shield className="h-4 w-4" />
              <span className="font-latin text-lg font-bold tracking-wider">L.S.B.D</span>
            </button>

            <button
              type="button"
              onClick={() => handleOutfitSwitch('iaa')}
              className={`flex cursor-pointer items-center justify-center gap-2 border px-5 py-4 transition-colors ${
                outfitId === 'iaa'
                  ? 'border-[#c9a95c] bg-[#c9a95c] text-[#060b19]'
                  : 'border-[#c9a95c]/30 bg-[#0a1530] text-[#e9edf7] hover:border-[#c9a95c]/70 hover:bg-[#0e1d40]'
              }`}
            >
              <Eye className="h-4 w-4" />
              <span className="font-latin text-lg font-bold tracking-wider">I.A.A</span>
            </button>
          </div>

          {/* Single Clean Angle Selector for Current Outfit */}
          <div
            className={`grid gap-2.5 ${
              activeOutfit.angles.length > 2 ? 'grid-cols-3 sm:grid-cols-5' : 'grid-cols-2'
            }`}
          >
            {activeOutfit.angles.map((angle, idx) => {
              const thumbSrc = processedUrls[angle.src] || angle.src;
              const isActive = idx === angleIndex;
              return (
                <button
                  key={angle.id}
                  type="button"
                  onClick={() => setAngleIndex(idx)}
                  className={`group flex cursor-pointer flex-col items-center border p-2 transition-colors ${
                    isActive
                      ? 'border-[#c9a95c] bg-[#13244e]'
                      : 'border-white/10 bg-[#0a1530] hover:border-[#c9a95c]/50'
                  }`}
                >
                  <div className="flex h-20 w-full items-center justify-center overflow-hidden">
                    <img
                      src={thumbSrc}
                      alt={angle.label}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-150 group-hover:scale-105"
                    />
                  </div>
                  <span
                    className={`mt-1.5 text-[11px] font-semibold whitespace-nowrap ${
                      isActive ? 'text-[#c9a95c]' : 'text-[#93a3c4]'
                    }`}
                  >
                    {angle.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
