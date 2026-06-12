"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Upload, Loader2 } from "lucide-react";
import { api, uploadFiles } from "@/lib/client-api";

export default function HeroSection() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [hovering, setHovering] = useState(false);
  const [coverImage, setCoverImage] = useState<string | undefined>();
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    api.site.get().then((site) => setCoverImage(site.heroCoverImage)).catch(console.error);
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const [url] = await uploadFiles([file]);
      await api.site.update({ heroCoverImage: url });
      setCoverImage(url);
    } catch (err) {
      console.error(err);
      const message = err instanceof Error ? err.message : "上传失败，请重试";
      alert(message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-warm-beige">
      {coverImage && (
        <Image
          src={coverImage}
          alt="封面"
          fill
          className="object-cover"
          priority
          unoptimized
        />
      )}
      {coverImage && <div className="absolute inset-0 bg-brown-gray/30" />}

      <div className="page-container relative z-10 w-full pb-20 pt-32 md:pb-28">
        <h1 className={`hero-title ${coverImage ? "!text-off-white" : ""}`}>Joy Wang</h1>
        <div className={`mt-6 h-px w-16 ${coverImage ? "bg-off-white/60" : "bg-brown-light"}`} />
        <p
          className={`mt-6 max-w-lg font-eb-garamond text-lg italic md:text-xl ${
            coverImage ? "!text-off-white" : "text-brown-light"
          }`}
        >
          Notes on light, people, and time.
        </p>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          disabled={uploading}
          className={`mt-10 inline-flex items-center gap-2 border border-dashed px-5 py-2.5 font-inter text-xs transition-all duration-300 ${
            coverImage
              ? "border-off-white/60 !text-off-white hover:border-off-white"
              : "border-brown-light text-brown-light hover:border-solid hover:border-sage hover:text-sage"
          }`}
        >
          {uploading ? (
            <Loader2 size={14} strokeWidth={1} className="animate-spin" />
          ) : (
            hovering && <Upload size={14} strokeWidth={1} />
          )}
          {coverImage ? "更换封面图片" : "↑ 点击上传封面图片"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </section>
  );
}
