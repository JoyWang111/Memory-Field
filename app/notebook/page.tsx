"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import EmptyState from "@/components/ui/EmptyState";
import AdminOnly from "@/components/admin/AdminOnly";
import { useAdmin } from "@/components/admin/AdminContext";
import VisibilityBadge from "@/components/notebook/VisibilityBadge";
import { BookOpen } from "lucide-react";
import { api } from "@/lib/client-api";
import type { NotebookProject } from "@/types";

const statusLabels: Record<NotebookProject["status"], string> = {
  drafting: "构思中",
  "in-progress": "进行中",
  completed: "已完成",
};

export default function NotebookPage() {
  const { isAdmin } = useAdmin();
  const [items, setItems] = useState<NotebookProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.notebook.list().then(setItems).catch(console.error).finally(() => setLoading(false));
  }, []);

  const visibleItems = useMemo(
    () =>
      items.filter((item) =>
        isAdmin ? true : (item.visibility ?? "public") === "public"
      ),
    [items, isAdmin]
  );

  return (
    <div className="section-spacing">
      <div className="page-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="page-title">Notebook</h1>
            <p className="mt-3 font-eb-garamond text-lg italic text-brown-light">
              项目策划与思考
            </p>
          </div>
          <AdminOnly>
            <Link
              href="/notebook/new"
              className="inline-flex shrink-0 items-center border border-sage px-5 py-2.5 font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage transition-colors duration-300 hover:bg-sage hover:text-off-white"
            >
              + 新建项目
            </Link>
          </AdminOnly>
        </div>

        {loading ? (
          <p className="py-24 text-center font-inter text-sm text-brown-light">加载中...</p>
        ) : visibleItems.length === 0 ? (
          <EmptyState
            icon={<BookOpen strokeWidth={1} />}
            title={
              isAdmin
                ? "在这里记录创作项目从想法到落地的完整过程"
                : items.length > 0
                  ? "创作项目策划记录即将呈现"
                  : "创作笔记与项目策划将在这里呈现"
            }
            action={
              isAdmin
                ? { label: "+ 开始第一个项目", href: "/notebook/new" }
                : undefined
            }
          />
        ) : (
          <div className="mt-12 space-y-6">
            {visibleItems.map((item) => (
              <Link
                key={item.id}
                href={`/notebook/${item.id}`}
                className="group relative block border-b border-warm-beige py-6 pr-16 transition-colors hover:border-sage"
              >
                {isAdmin && (item.visibility ?? "public") === "private" && (
                  <VisibilityBadge />
                )}
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="font-cormorant text-2xl text-brown-gray group-hover:text-sage">
                    {item.title}
                  </h2>
                  <div className="flex items-center gap-3">
                    {item.publishStatus === "draft" && (
                      <span className="font-inter text-[0.65rem] uppercase tracking-wider text-brown-light">
                        草稿
                      </span>
                    )}
                    <span className="font-inter text-xs text-sage">
                      {statusLabels[item.status]}
                    </span>
                  </div>
                </div>
                {item.motivation && (
                  <p className="mt-2 line-clamp-2 font-eb-garamond text-sm italic text-brown-light">
                    {item.motivation}
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
