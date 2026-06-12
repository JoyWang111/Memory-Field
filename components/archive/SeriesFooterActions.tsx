"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import AdminOnly from "@/components/admin/AdminOnly";
import LikeButton from "@/components/archive/LikeButton";
import ViewCounter from "@/components/archive/ViewCounter";
import { api } from "@/lib/client-api";

interface SeriesFooterActionsProps {
  seriesId: string;
  slug: string;
  initialLikes: number;
  initialViews: number;
  initialLiked?: boolean;
}

export default function SeriesFooterActions({
  seriesId,
  slug,
  initialLikes,
  initialViews,
  initialLiked = false,
}: SeriesFooterActionsProps) {
  const [views, setViews] = useState(initialViews);
  const incrementedRef = useRef(false);

  useEffect(() => {
    setViews(initialViews);
  }, [initialViews]);

  useEffect(() => {
    if (incrementedRef.current) return;
    incrementedRef.current = true;

    api.series
      .incrementView(slug)
      .then((result) => setViews(result.views))
      .catch(console.error);
  }, [slug]);

  return (
    <div className="series-footer-actions border-t border-warm-beige py-16">
      <div className="page-container flex max-w-gallery flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
          <ViewCounter views={views} />
          <LikeButton
            slug={slug}
            initialLikes={initialLikes}
            initialLiked={initialLiked}
          />
        </div>
        <AdminOnly>
          <Link
            href={`/archive/${seriesId}/edit`}
            className="inline-flex border border-brown-light px-6 py-2.5 font-cormorant text-lg text-brown-gray transition-colors duration-300 hover:bg-sage-light"
          >
            Edit
          </Link>
        </AdminOnly>
      </div>
    </div>
  );
}
