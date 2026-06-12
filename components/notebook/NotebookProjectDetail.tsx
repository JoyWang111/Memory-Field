import Image from "next/image";
import type { NotebookProject } from "@/types";

const statusLabels: Record<NotebookProject["status"], string> = {
  drafting: "构思中",
  "in-progress": "进行中",
  completed: "已完成",
};

interface NotebookProjectDetailProps {
  project: NotebookProject;
}

export default function NotebookProjectDetail({ project }: NotebookProjectDetailProps) {
  return (
    <article className="space-y-20">
      <header className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="page-title">{project.title}</h1>
          <span className="font-inter text-xs text-sage">
            {statusLabels[project.status]}
          </span>
        </div>
        {project.motivation && (
          <p className="max-w-2xl font-eb-garamond text-lg italic text-brown-light">
            {project.motivation}
          </p>
        )}
      </header>

      {project.observations && (
        <section className="space-y-4">
          <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
            观察与洞察
          </h2>
          <p className="whitespace-pre-wrap font-eb-garamond text-base italic leading-loose text-brown-gray">
            {project.observations}
          </p>
        </section>
      )}

      {project.references.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
            参考资料
          </h2>
          <div className="space-y-4">
            {project.references.map((ref) => (
              <div key={ref.id} className="border-b border-warm-beige pb-3">
                <p className="font-inter text-sm text-brown-gray">{ref.url}</p>
                {ref.note && (
                  <p className="mt-1 font-inter text-xs text-brown-light">{ref.note}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {project.moodboard.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
            Moodboard
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.moodboard.map((src) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden bg-warm-beige/30">
                <Image
                  src={src}
                  alt="Moodboard"
                  fill
                  className="object-cover image-hover"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {project.shootingPlan.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
            拍摄计划
          </h2>
          <ul className="space-y-2">
            {project.shootingPlan.map((plan, index) => (
              <li
                key={`${plan}-${index}`}
                className="flex items-start gap-3 font-inter text-sm text-brown-gray"
              >
                <span className="text-sage">{index + 1}.</span>
                {plan}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.progress.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage">
            进度
          </h2>
          <div className="space-y-4 border-l border-warm-beige pl-6">
            {project.progress.map((entry) => (
              <div key={entry.id}>
                <p className="font-inter text-xs uppercase tracking-[0.1em] text-brown-light">
                  {entry.date}
                </p>
                <p className="mt-1 font-inter text-sm text-brown-gray">{entry.note}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
