"use client";

import Link from "next/link";
import NoPermissionPage from "@/components/admin/NoPermissionPage";
import { useAdmin } from "@/components/admin/AdminContext";
import NotebookProjectForm from "@/components/notebook/NotebookProjectForm";

export default function NewNotebookProjectPage() {
  const { isAdmin, isReady } = useAdmin();

  if (!isReady) {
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

  return (
    <div className="section-spacing">
      <div className="page-container max-w-3xl">
        <Link
          href="/notebook"
          className="mb-8 inline-block font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-brown-gray"
        >
          ← 返回 Notebook
        </Link>
        <h1 className="page-title mb-16">新建项目</h1>
        <NotebookProjectForm />
      </div>
    </div>
  );
}
