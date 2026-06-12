"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import NoPermissionPage from "@/components/admin/NoPermissionPage";
import { useAdmin } from "@/components/admin/AdminContext";
import NotebookProjectDetail from "@/components/notebook/NotebookProjectDetail";
import NotebookFooterActions from "@/components/notebook/NotebookFooterActions";
import { api } from "@/lib/client-api";
import type { NotebookProject } from "@/types";

export default function NotebookProjectPage() {
  const params = useParams();
  const id = params.id as string;
  const { isAdmin, isReady } = useAdmin();
  const [project, setProject] = useState<NotebookProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.notebook
      .get(id)
      .then(setProject)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading || !isReady) {
    return (
      <div className="section-spacing">
        <div className="page-container max-w-3xl">
          <p className="font-inter text-sm text-brown-light">加载中...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="section-spacing">
        <div className="page-container max-w-3xl">
          <p className="font-inter text-sm text-brown-light">项目未找到</p>
          <Link href="/notebook" className="mt-4 inline-block text-sage">
            返回 Notebook
          </Link>
        </div>
      </div>
    );
  }

  const visibility = project.visibility ?? "public";

  if (!isAdmin && visibility === "private") {
    return (
      <NoPermissionPage
        message="此内容仅管理员可见"
        backHref="/notebook"
        backLabel="返回 Notebook"
      />
    );
  }

  return (
    <div className="section-spacing">
      <div className="page-container max-w-3xl">
        <Link
          href="/notebook"
          className="mb-8 inline-block font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-brown-gray"
        >
          ← 返回 Notebook
        </Link>
        <NotebookProjectDetail project={project} />
        <NotebookFooterActions projectId={project.id} />
      </div>
    </div>
  );
}
