"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, X, CheckCircle2, ImagePlus, Loader2 } from "lucide-react";

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  presets?: { label: string; value: string }[];
  helperText?: string;
}

export function ImageUploader({
  label,
  value,
  onChange,
  presets,
  helperText = "Tap to pick a JPG or PNG picture from your computer or phone",
}: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success && data.url) {
        onChange(data.url);
      } else {
        alert(data.error || "Photo upload failed. Please try JPG or PNG under 20MB.");
      }
    } catch {
      alert("Network error while uploading photo.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-2.5 bg-cream-50/70 p-3.5 rounded-2xl border border-amber-200">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-extrabold text-warm-800 uppercase tracking-wide">
          {label}
        </label>
        {value && (
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Ready
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3.5">
        {/* Live Preview Thumbnail */}
        <div className="relative w-24 h-28 rounded-xl overflow-hidden border-2 border-white shadow bg-white shrink-0">
          {value ? (
            <Image src={value} alt={label} fill className="object-contain p-0.5" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-warm-300">
              <ImagePlus className="w-7 h-7" />
            </div>
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <label className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-saffron-600 hover:bg-saffron-700 text-white text-xs font-extrabold shadow-sm cursor-pointer transition-colors">
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Uploading Photo...</span>
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                <span>Upload Photo From Computer / Phone</span>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={isUploading}
              onChange={handleUpload}
            />
          </label>

          <p className="text-[11px] text-warm-500 font-medium">{helperText}</p>

          {presets && presets.length > 0 && (
            <select
              value={presets.some((p) => p.value === value) ? value : ""}
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
              className="w-full px-3 py-1.5 rounded-lg border border-warm-200 bg-white text-[11px] font-semibold text-warm-700 focus:outline-none focus:ring-2 focus:ring-saffron-400"
            >
              <option value="">-- Or pick from existing gallery --</option>
              {presets.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>
    </div>
  );
}

interface MultiImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
}

export function MultiImageUploader({ images, onChange }: MultiImageUploaderProps) {
  const [uploadingSlot, setUploadingSlot] = useState<number | null>(null);

  const pic1 = images[0] || "";
  const pic2 = images[1] || "";

  const handleSlotUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    slotIdx: 0 | 1
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingSlot(slotIdx);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success && data.url) {
        const next = [...images];
        next[slotIdx] = data.url;
        onChange(next.filter(Boolean));
      } else {
        alert(data.error || "Upload failed");
      }
    } catch {
      alert("Network error uploading photo.");
    } finally {
      setUploadingSlot(null);
    }
  };

  const removeSecondPic = () => {
    onChange(pic1 ? [pic1] : []);
  };

  return (
    <div className="space-y-3 bg-rose-50/50 p-4 rounded-2xl border border-rose-200">
      <div>
        <span className="text-xs font-extrabold text-warm-900 uppercase tracking-wide block">
          Moral Story Comic Pictures (Upload 1 or 2 Pictures!)
        </span>
        <span className="text-[11px] text-warm-600 font-medium">
          Your story can have 1 single comic card, or 2 pictures (Part 1 & Part 2) just like WhatsApp Status!
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Picture 1 */}
        <div className="bg-white rounded-xl p-3 border border-rose-200 flex flex-col items-center gap-2">
          <span className="text-[11px] font-extrabold text-rose-800">Picture 1 (Main Story) *</span>
          <div className="relative w-24 h-28 rounded-lg overflow-hidden border border-warm-200 bg-warm-50">
            {pic1 ? (
              <Image src={pic1} alt="Story picture 1" fill className="object-contain" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-warm-300">
                <ImagePlus className="w-6 h-6" />
              </div>
            )}
          </div>
          <label className="w-full py-2 px-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-extrabold text-center cursor-pointer flex items-center justify-center gap-1.5">
            {uploadingSlot === 0 ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>{pic1 ? "Change Pic 1" : "Upload Pic 1"}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploadingSlot !== null}
              onChange={(e) => handleSlotUpload(e, 0)}
            />
          </label>
        </div>

        {/* Picture 2 (Optional) */}
        <div className="bg-white rounded-xl p-3 border border-rose-200 flex flex-col items-center gap-2 relative">
          <span className="text-[11px] font-extrabold text-warm-600">Picture 2 (Optional)</span>
          {pic2 && (
            <button
              type="button"
              onClick={removeSecondPic}
              className="absolute top-2 right-2 p-1 rounded-full bg-red-100 text-red-700 hover:bg-red-200 cursor-pointer"
              aria-label="Remove picture 2"
              title="Remove picture 2"
            >
              <X className="w-3 h-3" />
            </button>
          )}
          <div className="relative w-24 h-28 rounded-lg overflow-hidden border border-warm-200 bg-warm-50">
            {pic2 ? (
              <Image src={pic2} alt="Story picture 2" fill className="object-contain" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-warm-300 text-[10px] text-center px-2 font-semibold">
                Optional 2nd picture
              </div>
            )}
          </div>
          <label className="w-full py-2 px-3 rounded-lg bg-warm-800 hover:bg-warm-900 text-white text-[11px] font-extrabold text-center cursor-pointer flex items-center justify-center gap-1.5">
            {uploadingSlot === 1 ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>{pic2 ? "Change Pic 2" : "Add Pic 2"}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploadingSlot !== null}
              onChange={(e) => handleSlotUpload(e, 1)}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
