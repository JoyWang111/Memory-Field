"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import EmptyState from "@/components/ui/EmptyState";
import DrawerPanel from "@/components/ui/DrawerPanel";
import UploadZone from "@/components/ui/UploadZone";
import FormField from "@/components/ui/FormField";
import TagInput from "@/components/ui/TagInput";
import { Sparkles, Pencil, Trash2 } from "lucide-react";
import { api } from "@/lib/client-api";
import type { InspirationItem } from "@/types";

const categories = [
  "All",
  "Photography",
  "Cinema",
  "Art",
  "Design",
  "Observation",
] as const;

type Category = (typeof categories)[number];

const emptyForm = {
  title: "",
  imageUrls: [] as string[],
  category: "Photography" as InspirationItem["category"],
  tags: [] as string[],
  note: "",
};

export default function InspirationPage() {
  const [items, setItems] = useState<InspirationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadItems = () => {
    api.inspiration.list().then(setItems).catch(console.error).finally(() => setLoading(false));
  };

  useEffect(() => {
    loadItems();
  }, []);

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((i) => i.category === activeCategory);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDrawerOpen(true);
  };

  const openEdit = (item: InspirationItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      imageUrls: item.image ? [item.image] : [],
      category: item.category,
      tags: item.tags,
      note: item.note || "",
    });
    setDrawerOpen(true);
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      alert("请填写标题");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: form.title,
        image: form.imageUrls[0] || "",
        category: form.category,
        tags: form.tags,
        note: form.note,
      };

      if (editingId) {
        await api.inspiration.update(editingId, payload);
      } else {
        await api.inspiration.create(payload);
      }

      setDrawerOpen(false);
      setForm(emptyForm);
      setEditingId(null);
      loadItems();
    } catch (err) {
      console.error(err);
      alert("保存失败");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("确定删除这条灵感吗？")) return;
    try {
      await api.inspiration.delete(id);
      loadItems();
    } catch (err) {
      console.error(err);
      alert("删除失败");
    }
  };

  return (
    <>
      <div className="section-spacing">
        <div className="page-container">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <h1 className="page-title">Inspiration</h1>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex shrink-0 items-center border border-sage px-5 py-2.5 font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage transition-colors duration-300 hover:bg-sage hover:text-off-white"
            >
              + 添加灵感
            </button>
          </div>

          <nav className="mt-12 flex flex-wrap gap-6 border-b border-warm-beige pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`font-inter text-[0.78rem] uppercase tracking-[0.12em] transition-colors duration-300 ${
                  activeCategory === cat
                    ? "border-b border-sage pb-1 text-sage"
                    : "text-brown-light hover:text-brown-gray"
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          {loading ? (
            <p className="py-24 text-center font-inter text-sm text-brown-light">加载中...</p>
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={<Sparkles strokeWidth={1} />}
              title="开始收集让你心动的画面"
              description="摄影、电影、艺术、生活观察，都是创作的养分。"
              action={{ label: "+ 添加第一条灵感", onClick: openCreate }}
            />
          ) : (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <article key={item.id} className="group space-y-4">
                  <div className="relative aspect-[4/3] overflow-hidden bg-warm-beige/50">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover image-hover"
                        unoptimized
                      />
                    )}
                    <div className="absolute right-3 top-3 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="flex h-8 w-8 items-center justify-center bg-cream/90 text-brown-gray"
                        aria-label="编辑"
                      >
                        <Pencil size={14} strokeWidth={1} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="flex h-8 w-8 items-center justify-center bg-cream/90 text-terracotta"
                        aria-label="删除"
                      >
                        <Trash2 size={14} strokeWidth={1} />
                      </button>
                    </div>
                  </div>
                  <div>
                    <h2 className="font-cormorant text-xl text-brown-gray">{item.title}</h2>
                    <p className="mt-1 font-inter text-[0.65rem] uppercase tracking-[0.12em] text-sage">
                      {item.category}
                    </p>
                    {item.note && (
                      <p className="mt-2 line-clamp-2 font-eb-garamond text-sm italic text-brown-light">
                        {item.note}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <DrawerPanel
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editingId ? "编辑灵感" : "添加灵感"}
      >
        <div className="space-y-8">
          <UploadZone
            hint="拖拽或点击上传图片"
            value={form.imageUrls}
            onChange={(urls) => setForm({ ...form, imageUrls: urls })}
          />

          <FormField label="Title">
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="标题"
              className="form-input font-cormorant text-2xl"
            />
          </FormField>

          <div className="space-y-3">
            <p className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light">
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.slice(1).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    setForm({ ...form, category: cat as InspirationItem["category"] })
                  }
                  className={`px-3 py-1.5 font-inter text-xs uppercase tracking-[0.1em] transition-colors duration-300 ${
                    form.category === cat
                      ? "bg-sage text-off-white"
                      : "border border-warm-beige text-brown-light hover:border-sage"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <TagInput
            label="Tags"
            tags={form.tags}
            onChange={(tags) => setForm({ ...form, tags })}
          />

          <FormField label="Note">
            <textarea
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              rows={5}
              placeholder="记录你的感受与思考..."
              className="form-input resize-none font-eb-garamond text-base italic"
            />
          </FormField>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="primary-button w-full disabled:opacity-50"
          >
            {saving ? "保存中..." : "保存"}
          </button>
        </div>
      </DrawerPanel>
    </>
  );
}
