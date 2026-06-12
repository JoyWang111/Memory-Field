"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useAdmin } from "./AdminContext";

interface AdminLoginModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AdminLoginModal({ open, onClose }: AdminLoginModalProps) {
  const { login } = useAdmin();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setPassword("");
      setError(false);
      setSubmitting(false);
    }
  }, [open]);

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

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(false);

    const success = await login(password);
    setSubmitting(false);

    if (success) {
      onClose();
      return;
    }

    setError(true);
  }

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
        aria-label="Admin Access"
      >
        <h2 className="mb-8 text-center font-cormorant text-2xl text-brown-gray">
          Admin Access
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError(false);
              }}
              className="form-input font-inter text-sm text-brown-gray"
              placeholder="Password"
              autoFocus
            />
            {error && (
              <p className="mt-2 font-inter text-xs text-terracotta">
                密码不正确，请重试
              </p>
            )}
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={submitting}
              className="primary-button disabled:opacity-50"
            >
              {submitting ? "验证中..." : "验证"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
