"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import PhotographerForm from "@/components/photographers/PhotographerForm";
import { api } from "@/lib/client-api";
import type { Photographer } from "@/types";

export default function EditPhotographerPage() {
  const params = useParams();
  const id = params.id as string;
  const [photographer, setPhotographer] = useState<Photographer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.photographers.get(id).then(setPhotographer).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="section-spacing">
        <div className="page-container max-w-3xl">
          <p className="font-inter text-sm text-brown-light">加载中...</p>
        </div>
      </div>
    );
  }

  if (!photographer) {
    return (
      <div className="section-spacing">
        <div className="page-container max-w-3xl">
          <p className="font-inter text-sm text-brown-light">未找到</p>
          <Link href="/photographers" className="mt-4 inline-block text-sage">返回</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section-spacing">
      <div className="page-container max-w-3xl">
        <Link
          href="/photographers"
          className="mb-8 inline-block font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-brown-gray"
        >
          ← 返回 Photographers
        </Link>
        <h1 className="page-title mb-16">编辑摄影师</h1>
        <PhotographerForm initialData={photographer} photographerId={id} />
      </div>
    </div>
  );
}
