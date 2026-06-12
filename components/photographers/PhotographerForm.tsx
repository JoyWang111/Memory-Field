"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import UploadZone from "@/components/ui/UploadZone";
import FormField from "@/components/ui/FormField";
import TagInput from "@/components/ui/TagInput";
import { Plus } from "lucide-react";
import { api } from "@/lib/client-api";
import type { Photographer } from "@/types";

interface PhotographerFormProps {
  initialData?: Photographer;
  photographerId?: string;
}

export default function PhotographerForm({
  initialData,
  photographerId,
}: PhotographerFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialData?.name || "");
  const [avatarUrls, setAvatarUrls] = useState<string[]>(
    initialData?.avatar ? [initialData.avatar] : []
  );
  const [styleTags, setStyleTags] = useState<string[]>(initialData?.styleTags || []);
  const [introduction, setIntroduction] = useState(initialData?.introduction || "");
  const [myUnderstanding, setMyUnderstanding] = useState(initialData?.myUnderstanding || "");
  const [learningPoints, setLearningPoints] = useState<string[]>(
    initialData?.learningPoints || []
  );
  const [newPoint, setNewPoint] = useState("");
  const [referenceUrls, setReferenceUrls] = useState<string[]>(
    initialData?.referenceImages || []
  );
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const addLearningPoint = () => {
    const trimmed = newPoint.trim();
    if (trimmed) {
      setLearningPoints([...learningPoints, trimmed]);
      setNewPoint("");
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      alert("请填写摄影师姓名");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name,
        avatar: avatarUrls[0],
        styleTags,
        introduction,
        myUnderstanding,
        learningPoints,
        referenceImages: referenceUrls,
      };

      if (photographerId) {
        await api.photographers.update(photographerId, payload);
      } else {
        await api.photographers.create(payload);
      }
      router.push("/photographers");
      router.refresh();
    } catch (err) {
      console.error(err);
      alert("保存失败");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!photographerId || !confirm("确定删除这位摄影师吗？")) return;
    setDeleting(true);
    try {
      await api.photographers.delete(photographerId);
      router.push("/photographers");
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
      <FormField label="Name">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="摄影师姓名"
          className="form-input font-cormorant text-3xl md:text-4xl"
        />
      </FormField>

      <UploadZone
        label="Avatar / Representative Work"
        hint="上传头像或代表作 · 正方形或 4:5 比例"
        aspectRatio="aspect-[4/5] max-w-xs"
        value={avatarUrls}
        onChange={setAvatarUrls}
      />

      <TagInput
        label="Style Tags"
        placeholder='如 "Color Street" "Abstract"'
        tags={styleTags}
        onChange={setStyleTags}
      />

      <FormField label="Introduction">
        <textarea
          value={introduction}
          onChange={(e) => setIntroduction(e.target.value)}
          rows={4}
          placeholder="基础介绍..."
          className="form-input resize-none font-inter font-light"
        />
      </FormField>

      <FormField label="My Understanding">
        <textarea
          value={myUnderstanding}
          onChange={(e) => setMyUnderstanding(e.target.value)}
          rows={5}
          placeholder="我对这位摄影师的理解..."
          className="form-input resize-none font-eb-garamond text-base italic"
        />
      </FormField>

      <div className="space-y-4">
        <p className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light">
          Learning Points
        </p>
        {learningPoints.length > 0 && (
          <ul className="space-y-2">
            {learningPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-3 font-inter text-sm text-brown-gray">
                <span className="text-sage">·</span>
                {point}
              </li>
            ))}
          </ul>
        )}
        <input
          type="text"
          value={newPoint}
          onChange={(e) => setNewPoint(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addLearningPoint())}
          placeholder="值得学习的特点..."
          className="form-input font-inter text-sm"
        />
        <button
          type="button"
          onClick={addLearningPoint}
          className="inline-flex items-center gap-2 font-inter text-xs uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-sage"
        >
          <Plus size={14} strokeWidth={1} />
          添加一条
        </button>
      </div>

      <UploadZone
        label="Reference Images"
        hint="上传代表作参考图（支持多张）"
        multiple
        value={referenceUrls}
        onChange={setReferenceUrls}
      />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="primary-button disabled:opacity-50"
        >
          {saving ? "保存中..." : "保存"}
        </button>
        {photographerId && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="font-inter text-xs uppercase tracking-[0.12em] text-terracotta hover:text-brown-gray disabled:opacity-50"
          >
            {deleting ? "删除中..." : "删除"}
          </button>
        )}
      </div>
    </form>
  );
}
