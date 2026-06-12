"use client";

import { useEffect } from "react";

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirming?: boolean;
}

export default function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "确认",
  cancelLabel = "取消",
  confirming = false,
}: ConfirmModalProps) {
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
        className="fixed inset-0 z-[70] animate-fade-in bg-brown-gray/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed left-1/2 top-1/2 z-[80] w-[90vw] max-w-sm -translate-x-1/2 -translate-y-1/2 animate-fade-in bg-off-white p-8"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <h2 className="mb-4 text-center font-cormorant text-2xl text-brown-gray">
          {title}
        </h2>
        <p className="text-center font-inter text-sm font-light text-brown-light">
          {message}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onClose}
            disabled={confirming}
            className="ghost-button disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={confirming}
            className="inline-flex border border-brown-light px-6 py-2.5 font-inter text-[0.78rem] uppercase tracking-[0.12em] text-terracotta transition-colors duration-300 hover:bg-sage-light hover:text-brown-gray disabled:opacity-50"
          >
            {confirming ? "删除中..." : confirmLabel}
          </button>
        </div>
      </div>
    </>
  );
}
