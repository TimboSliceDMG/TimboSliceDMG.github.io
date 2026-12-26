import { useEffect } from 'react';
import { MEDIA_KIT_ITEMS } from '../../data/portfolio';

interface MediaKitModalProps {
  isOpen: boolean;
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function MediaKitModal({
  isOpen,
  activeIndex,
  onClose,
  onChangeIndex,
}: MediaKitModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + MEDIA_KIT_ITEMS.length) % MEDIA_KIT_ITEMS.length);
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % MEDIA_KIT_ITEMS.length);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const safeIndex = (activeIndex + MEDIA_KIT_ITEMS.length) % MEDIA_KIT_ITEMS.length;
  const item = MEDIA_KIT_ITEMS[safeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mk-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-4xl rounded-2xl border border-slate-700/80 bg-[#0d1324] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-800">
          <div>
            <h3 id="mk-modal-title" className="text-base font-bold text-white">
              {item.title}
            </h3>
            <p className="text-xs text-slate-400">{item.meta}</p>
          </div>
          <button
            type="button"
            aria-label="Close media kit viewer"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-sm transition-colors cursor-pointer"
          >
            X
          </button>
        </div>

        <div className="relative flex-1 bg-slate-950/90 flex items-center justify-center p-4 min-h-[300px] overflow-hidden">
          <img
            src={item.src}
            alt={item.title}
            className="max-h-[64vh] max-w-full object-contain rounded-lg border border-slate-800 shadow-xl"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-800 bg-[#0b1020]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onChangeIndex((safeIndex - 1 + MEDIA_KIT_ITEMS.length) % MEDIA_KIT_ITEMS.length)
              }
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
            >
              Prev
            </button>
            <span className="text-xs font-mono text-slate-400 px-1">
              {safeIndex + 1} / {MEDIA_KIT_ITEMS.length}
            </span>
            <button
              type="button"
              onClick={() => onChangeIndex((safeIndex + 1) % MEDIA_KIT_ITEMS.length)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
          <a
            href={item.src}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors"
          >
            Open Full PNG
          </a>
        </div>
      </div>
    </div>
  );
}
