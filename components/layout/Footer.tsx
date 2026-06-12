"use client";

import { useState } from "react";
import { Lock, Unlock } from "lucide-react";
import AdminLoginModal from "@/components/admin/AdminLoginModal";
import { useAdmin } from "@/components/admin/AdminContext";

export default function Footer() {
  const year = new Date().getFullYear();
  const { isAdmin, logout } = useAdmin();
  const [modalOpen, setModalOpen] = useState(false);

  function handleLockClick() {
    if (isAdmin) {
      logout();
      return;
    }
    setModalOpen(true);
  }

  return (
    <footer className="bg-warm-beige py-8">
      <div className="page-container flex items-end justify-between">
        <div>
          <p className="font-inter text-sm font-light text-brown-light">
            Joy Wang · {year}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLockClick}
          className="relative p-1 text-brown-light opacity-40 transition-opacity duration-300 hover:opacity-100"
          aria-label={isAdmin ? "登出管理员" : "管理员登录"}
        >
          {isAdmin ? (
            <>
              <Unlock size={14} strokeWidth={1} />
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-sage" />
            </>
          ) : (
            <Lock size={14} strokeWidth={1} />
          )}
        </button>
      </div>
      <AdminLoginModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </footer>
  );
}
