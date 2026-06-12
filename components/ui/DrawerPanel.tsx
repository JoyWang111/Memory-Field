"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface DrawerPanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export default function DrawerPanel({
  open,
  onClose,
  title,
  children,
}: DrawerPanelProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-[70] bg-brown-gray/20 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className="fixed right-0 top-0 z-[80] flex h-full w-[80vw] max-w-[480px] flex-col border-l border-warm-beige bg-off-white animate-fade-in md:w-[480px]"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="flex items-center justify-between border-b border-warm-beige px-6 py-5">
          <h2 className="font-cormorant text-2xl text-brown-gray">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-brown-light transition-colors duration-300 hover:text-brown-gray"
            aria-label="关闭"
          >
            <X size={20} strokeWidth={1} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-8">{children}</div>
      </aside>
    </>
  );
}
