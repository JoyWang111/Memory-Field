import type { ReactNode } from "react";
import { formatGuestbookDate } from "@/lib/guestbook-utils";
import type { GuestbookEntry } from "@/types";

interface GuestbookEntryProps {
  entry: GuestbookEntry;
  actions?: ReactNode;
}

export default function GuestbookEntryDisplay({ entry, actions }: GuestbookEntryProps) {
  const displayName = entry.name?.trim() || "Anonymous";

  return (
    <article className="space-y-4">
      <p className="font-cormorant text-xl italic text-brown-gray md:text-2xl">
        {displayName}
      </p>
      <p className="whitespace-pre-wrap font-eb-garamond text-base leading-loose text-brown-gray md:text-lg">
        {entry.message}
      </p>
      <p className="font-inter text-[0.7rem] font-light uppercase tracking-[0.14em] text-brown-light">
        {formatGuestbookDate(entry.createdAt)}
      </p>
      {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
    </article>
  );
}
