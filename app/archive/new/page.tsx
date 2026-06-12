"use client";

import Link from "next/link";
import NoPermissionPage from "@/components/admin/NoPermissionPage";
import { useAdmin } from "@/components/admin/AdminContext";
import SeriesForm from "@/components/archive/SeriesForm";

export default function NewSeriesPage() {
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
    return <NoPermissionPage />;
  }

  return (
    <div className="section-spacing">
      <div className="page-container max-w-3xl">
        <Link
          href="/archive"
          className="mb-8 inline-block font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-brown-gray"
        >
          ← 返回 Archive
        </Link>
        <h1 className="page-title mb-16">创建新系列</h1>
        <SeriesForm />
      </div>
    </div>
  );
}
