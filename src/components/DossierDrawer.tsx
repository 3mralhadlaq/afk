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
      className="fixed inset-0 z-50 flex justify-start bg-black/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="ملف المتقدم"
    >
      <aside
        className="relative flex h-full w-full max-w-2xl flex-col border-l border-[#c9a95c]/30 bg-gradient-to-b from-[#0c1a3a] to-[#08112a] text-[#e9edf7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#c9a95c]/25 px-6 py-4">
          <div className="flex items-center gap-3 text-sm text-[#93a3c4]">
            <span>{page.title}</span>
            <span aria-hidden="true">·</span>
            <span className="font-latin tabular-nums text-[#c9a95c]">
              IAA / 0{pageIndex + 1}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-10 w-10 items-center justify-center border border-[#c9a95c]/35 text-[#e9edf7] transition-colors hover:bg-[#c9a95c]/15 focus-visible:outline-2 focus-visible:outline-[#c9a95c]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <div className="flex items-center gap-4 border-b border-[#c9a95c]/20 pb-6">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#c9a95c]/40 bg-[#060b19]">
              <img
                src={avatarSrc}
                alt="مساعد بن عبدالله"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">{page.heading}</h2>
              <p className="mt-0.5 text-sm font-semibold text-[#c9a95c]">{page.subtitle}</p>
            </div>
          </div>

          {page.paragraphs && (
            <div className="mt-6 space-y-5">
              {page.paragraphs.map((item, idx) => (
                <div key={idx}>
                  {item.label && (
                    <h3 className="mb-1.5 text-base font-bold text-[#c9a95c]">{item.label}</h3>
                  )}
                  <p className="text-[15px] leading-relaxed text-[#c3cde3]">{item.text}</p>
                </div>
              ))}
            </div>
          )}

          {page.info && (
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-[#c9a95c]/20 py-4 text-sm">
              {page.info.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="font-semibold text-[#c9a95c]">{item.label}:</span>
                  <span className="text-[#e9edf7]">{item.value}</span>
                </div>
              ))}
            </div>
          )}

          {page.bars && (
            <div className="mt-6">
              <h3 className="mb-3 text-base font-bold text-[#c9a95c]">الصفات والقدرات</h3>
              <div className="space-y-3">
                {page.bars.map((bar) => (
                  <div key={bar.label}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span>{bar.label}</span>
                      <span className="font-latin tabular-nums text-[#93a3c4]">
                        {bar.value}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#26324f]">
                      <div
                        className="h-full rounded-full bg-[#c9a95c]"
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
              className={`mt-6 grid gap-px border border-[#c9a95c]/25 bg-[#c9a95c]/25 ${
                page.singleCol ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {page.cards.map((card, idx) => (
                <div
                  key={card.title}
                  className={`bg-[#0a1530] p-5 ${card.full ? 'sm:col-span-2' : ''}`}
                >
                  <span className="font-latin text-xl font-bold text-[#c9a95c]/75 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-1 text-lg font-bold text-white">{card.title}</h4>
                  {card.subtitle && (
                    <p className="mt-0.5 text-xs text-[#93a3c4]">{card.subtitle}</p>
                  )}
                  <ul className="mt-3 space-y-1.5 text-sm text-[#b9c5df]">
                    {card.items.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#c9a95c]" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#c9a95c]/25 px-6 py-4 text-sm text-[#93a3c4]">
          <span className="font-latin tabular-nums">
            0{pageIndex + 1} / 0{DOSSIER_PAGES.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setPageIndex((prev) => (prev - 1 + DOSSIER_PAGES.length) % DOSSIER_PAGES.length)
              }
              className="flex items-center gap-1.5 border border-[#c9a95c]/30 px-4 py-2 text-[#e9edf7] transition-colors hover:bg-[#c9a95c]/15 whitespace-nowrap shrink-0"
            >
              <ChevronRight className="h-4 w-4" />
              <span>السابق</span>
            </button>
            <button
              type="button"
              onClick={() => setPageIndex((prev) => (prev + 1) % DOSSIER_PAGES.length)}
              className="flex items-center gap-1.5 border border-[#c9a95c]/30 px-4 py-2 text-[#e9edf7] transition-colors hover:bg-[#c9a95c]/15 whitespace-nowrap shrink-0"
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
