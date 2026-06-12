"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import UploadZone from "@/components/ui/UploadZone";
import FormField from "@/components/ui/FormField";
import { Plus } from "lucide-react";
import { api } from "@/lib/client-api";
import type { NotebookProject, PhotoSeries, ProgressEntry, Reference } from "@/types";

type ProjectStatus = NotebookProject["status"];

const statusLabels: Record<ProjectStatus, string> = {
  drafting: "构思中",
  "in-progress": "进行中",
  completed: "已完成",
};

interface NotebookProjectFormProps {
  initialData?: NotebookProject;
  projectId?: string;
}

export default function NotebookProjectForm({
  initialData,
  projectId,
}: NotebookProjectFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialData?.title || "");
  const [motivation, setMotivation] = useState(initialData?.motivation || "");
  const [observations, setObservations] = useState(initialData?.observations || "");
  const [references, setReferences] = useState<Reference[]>(initialData?.references || []);
  const [newRefUrl, setNewRefUrl] = useState("");
  const [newRefNote, setNewRefNote] = useState("");
  const [moodboard, setMoodboard] = useState<string[]>(initialData?.moodboard || []);
  const [shootingPlan, setShootingPlan] = useState<string[]>(initialData?.shootingPlan || []);
  const [newPlan, setNewPlan] = useState("");
  const [status, setStatus] = useState<ProjectStatus>(initialData?.status || "drafting");
  const [visibility, setVisibility] = useState<"public" | "private">(
    initialData?.visibility ?? "public"
  );
  const [progress, setProgress] = useState<ProgressEntry[]>(initialData?.progress || []);
  const [newProgressDate, setNewProgressDate] = useState("");
  const [newProgressNote, setNewProgressNote] = useState("");
  const [relatedSeries, setRelatedSeries] = useState<string[]>(
    initialData?.relatedSeries || []
  );
  const [allSeries, setAllSeries] = useState<PhotoSeries[]>([]);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    api.series.list().then(setAllSeries).catch(console.error);
  }, []);

  const addReference = () => {
    if (newRefUrl.trim()) {
      setReferences([
        ...references,
        { id: crypto.randomUUID(), url: newRefUrl, note: newRefNote },
      ]);
      setNewRefUrl("");
      setNewRefNote("");
    }
  };

  const addPlan = () => {
    const trimmed = newPlan.trim();
    if (trimmed) {
      setShootingPlan([...shootingPlan, trimmed]);
      setNewPlan("");
    }
  };

  const addProgress = () => {
    if (newProgressNote.trim()) {
      setProgress([
        ...progress,
        {
          id: crypto.randomUUID(),
          date: newProgressDate || new Date().toISOString().split("T")[0],
          note: newProgressNote,
        },
      ]);
      setNewProgressDate("");
      setNewProgressNote("");
    }
  };

  const buildPayload = (publishStatus: "draft" | "published") => ({
    title,
    motivation,
    observations,
    references,
    moodboard,
    shootingPlan,
    status,
    visibility,
    progress,
    relatedSeries,
    publishStatus,
  });

  const handleSubmit = async (publishStatus: "draft" | "published") => {
    if (!title.trim()) {
      alert("请填写项目名称");
      return;
    }

    setSaving(true);
    try {
      if (projectId) {
        await api.notebook.update(projectId, buildPayload(publishStatus));
      } else {
        await api.notebook.create(buildPayload(publishStatus));
      }
      router.push("/notebook");
      router.refresh();
    } catch (err) {
      console.error(err);
      alert("保存失败");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!projectId || !confirm("确定删除这个项目吗？")) return;
    setDeleting(true);
    try {
      await api.notebook.delete(projectId);
      router.push("/notebook");
      router.refresh();
    } catch (err) {
      console.error(err);
      alert("删除失败");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-20">
      <section className="space-y-10">
        <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
          基础信息
        </h2>
        <FormField label="Project Title">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="项目名称"
            className="form-input font-cormorant text-3xl md:text-4xl"
          />
        </FormField>
        <FormField label="Motivation">
          <textarea
            value={motivation}
            onChange={(e) => setMotivation(e.target.value)}
            rows={4}
            placeholder="为什么想做这个项目？"
            className="form-input resize-none font-inter font-light"
          />
        </FormField>
      </section>

      <section className="space-y-6">
        <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
          可见性设置
        </h2>
        <FormField label="Visibility">
          <div className="flex flex-wrap gap-2">
            {(["public", "private"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setVisibility(option)}
                className={`border px-4 py-2 font-inter text-xs uppercase tracking-[0.1em] transition-colors duration-300 ${
                  visibility === option
                    ? "border-brown-light bg-sage-light text-brown-gray"
                    : "border-brown-light text-brown-light hover:bg-sage-light/50"
                }`}
              >
                {option === "public" ? "Public" : "Private"}
              </button>
            ))}
          </div>
        </FormField>
      </section>

      <section className="space-y-6">
        <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
          观察与洞察
        </h2>
        <textarea
          value={observations}
          onChange={(e) => setObservations(e.target.value)}
          rows={8}
          placeholder="记录你的观察与思考..."
          className="form-input resize-none font-eb-garamond text-base italic leading-loose"
        />
      </section>

      <section className="space-y-6">
        <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
          参考资料
        </h2>
        {references.map((ref) => (
          <div key={ref.id} className="border-b border-warm-beige pb-3">
            <p className="font-inter text-sm text-brown-gray">{ref.url}</p>
            {ref.note && (
              <p className="mt-1 font-inter text-xs text-brown-light">{ref.note}</p>
            )}
          </div>
        ))}
        <div className="space-y-3">
          <input
            type="url"
            value={newRefUrl}
            onChange={(e) => setNewRefUrl(e.target.value)}
            placeholder="链接 URL"
            className="form-input font-inter text-sm"
          />
          <input
            type="text"
            value={newRefNote}
            onChange={(e) => setNewRefNote(e.target.value)}
            placeholder="备注"
            className="form-input font-inter text-sm"
          />
        </div>
        <button
          type="button"
          onClick={addReference}
          className="inline-flex items-center gap-2 font-inter text-xs uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-sage"
        >
          <Plus size={14} strokeWidth={1} />
          添加参考
        </button>
      </section>

      <section className="space-y-6">
        <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
          Moodboard
        </h2>
        <UploadZone
          hint="上传 Moodboard 图片（支持多张）"
          multiple
          value={moodboard}
          onChange={setMoodboard}
        />
      </section>

      <section className="space-y-6">
        <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
          拍摄计划
        </h2>
        {shootingPlan.length > 0 && (
          <ul className="space-y-2">
            {shootingPlan.map((plan, i) => (
              <li key={i} className="flex items-start gap-3 font-inter text-sm text-brown-gray">
                <span className="text-sage">{i + 1}.</span>
                {plan}
              </li>
            ))}
          </ul>
        )}
        <input
          type="text"
          value={newPlan}
          onChange={(e) => setNewPlan(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addPlan())}
          placeholder="拍摄计划条目..."
          className="form-input font-inter text-sm"
        />
        <button
          type="button"
          onClick={addPlan}
          className="inline-flex items-center gap-2 font-inter text-xs uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-sage"
        >
          <Plus size={14} strokeWidth={1} />
          添加计划
        </button>
      </section>

      <section className="space-y-8">
        <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
          进度
        </h2>
        <div className="flex flex-wrap gap-3">
          {(Object.keys(statusLabels) as ProjectStatus[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`px-4 py-2 font-inter text-xs uppercase tracking-[0.1em] transition-colors duration-300 ${
                status === s
                  ? "bg-sage text-off-white"
                  : "border border-warm-beige text-brown-light hover:border-sage"
              }`}
            >
              {statusLabels[s]}
            </button>
          ))}
        </div>

        {progress.length > 0 && (
          <div className="space-y-4 border-l border-warm-beige pl-6">
            {progress.map((entry) => (
              <div key={entry.id}>
                <p className="font-inter text-xs uppercase tracking-[0.1em] text-brown-light">
                  {entry.date}
                </p>
                <p className="mt-1 font-inter text-sm text-brown-gray">{entry.note}</p>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-3">
          <input
            type="date"
            value={newProgressDate}
            onChange={(e) => setNewProgressDate(e.target.value)}
            className="form-input max-w-xs font-inter text-sm"
          />
          <textarea
            value={newProgressNote}
            onChange={(e) => setNewProgressNote(e.target.value)}
            rows={2}
            placeholder="进展记录..."
            className="form-input resize-none font-inter text-sm"
          />
        </div>
        <button
          type="button"
          onClick={addProgress}
          className="inline-flex items-center gap-2 font-inter text-xs uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-sage"
        >
          <Plus size={14} strokeWidth={1} />
          记录进展
        </button>
      </section>

      <section className="space-y-4">
        <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
          关联作品
        </h2>
        {allSeries.length === 0 ? (
          <p className="font-inter text-sm text-brown-light">暂无关联系列，请先在 Archive 创建</p>
        ) : (
          <div className="space-y-2">
            {allSeries.map((s) => (
              <label key={s.id} className="flex items-center gap-3 font-inter text-sm text-brown-gray">
                <input
                  type="checkbox"
                  checked={relatedSeries.includes(s.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setRelatedSeries([...relatedSeries, s.id]);
                    } else {
                      setRelatedSeries(relatedSeries.filter((id) => id !== s.id));
                    }
                  }}
                  className="accent-sage"
                />
                {s.title}
              </label>
            ))}
          </div>
        )}
      </section>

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
          {saving ? "发布中..." : "发布项目"}
        </button>
        {projectId && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="ml-auto font-inter text-xs uppercase tracking-[0.12em] text-terracotta hover:text-brown-gray disabled:opacity-50"
          >
            {deleting ? "删除中..." : "删除项目"}
          </button>
        )}
      </div>
    </form>
  );
}
