"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import UploadZone from "@/components/ui/UploadZone";
import FormField from "@/components/ui/FormField";
import { api } from "@/lib/client-api";
import type { Photo, PhotoSeries } from "@/types";

interface SeriesFormProps {
  initialData?: PhotoSeries;
  seriesId?: string;
}

function randomId() {
  return crypto.randomUUID();
}

export default function SeriesForm({ initialData, seriesId }: SeriesFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [coverUrls, setCoverUrls] = useState<string[]>(
    initialData?.coverImage ? [initialData.coverImage] : []
  );
  const [photos, setPhotos] = useState<Photo[]>(initialData?.photos || []);
  const [editingPhoto, setEditingPhoto] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handlePhotosUpload = (urls: string[]) => {
    const existing = new Set(photos.map((p) => p.src));
    const newPhotos: Photo[] = urls
      .filter((src) => !existing.has(src))
      .map((src) => ({
        id: randomId(),
        src,
        title: "",
        caption: "",
      }));
    if (newPhotos.length > 0) {
      setPhotos((prev) => [...prev, ...newPhotos]);
    }
  };

  const updatePhoto = (id: string, field: "title" | "caption", value: string) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
    if (editingPhoto === id) setEditingPhoto(null);
  };

  const buildPayload = (status: "draft" | "published") => ({
    title,
    coverImage: coverUrls[0],
    description,
    photos,
    year: initialData?.year || new Date().getFullYear().toString(),
    featured: initialData?.featured ?? photos.length > 0,
    likes: initialData?.likes ?? 0,
    views: initialData?.views ?? 0,
    status,
  });

  const handleSubmit = async (status: "draft" | "published") => {
    if (!title.trim()) {
      alert("请填写系列标题");
      return;
    }

    setSaving(true);
    try {
      if (seriesId) {
        await api.series.update(seriesId, buildPayload(status));
      } else {
        await api.series.create(buildPayload(status));
      }
      router.push("/archive");
      router.refresh();
    } catch (err) {
      console.error(err);
      alert("保存失败，请重试");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!seriesId || !confirm("确定删除这个系列吗？")) return;
    setDeleting(true);
    try {
      await api.series.delete(seriesId);
      router.push("/archive");
      router.refresh();
    } catch (err) {
      console.error(err);
      alert("删除失败");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-16">
      <UploadZone
        label="Cover Image"
        hint="点击或拖拽上传封面图 · 建议比例 3:2 或 4:5"
        aspectRatio="aspect-[3/2] max-h-[400px]"
        value={coverUrls}
        onChange={setCoverUrls}
      />

      <FormField label="Series Title">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="系列标题"
          className="form-input font-cormorant text-3xl md:text-4xl"
        />
      </FormField>

      <FormField label="Description">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          placeholder="系列简介..."
          className="form-input resize-none font-inter font-light"
        />
      </FormField>

      <div className="space-y-6">
        <p className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light">
          Photographs
        </p>
        <UploadZone
          hint="点击或拖拽上传照片（支持多张）"
          multiple
          onChange={handlePhotosUpload}
        />

        {photos.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <div key={photo.id} className="space-y-3">
                <div
                  className="group relative aspect-square cursor-pointer overflow-hidden"
                  onClick={() =>
                    setEditingPhoto(editingPhoto === photo.id ? null : photo.id)
                  }
                >
                  <Image
                    src={photo.src}
                    alt={photo.title || "照片"}
                    fill
                    className="object-cover image-hover"
                    unoptimized
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removePhoto(photo.id);
                    }}
                    className="absolute right-2 top-2 bg-cream/90 px-2 py-1 font-inter text-xs text-brown-gray opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    删除
                  </button>
                </div>
                {editingPhoto === photo.id && (
                  <div className="space-y-3 border border-warm-beige p-4">
                    <input
                      type="text"
                      value={photo.title || ""}
                      onChange={(e) => updatePhoto(photo.id, "title", e.target.value)}
                      placeholder="照片标题"
                      className="form-input font-cormorant text-lg"
                    />
                    <textarea
                      value={photo.caption || ""}
                      onChange={(e) => updatePhoto(photo.id, "caption", e.target.value)}
                      placeholder="说明文字"
                      rows={2}
                      className="form-input resize-none font-inter text-sm"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-8">
        <button
          type="button"
          onClick={() => handleSubmit("draft")}
          disabled={saving}
          className="ghost-button disabled:opacity-50"
        >
          {saving ? "保存中..." : "保存草稿"}
        </button>
        <button
          type="button"
          onClick={() => handleSubmit("published")}
          disabled={saving}
          className="primary-button disabled:opacity-50"
        >
          {saving ? "发布中..." : "发布系列"}
        </button>
        {seriesId && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="ml-auto font-inter text-xs uppercase tracking-[0.12em] text-terracotta transition-colors hover:text-brown-gray disabled:opacity-50"
          >
            {deleting ? "删除中..." : "删除系列"}
          </button>
        )}
      </div>
    </form>
  );
}
