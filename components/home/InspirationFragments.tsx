"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import { api } from "@/lib/client-api";
import type { InspirationItem } from "@/types";

export default function InspirationFragments() {
  const [items, setItems] = useState<InspirationItem[]>([]);

  useEffect(() => {
    api.inspiration.list().then((all) => setItems(all.slice(0, 3))).catch(console.error);
  }, []);

  return (
    <section className="section-spacing">
      <div className="page-container">
        <SectionLabel>Recent Inspiration</SectionLabel>

        {items.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-3">
            {items.map((item) => (
              <Link
                key={item.id}
                href="/inspiration"
                className="group space-y-3"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-warm-beige/50">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover image-hover"
                      unoptimized
                    />
                  )}
                </div>
                <p className="font-cormorant text-lg text-brown-gray group-hover:text-sage">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <p className="font-eb-garamond text-xl italic text-brown-light">
              你的灵感碎片会出现在这里
            </p>
            <Link href="/inspiration" className="cta-button mt-8">
              + 前往收藏第一条灵感
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
