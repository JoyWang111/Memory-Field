"use client";

import { useCallback, useEffect, useState } from "react";
import { useAdmin } from "@/components/admin/AdminContext";
import GuestbookEntryDisplay from "@/components/guestbook/GuestbookEntry";
import { api } from "@/lib/client-api";
import type { GuestbookEntry } from "@/types";

interface PendingNotesPanelProps {
  onUpdate: () => void;
}

export default function PendingNotesPanel({ onUpdate }: PendingNotesPanelProps) {
  const { isAdmin, isReady } = useAdmin();
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [processingId, setProcessingId] = useState<string | null>(null);

  const loadPending = useCallback(() => {
    if (!isAdmin) return Promise.resolve();

    return api.guestbook
      .listPending()
      .then(setEntries)
      .catch(console.error);
  }, [isAdmin]);

  useEffect(() => {
    if (isReady && isAdmin) {
      loadPending();
    } else if (isReady && !isAdmin) {
      setEntries([]);
    }
  }, [isReady, isAdmin, loadPending]);

  if (!isAdmin || entries.length === 0) return null;

  async function handleApprove(id: string) {
    setProcessingId(id);
    try {
      await api.guestbook.approve(id);
      setEntries((current) => current.filter((entry) => entry.id !== id));
      onUpdate();
    } catch (err) {
      console.error(err);
      alert("操作失败，请重试");
    } finally {
      setProcessingId(null);
    }
  }

  async function handleReject(id: string) {
    setProcessingId(id);
    try {
      await api.guestbook.reject(id);
      setEntries((current) => current.filter((entry) => entry.id !== id));
    } catch (err) {
      console.error(err);
      alert("操作失败，请重试");
    } finally {
      setProcessingId(null);
    }
  }

  return (
    <section className="mx-auto mt-16 max-w-xl border-y border-warm-beige py-12 md:py-16">
      <p className="mb-10 font-inter text-[0.78rem] uppercase tracking-[0.12em] text-terracotta">
        Pending Notes (Admin)
      </p>
      <div className="space-y-12">
        {entries.map((entry) => (
          <GuestbookEntryDisplay
            key={entry.id}
            entry={entry}
            actions={
              <>
                <button
                  type="button"
                  disabled={processingId === entry.id}
                  onClick={() => handleApprove(entry.id)}
                  className="border border-brown-light px-4 py-2 font-inter text-[0.72rem] uppercase tracking-[0.1em] text-brown-gray transition-colors duration-300 hover:bg-sage-light disabled:opacity-50"
                >
                  Approve
                </button>
                <button
                  type="button"
                  disabled={processingId === entry.id}
                  onClick={() => handleReject(entry.id)}
                  className="border border-brown-light px-4 py-2 font-inter text-[0.72rem] uppercase tracking-[0.1em] text-terracotta transition-colors duration-300 hover:bg-terracotta/10 disabled:opacity-50"
                >
                  Reject
                </button>
              </>
            }
          />
        ))}
      </div>
    </section>
  );
}
