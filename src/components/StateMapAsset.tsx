import React, { useRef } from 'react';
import { ImagePlus, Map, RotateCcw } from 'lucide-react';
import { STATE_MAP_IMAGES, STATE_MAP_SLOT_IDS } from '../data/stateMaps';
import { StateId } from '../types/archive';

interface StateMapAssetProps {
  stateId: StateId;
  stateName: string;
  resolvedSrc: string;
  hasOverride: boolean;
  isAdmin?: boolean;
  onUpload?: (slotId: string, file: File) => void;
  onClear?: (slotId: string) => void;
  aspectClass?: string;
  sizeClass?: string;
  paddingClass?: string;
  showUploadHint?: boolean;
}

/**
 * Renders the supplied state map image preserving its original geographical
 * proportions (object-contain on clean white canvas). Upload and replace
 * controls are hidden from public visitors and shown only to administrators.
 */
export const StateMapAsset: React.FC<StateMapAssetProps> = ({
  stateId,
  stateName,
  resolvedSrc,
  hasOverride,
  isAdmin = false,
  onUpload,
  onClear,
  aspectClass = 'aspect-[4/3]',
  sizeClass = '',
  paddingClass = 'p-6 sm:p-8',
  showUploadHint = true,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const slotId = STATE_MAP_SLOT_IDS[stateId];
  const staticSrc = STATE_MAP_IMAGES[stateId];
  const finalSrc = resolvedSrc || staticSrc;
  const hasMapImage = Boolean(finalSrc);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onUpload) onUpload(slotId, file);
    e.target.value = '';
  };

  return (
    <div
      className={`relative w-full ${aspectClass} ${sizeClass} bg-white flex items-center justify-center overflow-hidden ${paddingClass} group/map`}
    >
      {isAdmin && (
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          aria-label={`Upload original ${stateName} map silhouette`}
          onChange={handleFile}
        />
      )}

      {hasMapImage ? (
        <>
          <img
            src={finalSrc}
            alt={`${stateName} map`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain object-center select-none"
          />

          {isAdmin && (
            <div
              className="absolute top-3 right-3 flex items-center gap-1.5 opacity-0 group-hover/map:opacity-100 focus-within:opacity-100 transition-opacity"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
                aria-label={`Replace ${stateName} map`}
                title={`Replace ${stateName} map`}
                className="w-8 h-8 bg-white border border-[#D9DFE7] text-[#0B2246] flex items-center justify-center hover:bg-[#0B2246] hover:text-white transition-colors cursor-pointer"
              >
                <ImagePlus className="w-3.5 h-3.5" />
              </button>
              {hasOverride && onClear && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClear(slotId);
                  }}
                  aria-label={`Reset ${stateName} map`}
                  title="Reset map"
                  className="w-8 h-8 bg-white border border-[#D9DFE7] text-[#0B2246] flex items-center justify-center hover:bg-red-700 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="w-full h-full border border-[#E7ECF2] flex flex-col items-center justify-center p-4 text-center bg-[#FAFAFB]">
          <Map className="w-7 h-7 text-[#0B2246]/40 mb-2.5" strokeWidth={1.5} />
          <p className="text-xs font-medium text-[#0B2246]">{stateName} Map</p>
          {isAdmin && showUploadHint && (
            <>
              <p className="text-[11px] text-[#596578] mt-1 max-w-[200px] leading-snug">
                Original map file pending upload
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
                className="mt-3.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0B2246] text-white text-[11px] font-medium hover:bg-[#00843D] transition-colors cursor-pointer"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                <span>Upload Map</span>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};
