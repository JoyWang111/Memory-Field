"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { Upload, X, Loader2 } from "lucide-react";
import { uploadFiles } from "@/lib/client-api";

interface UploadZoneProps {
  label?: string;
  hint?: string;
  multiple?: boolean;
  aspectRatio?: string;
  value?: string[];
  onChange?: (urls: string[]) => void;
}

export default function UploadZone({
  label,
  hint = "点击或拖拽上传",
  multiple = false,
  aspectRatio,
  value = [],
  onChange,
}: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;

      const fileArray = multiple ? Array.from(files) : [files[0]];
      setUploading(true);
      try {
        const urls = await uploadFiles(fileArray);
        const next = multiple ? [...value, ...urls] : urls.slice(0, 1);
        onChange?.(next);
      } catch (err) {
        console.error(err);
        const message = err instanceof Error ? err.message : "上传失败，请重试";
        alert(message);
      } finally {
        setUploading(false);
      }
    },
    [multiple, onChange, value]
  );

  const removeUrl = (url: string) => {
    onChange?.(value.filter((u) => u !== url));
  };

  return (
    <div className="space-y-4">
      {label && (
        <p className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light">
          {label}
        </p>
      )}

      <div
        role="button"
        tabIndex={0}
        onClick={() => !uploading && inputRef.current?.click()}
        onKeyDown={(e) => e.key === "Enter" && !uploading && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center border-[1.5px] border-dashed px-6 py-12 transition-all duration-300 ${
          isDragging
            ? "border-sage border-solid bg-sage-light/30"
            : "border-[#D9D2C4] bg-warm-beige/50 hover:border-solid hover:border-sage hover:bg-warm-beige/70"
        } ${aspectRatio ? aspectRatio : "min-h-[200px]"} ${uploading ? "pointer-events-none opacity-60" : ""}`}
      >
        {uploading ? (
          <Loader2 size={24} strokeWidth={1} className="mb-3 animate-spin text-sage" />
        ) : (
          <Upload size={24} strokeWidth={1} className="mb-3 text-brown-light" />
        )}
        <p className="font-inter text-sm text-brown-light">
          {uploading ? "上传中..." : hint}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple={multiple}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {value.length > 0 && (
        <div
          className={`grid gap-4 ${multiple ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4" : "grid-cols-1 max-w-xs"}`}
        >
          {value.map((url) => (
            <div key={url} className="group relative aspect-square overflow-hidden rounded-sm">
              <Image src={url} alt="" fill className="object-cover" unoptimized />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeUrl(url);
                }}
                className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center bg-cream/90 text-brown-gray opacity-0 transition-opacity group-hover:opacity-100"
                aria-label="删除图片"
              >
                <X size={14} strokeWidth={1.5} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
