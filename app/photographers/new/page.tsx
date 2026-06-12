import Link from "next/link";
import PhotographerForm from "@/components/photographers/PhotographerForm";

export default function NewPhotographerPage() {
  return (
    <div className="section-spacing">
      <div className="page-container max-w-3xl">
        <Link
          href="/photographers"
          className="mb-8 inline-block font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light transition-colors duration-300 hover:text-brown-gray"
        >
          ← 返回 Photographers
        </Link>
        <h1 className="page-title mb-16">添加摄影师</h1>
        <PhotographerForm />
      </div>
    </div>
  );
}
