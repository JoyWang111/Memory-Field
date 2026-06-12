"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { api } from "@/lib/client-api";

interface LikeButtonProps {
  slug: string;
  initialLikes: number;
  initialLiked?: boolean;
  compact?: boolean;
}

export default function LikeButton({
  slug,
  initialLikes,
  initialLiked = false,
  compact = false,
}: LikeButtonProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialLikes);
  const [pulsing, setPulsing] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setLiked(initialLiked);
    setCount(initialLikes);
  }, [slug, initialLikes, initialLiked]);

  async function handleToggle() {
    if (pending) return;

    const wasLiked = liked;
    const prevCount = count;
    const nextLiked = !wasLiked;
    const nextCount = wasLiked ? Math.max(0, prevCount - 1) : prevCount + 1;

    setLiked(nextLiked);
    setCount(nextCount);
    setPulsing(true);
    window.setTimeout(() => setPulsing(false), 300);
    setPending(true);

    try {
      const result = wasLiked
        ? await api.series.unlike(slug)
        : await api.series.like(slug);
      setLiked(result.liked);
      setCount(result.likes);
    } catch (err) {
      console.error(err);
      setLiked(wasLiked);
      setCount(prevCount);
    } finally {
      setPending(false);
    }
  }

  const iconSize = compact ? 13 : 15;

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={pending}
      className={`inline-flex items-center font-inter font-light text-brown-light transition-colors duration-300 hover:text-brown-gray disabled:opacity-70 ${
        compact ? "gap-1.5 text-xs" : "gap-2"
      }`}
      aria-label={liked ? "取消点赞" : "点赞"}
      aria-pressed={liked}
    >
      <Heart
        size={iconSize}
        strokeWidth={1}
        className={`transition-transform duration-300 ease-out ${
          pulsing ? "scale-125" : "scale-100"
        } ${liked ? "fill-terracotta text-terracotta" : "text-brown-light"}`}
      />
      <span>{count.toLocaleString()} Likes</span>
    </button>
  );
}
