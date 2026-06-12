"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import NoPermissionPage from "@/components/admin/NoPermissionPage";
import { useAdmin } from "@/components/admin/AdminContext";
import NotebookProjectForm from "@/components/notebook/NotebookProjectForm";
import { api } from "@/lib/client-api";
import type { NotebookProject } from "@/types";

export default function EditNotebookProjectPage() {
  const params = useParams();
  const id = params.id as string;
  const { isAdmin, isReady } = useAdmin();
  const [project, setProject] = useState<NotebookProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isReady || !isAdmin) {
      setLoading(false);
      return;
    }

    setLoading(true);
    api.notebook
      .get(id)
      .then(setProject)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id, isReady, isAdmin]);

  if (!isReady || loading) {
    return (
      <div className="section-spacing">
        <div className="page-container max-w-3xl">
          <p className="font-inter text-sm text-brown-light">加载中...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return <NoPermissionPage backHref="/notebook" backLabel="返回 Notebook" />;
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

  return (
    <div className="section-spacing">
      <div className="page-container max-w-3xl">
        <Link
          href={`/notebook/${id}`}
          className="mb-8 inline-block font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-brown-gray"
        >
          ← 返回项目详情
        </Link>
        <h1 className="page-title mb-16">编辑项目</h1>
        <NotebookProjectForm initialData={project} projectId={id} />
      </div>
    </div>
  );
}
