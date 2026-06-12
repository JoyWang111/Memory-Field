"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import SeriesDetail from "@/components/archive/SeriesDetail";
import { api } from "@/lib/client-api";
import type { PhotoSeries } from "@/types";

export default function SeriesDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [series, setSeries] = useState<PhotoSeries | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.series
      .get(id)
      .then(setSeries)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="section-spacing">
        <div className="page-container">
          <p className="font-inter text-sm text-brown-light">加载中...</p>
        </div>
      </div>
    );
  }

  if (!series) {
    return (
      <div className="section-spacing">
        <div className="page-container">
          <p className="font-inter text-sm text-brown-light">系列未找到</p>
          <Link
            href="/archive"
            className="mt-4 inline-block font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage transition-colors duration-300 hover:text-brown-gray"
          >
            返回 Archive
          </Link>
        </div>
      </div>
    );
  }

  return <SeriesDetail series={series} />;
}
