"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import LikeButton from "@/components/archive/LikeButton";
import ViewCounter from "@/components/archive/ViewCounter";
import SectionLabel from "@/components/ui/SectionLabel";
import { useAdmin } from "@/components/admin/AdminContext";
import { api } from "@/lib/client-api";
import type { PhotoSeries } from "@/types";

export default function FeaturedSeries() {
  const { isAdmin } = useAdmin();
  const [series, setSeries] = useState<PhotoSeries[]>([]);

  useEffect(() => {
    api.series.list().then((all) => {
      const featured = all.filter(
        (s) => s.status === "published" && s.featured
      );
      setSeries(featured.length > 0 ? featured.slice(0, 2) : all.filter((s) => s.status === "published").slice(0, 2));
    }).catch(console.error);
  }, []);

  const emptySlots = isAdmin ? Math.max(0, 2 - series.length) : 0;

  return (
    <section className="section-spacing">
      <div className="page-container">
        <SectionLabel>Featured Series</SectionLabel>

        <div className="grid gap-6 md:grid-cols-2">
          {series.map((item) => (
            <div key={item.id} className="space-y-3">
              <Link
                href={`/archive/${item.id}`}
                className="group relative block aspect-[4/3] overflow-hidden bg-warm-beige/30"
              >
                {item.coverImage ? (
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    fill
                    className="object-cover image-hover"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-warm-beige/50">
                    <span className="font-cormorant text-xl text-brown-light">
                      {item.title}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-brown-gray/50 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="font-cormorant text-2xl text-off-white">
                    {item.title}
                  </span>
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

          {Array.from({ length: emptySlots }).map((_, i) => (
            <Link
              key={`empty-${i}`}
              href="/archive/new"
              className="group flex aspect-[4/3] flex-col items-center justify-center border border-dashed border-[#D9D2C4] bg-warm-beige/30 transition-all duration-300 hover:border-sage hover:bg-sage-light/20"
            >
              <Plus
                size={24}
                strokeWidth={1}
                className="text-brown-light transition-colors duration-300 group-hover:text-sage"
              />
              <span className="mt-3 font-cormorant text-lg text-brown-light transition-colors duration-300 group-hover:text-sage">
                + 添加系列
              </span>
            </Link>
          ))}
        </div>

        {series.length === 0 && (
          <div className="mt-12 text-center">
            {isAdmin ? (
              <>
                <p className="font-eb-garamond text-lg italic text-brown-light">
                  还没有系列作品
                </p>
                <p className="mt-2 font-eb-garamond text-base italic text-brown-light">
                  从 Archive 开始上传你的第一组照片
                </p>
                <Link
                  href="/archive"
                  className="mt-6 inline-block font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage transition-colors duration-300 hover:text-brown-gray"
                >
                  → 前往 Archive
                </Link>
              </>
            ) : (
              <p className="font-eb-garamond text-lg italic text-brown-light">
                精选摄影系列即将呈现
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
