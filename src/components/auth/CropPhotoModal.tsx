"use client";

import { Image as ImageIcon, AlertTriangle } from "lucide-react";
import React, { useState } from "react";

interface CropPhotoModalProps {
  imageUrl: string;
  simulateFailure?: boolean;
  onCancel: () => void;
  onSave: (croppedDataUrl: string) => void;
  onRetry?: () => void;
}

export function CropPhotoModal({
  imageUrl,
  simulateFailure = false,
  onCancel,
  onSave,
  onRetry,
}: CropPhotoModalProps) {
  const [zoom, setZoom] = useState(1.15);
  const [failed, setFailed] = useState(simulateFailure);

  const handleSave = () => {
    const canvas = document.createElement("canvas");
    const size = 320;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onSave(imageUrl);
      return;
    }

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const minSide = Math.min(img.width, img.height);
      const cropSide = minSide / zoom;
      const sx = (img.width - cropSide) / 2;
      const sy = (img.height - cropSide) / 2;
      ctx.drawImage(img, sx, sy, cropSide, cropSide, 0, 0, size, size);
      try {
        onSave(canvas.toDataURL("image/jpeg", 0.9));
      } catch {
        onSave(imageUrl);
      }
    };
    img.onerror = () => {
      setFailed(true);
    };
    img.src = imageUrl;
  };

  if (failed) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px] animate-fade-in">
        <div className="w-full max-w-[440px] rounded-[18px] bg-white p-7 shadow-[0_8px_24px_rgba(0,0,0,0.20)] animate-modal-in">
          <h3 className="text-[20px] font-semibold text-[#353241]">
            Upload failed
          </h3>
          <p className="mt-1 text-[14px] text-[#6B7280]">
            Check your connection and try again.
          </p>

          <div className="mt-5 flex h-[220px] flex-col items-center justify-center rounded-[12px] border border-[#E4E4E7] bg-[#F4F4F5] text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#DB332E] shadow-xs">
              <AlertTriangle className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <p className="mt-3 text-[14px] font-medium text-[#353241]">
              Upload failed
            </p>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="h-11 rounded-[8px] px-4 text-[14px] font-medium text-[#353241] transition-colors hover:bg-[#F4F4F5]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setFailed(false);
                onRetry?.();
              }}
              className="h-11 rounded-[8px] bg-[#18171D] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#2a2933]"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px] animate-fade-in">
      <div className="w-full max-w-[440px] rounded-[18px] bg-white p-7 shadow-[0_8px_24px_rgba(0,0,0,0.20)] animate-modal-in">
        <h3 className="text-[20px] font-semibold text-[#353241]">
          Crop your photo
        </h3>
        <p className="mt-1 text-[13px] text-[#6B7280]">
          For best results, use a PNG or JPG image at least 300 × 300px.
        </p>

        <div className="relative mt-5 aspect-square w-full overflow-hidden rounded-[12px] bg-[#18171D]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt="Crop preview"
            style={{ transform: `scale(${zoom})` }}
            className="h-full w-full object-cover transition-transform duration-100"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-[78%] w-[78%] rounded-full border-2 border-white shadow-[0_0_0_9999px_rgba(24,23,29,0.52)]" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <ImageIcon className="h-4 w-4 shrink-0 text-[#71717A]" strokeWidth={1.75} />
          <input
            type="range"
            min={1}
            max={2.4}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            aria-label="Zoom photo"
            className="h-1.5 w-full cursor-pointer accent-[#18171D]"
          />
          <ImageIcon className="h-5 w-5 shrink-0 text-[#18171D]" strokeWidth={1.75} />
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="h-11 rounded-[8px] px-4 text-[14px] font-medium text-[#353241] transition-colors hover:bg-[#F4F4F5]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="h-11 rounded-[8px] bg-[#18171D] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#2a2933]"
          >
            Save Photo
          </button>
        </div>
      </div>
    </div>
  );
}
