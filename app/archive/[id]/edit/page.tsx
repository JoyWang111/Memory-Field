"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import NoPermissionPage from "@/components/admin/NoPermissionPage";
import { useAdmin } from "@/components/admin/AdminContext";
import SeriesForm from "@/components/archive/SeriesForm";
import { api } from "@/lib/client-api";
import type { PhotoSeries } from "@/types";

export default function EditSeriesPage() {
  const params = useParams();
  const id = params.id as string;
  const { isAdmin, isReady } = useAdmin();
  const [series, setSeries] = useState<PhotoSeries | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isReady || !isAdmin) {
      setLoading(false);
      return;
    }

    setLoading(true);
    api.series
      .get(id)
      .then(setSeries)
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
    return <NoPermissionPage />;
  }

  if (!series) {
    return (
      <div className="section-spacing">
        <div className="page-container max-w-3xl">
          <p className="font-inter text-sm text-brown-light">系列未找到</p>
          <Link href="/archive" className="mt-4 inline-block text-sage">
            返回 Archive
          </Link>
        </div>
      </div>
    );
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
        <h1 className="page-title mb-16">编辑系列</h1>
        <SeriesForm initialData={series} seriesId={id} />
      </div>
    </div>
  );
}
