"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import LikeButton from "@/components/archive/LikeButton";
import ViewCounter from "@/components/archive/ViewCounter";
import EmptyState from "@/components/ui/EmptyState";
import AdminOnly from "@/components/admin/AdminOnly";
import { useAdmin } from "@/components/admin/AdminContext";
import { Camera } from "lucide-react";
import { api } from "@/lib/client-api";
import type { PhotoSeries } from "@/types";

export default function ArchivePage() {
  const { isAdmin } = useAdmin();
  const [series, setSeries] = useState<PhotoSeries[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.series.list().then(setSeries).catch(console.error).finally(() => setLoading(false));
  }, []);

  const totalPhotos = series.reduce((sum, s) => sum + s.photos.length, 0);

  return (
    <div className="section-spacing">
      <div className="page-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="page-title">Archive</h1>
            <p className="mt-3 font-eb-garamond text-lg italic text-brown-light">
              {series.length} 个系列 · {totalPhotos} 张照片
            </p>
          </div>
          <AdminOnly>
            <Link
              href="/archive/new"
              className="inline-flex shrink-0 items-center border border-sage px-5 py-2.5 font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage transition-colors duration-300 hover:bg-sage hover:text-off-white"
            >
              + 新建系列
            </Link>
          </AdminOnly>
        </div>

        {loading ? (
          <p className="py-24 text-center font-inter text-sm text-brown-light">加载中...</p>
        ) : series.length === 0 ? (
          <EmptyState
            icon={<Camera strokeWidth={1} />}
            title="没有系列作品"
            description={
              isAdmin
                ? "开始创建你的第一个摄影系列。每个系列是一组有关联的照片。"
                : "摄影系列会在这里归档展示。"
            }
            action={
              isAdmin
                ? { label: "+ 创建第一个系列", href: "/archive/new" }
                : undefined
            }
          />
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {series.map((item) => (
              <div key={item.id} className="space-y-3">
                <Link
                  href={`/archive/${item.id}`}
                  className="group block space-y-4"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-warm-beige/50">
                    {item.coverImage ? (
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        className="object-cover image-hover"
                        unoptimized
                      />
                    ) : item.photos[0] ? (
                      <Image
                        src={item.photos[0].src}
                        alt={item.title}
                        fill
                        className="object-cover image-hover"
                        unoptimized
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Camera size={32} strokeWidth={1} className="text-brown-light" />
                      </div>
                    )}
                    {item.status === "draft" && (
                      <span className="absolute left-3 top-3 bg-cream/90 px-2 py-1 font-inter text-[0.65rem] uppercase tracking-wider text-brown-light">
                        草稿
                      </span>
                    )}
                  </div>
                  <div>
                    <h2 className="font-cormorant text-2xl text-brown-gray group-hover:text-sage">
                      {item.title}
                    </h2>
                    <p className="mt-1 font-inter text-xs text-brown-light">
                      {item.photos.length} 张照片 · {item.year}
                    </p>
                  </div>
                </Link>
                <div className="flex items-center gap-5">
                  <ViewCounter views={item.views ?? 0} compact />
                  <LikeButton
                    slug={item.slug}
                    initialLikes={item.likes ?? 0}
                    compact
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
