"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AdminOnly from "@/components/admin/AdminOnly";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { api } from "@/lib/client-api";

interface NotebookFooterActionsProps {
  projectId: string;
}

export default function NotebookFooterActions({ projectId }: NotebookFooterActionsProps) {
  const router = useRouter();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      await api.notebook.delete(projectId);
      setDeleteOpen(false);
      router.push("/notebook");
      router.refresh();
    } catch (err) {
      console.error(err);
      alert("删除失败");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <div className="notebook-footer-actions mt-20 border-t border-warm-beige py-16">
        <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:justify-end">
          <AdminOnly>
            <Link
              href={`/notebook/${projectId}/edit`}
              className="inline-flex border border-brown-light px-6 py-2.5 font-cormorant text-lg text-brown-gray transition-colors duration-300 hover:bg-sage-light"
            >
              Edit
            </Link>
            <button
              type="button"
              onClick={() => setDeleteOpen(true)}
              className="inline-flex border border-brown-light px-6 py-2.5 font-cormorant text-lg text-terracotta transition-colors duration-300 hover:bg-sage-light hover:text-brown-gray"
            >
              Delete
            </button>
          </AdminOnly>
        </div>
      </div>

      <ConfirmModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
        title="删除项目"
        message="确定要删除该项目吗？此操作不可撤销。"
        cancelLabel="取消"
        confirmLabel="确认删除"
        confirming={deleting}
      />
    </>
  );
}
