import { useEffect, useState } from 'react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { DOSSIER_PAGES } from '../data/characterData';

interface DossierDrawerProps {
  open: boolean;
  onClose: () => void;
  avatarSrc: string;
}

export function DossierDrawer({ open, onClose, avatarSrc }: DossierDrawerProps) {
  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const page = DOSSIER_PAGES[pageIndex];

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-black/75 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="ملف المتقدم"
    >
      <aside
        className="relative flex h-full w-full max-w-2xl flex-col border-l border-[#f97316]/30 bg-gradient-to-b from-[#0e0e12] to-[#060608] text-[#f4f4f5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#f97316]/25 px-6 py-4">
          <div className="flex items-center gap-3 text-sm text-[#a1a1aa]">
            <span>{page.title}</span>
            <span aria-hidden="true">·</span>
            <span className="font-latin tabular-nums text-[#f97316]">
              IAA / 0{pageIndex + 1}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#f97316]/35 text-[#f4f4f5] transition-colors hover:bg-[#f97316]/15 focus-visible:outline-2 focus-visible:outline-[#f97316]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <div className="flex items-center gap-4 border-b border-[#f97316]/20 pb-6">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#f97316]/45 bg-[#050505]">
              <img
                src={avatarSrc}
                alt="مساعد بن عبدالله"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">{page.heading}</h2>
              <p className="mt-0.5 text-sm font-semibold text-[#f97316]">{page.subtitle}</p>
            </div>
          </div>

          {page.paragraphs && (
            <div className="mt-6 space-y-5">
              {page.paragraphs.map((item, idx) => (
                <div key={idx}>
                  {item.label && (
                    <h3 className="mb-1.5 text-base font-bold text-[#f97316]">{item.label}</h3>
                  )}
                  <p className="text-[15px] leading-relaxed text-[#d4d4d8]">{item.text}</p>
                </div>
              ))}
            </div>
          )}

          {page.info && (
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-[#f97316]/20 py-4 text-sm">
              {page.info.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="font-semibold text-[#f97316]">{item.label}:</span>
                  <span className="text-[#f4f4f5]">{item.value}</span>
                </div>
              ))}
            </div>
          )}

          {page.bars && (
            <div className="mt-6">
              <h3 className="mb-3 text-base font-bold text-[#f97316]">الصفات والقدرات</h3>
              <div className="space-y-3">
                {page.bars.map((bar) => (
                  <div key={bar.label}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span>{bar.label}</span>
                      <span className="font-latin tabular-nums text-[#a1a1aa]">
                        {bar.value}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#27272a]">
                      <div
                        className="h-full rounded-full bg-[#f97316]"
                        style={{ width: `${bar.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page.cards && (
            <div
              className={`mt-6 grid gap-px border border-[#f97316]/25 bg-[#f97316]/25 ${
                page.singleCol ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {page.cards.map((card, idx) => (
                <div
                  key={card.title}
                  className={`bg-[#0b0b0f] p-5 ${card.full ? 'sm:col-span-2' : ''}`}
                >
                  <span className="font-latin text-xl font-bold text-[#f97316]/80 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-1 text-lg font-bold text-white">{card.title}</h4>
                  {card.subtitle && (
                    <p className="mt-0.5 text-xs text-[#a1a1aa]">{card.subtitle}</p>
                  )}
                  <ul className="mt-3 space-y-1.5 text-sm text-[#d4d4d8]">
                    {card.items.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#f97316]" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#f97316]/25 px-6 py-4 text-sm text-[#a1a1aa]">
          <span className="font-latin tabular-nums">
            0{pageIndex + 1} / 0{DOSSIER_PAGES.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setPageIndex((prev) => (prev - 1 + DOSSIER_PAGES.length) % DOSSIER_PAGES.length)
              }
              className="flex cursor-pointer items-center gap-1.5 border border-[#f97316]/35 px-4 py-2 text-[#f4f4f5] transition-colors hover:bg-[#f97316]/15 whitespace-nowrap shrink-0"
            >
              <ChevronRight className="h-4 w-4" />
              <span>السابق</span>
            </button>
            <button
              type="button"
              onClick={() => setPageIndex((prev) => (prev + 1) % DOSSIER_PAGES.length)}
              className="flex cursor-pointer items-center gap-1.5 border border-[#f97316]/35 px-4 py-2 text-[#f4f4f5] transition-colors hover:bg-[#f97316]/15 whitespace-nowrap shrink-0"
            >
              <span>التالي</span>
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
