"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import EmptyState from "@/components/ui/EmptyState";
import { User } from "lucide-react";
import { api } from "@/lib/client-api";
import type { Photographer } from "@/types";

export default function PhotographersPage() {
  const [items, setItems] = useState<Photographer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.photographers.list().then(setItems).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div className="section-spacing">
      <div className="page-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="page-title">Photographers</h1>
            <p className="mt-3 font-eb-garamond text-lg italic text-brown-light">
              摄影师图鉴
            </p>
          </div>
          <Link
            href="/photographers/new"
            className="inline-flex shrink-0 items-center border border-sage px-5 py-2.5 font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage transition-colors duration-300 hover:bg-sage hover:text-off-white"
          >
            + 添加摄影师
          </Link>
        </div>

        {loading ? (
          <p className="py-24 text-center font-inter text-sm text-brown-light">加载中...</p>
        ) : items.length === 0 ? (
          <EmptyState
            icon={<User strokeWidth={1} />}
            title="记录那些影响你的摄影师"
            description="建立你自己的摄影学习体系。"
            action={{ label: "+ 添加第一位摄影师", href: "/photographers/new" }}
          />
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/photographers/${item.id}/edit`}
                className="group space-y-4"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-warm-beige/50">
                  {item.avatar ? (
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      className="object-cover image-hover"
                      unoptimized
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <User size={40} strokeWidth={1} className="text-brown-light" />
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="font-cormorant text-2xl text-brown-gray group-hover:text-sage">
                    {item.name}
                  </h2>
                  {item.styleTags.length > 0 && (
                    <p className="mt-2 font-inter text-xs text-brown-light">
                      {item.styleTags.join(" · ")}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
