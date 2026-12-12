import React, { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CharacterAngle, OutfitId } from '../data/characterData';

interface CharacterStageProps {
  outfitId: OutfitId;
  angles: CharacterAngle[];
  angleIndex: number;
  processedUrls: Record<string, string>;
  isProcessing: boolean;
  position: { x: number; y: number };
  onPositionChange: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  onResetPosition: () => void;
}

export function CharacterStage({
  outfitId,
  angles,
  angleIndex,
  processedUrls,
  isProcessing,
  position,
  onPositionChange,
  onResetPosition
}: CharacterStageProps) {
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    posX: number;
    posY: number;
  } | null>(null);

  const currentAngle = angles[angleIndex] ?? angles[0];
  const activeSrc = processedUrls[currentAngle.src] || currentAngle.src;
  const hasMoved = Math.abs(position.x) > 2 || Math.abs(position.y) > 2;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-stage-control]')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      posX: position.x,
      posY: position.y
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.clientX;
    const dy = e.clientY - dragStartRef.current.clientY;
    onPositionChange({
      x: Math.max(-280, Math.min(280, dragStartRef.current.posX + dx)),
      y: Math.max(-200, Math.min(200, dragStartRef.current.posY + dy))
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative flex h-[560px] w-full items-center justify-center overflow-visible select-none sm:h-[640px] ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {hasMoved && (
        <button
          data-stage-control
          type="button"
          onClick={onResetPosition}
          className="absolute top-2 left-2 z-20 flex cursor-pointer items-center gap-1.5 border border-[#f97316]/35 bg-[#0d0d12]/90 px-3 py-1.5 text-xs font-semibold text-[#f97316] transition-colors hover:bg-[#f97316] hover:text-[#050505]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>إعادة</span>
        </button>
      )}

      <div
        className="flex h-full w-full items-center justify-center"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          transition: isDragging ? 'none' : 'transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1)'
        }}
      >
        {isProcessing ? (
          <div className="text-xs font-semibold text-[#f97316]">جاري تجهيز الشخصية...</div>
        ) : (
          <img
            src={activeSrc}
            alt={`${outfitId.toUpperCase()} - ${currentAngle.label}`}
            draggable={false}
            referrerPolicy="no-referrer"
            className="pointer-events-none max-h-[92%] max-w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
          />
        )}
      </div>
    </div>
  );
}
