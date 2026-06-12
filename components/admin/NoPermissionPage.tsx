import Link from "next/link";

interface NoPermissionPageProps {
  message?: string;
  backHref?: string;
  backLabel?: string;
}

export default function NoPermissionPage({
  message = "此页面仅管理员可访问",
  backHref = "/",
  backLabel = "返回首页",
}: NoPermissionPageProps) {
  return (
    <div className="section-spacing">
      <div className="page-container flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="font-eb-garamond text-xl italic text-brown-light md:text-2xl">
          {message}
        </p>
        <Link href={backHref} className="ghost-button mt-12">
          {backLabel}
        </Link>
      </div>
    </div>
  );
}
