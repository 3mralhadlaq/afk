import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';

interface CreatorsDrawerProps {
  open: boolean;
  onClose: () => void;
}

const CREATOR_IMAGE_SRC = '/assets/aistudio/image_6e28c9ff.png';

const CREATOR_SLOTS = Array.from({ length: 30 }, (_, index) => {
  const num = String(index + 1).padStart(2, '0');
  if (index === 0) {
    return { id: 1, num, name: 'xmusaad', url: 'https://kick.com/xmusaad' };
  }
  if (index === 1) {
    return { id: 2, num, name: '3mr-kw', url: 'https://kick.com/3mr-kw' };
  }
  return { id: index + 1, num, name: null, url: null };
});

export function CreatorsDrawer({ open, onClose }: CreatorsDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="صناع المحتوى"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-4xl flex-col border-r border-[#f97316]/30 bg-[#0a0a0d] shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-[#f97316]/20 px-6 py-4">
          <h2 className="text-lg font-black text-white">صناع المحتوى</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#f97316]/35 text-[#f97316] transition-colors hover:bg-[#f97316] hover:text-[#050505]"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
            {CREATOR_SLOTS.map((slot) => {
              const cardInner = (
                <>
                  <div className="aspect-[336/412] w-full overflow-hidden bg-[#050505]">
                    <img
                      src={CREATOR_IMAGE_SRC}
                      alt={slot.name ? slot.name : `صانع محتوى ${slot.num}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-150 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div
                    className={`flex items-center justify-between gap-2 border-t px-3 py-2.5 ${
                      slot.name ? 'border-[#f97316]/30' : 'border-white/10'
                    }`}
                  >
                    {slot.name ? (
                      <span className="flex min-w-0 items-center gap-1.5">
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#f97316]" />
                        <span
                          dir="ltr"
                          className="font-latin truncate text-sm font-bold text-white group-hover:text-[#f97316]"
                        >
                          {slot.name}
                        </span>
                      </span>
                    ) : (
                      <div className="h-px w-8 bg-white/15" aria-hidden="true" />
                    )}
                    <span
                      className={`font-latin shrink-0 text-[11px] font-semibold tabular-nums ${
                        slot.name ? 'text-[#f97316]' : 'text-[#52525b]'
                      }`}
                    >
                      {slot.num}
                    </span>
                  </div>
                </>
              );

              if (slot.url && slot.name) {
                return (
                  <a
                    key={slot.id}
                    href={slot.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex cursor-pointer flex-col overflow-hidden border border-[#f97316]/55 bg-[#150e0a] transition-colors hover:border-[#f97316] hover:bg-[#1f130c]"
                  >
                    {cardInner}
                  </a>
                );
              }

              return (
                <div
                  key={slot.id}
                  className="flex flex-col overflow-hidden border border-white/10 bg-[#0d0d12]"
                >
                  {cardInner}
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}
