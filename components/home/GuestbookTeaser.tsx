import Link from "next/link";

export default function GuestbookTeaser() {
  return (
    <section className="border-y border-warm-beige py-20 md:py-24">
      <Link
        href="/guestbook"
        className="page-container group flex flex-col items-center gap-4 text-center transition-colors duration-300"
      >
        <p className="font-cormorant text-2xl text-brown-gray md:text-[1.75rem]">
          A Note from You
        </p>
        <p className="font-inter font-light tracking-[0.08em] text-brown-light transition-colors duration-300 group-hover:text-sage">
          Open Guestbook →
        </p>
      </Link>
    </section>
  );
}
