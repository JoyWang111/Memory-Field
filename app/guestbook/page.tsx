"use client";

import { useCallback, useEffect, useState } from "react";
import AdminOnly from "@/components/admin/AdminOnly";
import GuestbookForm from "@/components/guestbook/GuestbookForm";
import GuestbookList from "@/components/guestbook/GuestbookList";
import PendingNotesPanel from "@/components/guestbook/PendingNotesPanel";
import { api } from "@/lib/client-api";
import type { GuestbookEntry } from "@/types";

export default function GuestbookPage() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEntries = useCallback(() => {
    return api.guestbook
      .list()
      .then(setEntries)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  return (
    <div className="section-spacing">
      <div className="page-container">
        <header className="mx-auto max-w-2xl text-center">
          <h1 className="page-title">Letters & Notes</h1>
          <div className="mt-8 space-y-1 font-eb-garamond text-lg italic leading-relaxed text-brown-light md:text-xl">
            <p>Leave a thought,</p>
            <p>a feeling,</p>
            <p>or a small piece of your day.</p>
          </div>
        </header>

        <div className="mx-auto mt-16 max-w-xl md:mt-20">
          <GuestbookForm onSubmitted={loadEntries} />
        </div>

        <AdminOnly>
          <PendingNotesPanel onUpdate={loadEntries} />
        </AdminOnly>

        <div className="mx-auto mt-16 max-w-xl border-t border-warm-beige pt-16 md:mt-20 md:pt-20">
          {loading ? (
            <p className="text-center font-inter text-sm text-brown-light">加载中...</p>
          ) : (
            <GuestbookList entries={entries} />
          )}
        </div>
      </div>
    </div>
  );
}
