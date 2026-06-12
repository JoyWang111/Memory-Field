import GuestbookEntryDisplay from "@/components/guestbook/GuestbookEntry";
import type { GuestbookEntry } from "@/types";

interface GuestbookListProps {
  entries: GuestbookEntry[];
}

export default function GuestbookList({ entries }: GuestbookListProps) {
  if (entries.length === 0) {
    return (
      <p className="py-16 text-center font-eb-garamond text-lg italic text-brown-light md:py-24">
        No notes yet. Be the first to leave one.
      </p>
    );
  }

  return (
    <div className="space-y-12 md:space-y-16">
      {entries.map((entry, index) => (
        <div key={entry.id}>
          <GuestbookEntryDisplay entry={entry} />
          {index < entries.length - 1 && (
            <div className="mt-12 border-b border-warm-beige md:mt-16" />
          )}
        </div>
      ))}
    </div>
  );
}
