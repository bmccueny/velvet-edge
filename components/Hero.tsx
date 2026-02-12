import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black">
      {/* Background image */}
      <Image
        src="/images/hero.jpg"
        alt="Stylish hair salon interior"
        fill
        priority
        className="object-cover"
      />

      {/* Violet/pink gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-violet-dark/60 to-pink-dark/50" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-4 animate-fade-in-up text-sm font-bold uppercase tracking-[0.3em] text-violet-light">
          Hudson, NY
        </p>
        <h1 className="animate-fade-in-up delay-100 text-5xl font-bold leading-tight text-white md:text-7xl">
          Bold Hair.
          <br />
          <span className="bg-gradient-to-r from-violet to-pink bg-clip-text text-transparent">
            Bolder You.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl animate-fade-in-up delay-200 text-lg text-zinc-300 md:text-xl">
          Trendy cuts, vivid color, and fearless styling at Hudson Valley&apos;s
          most creative salon. Walk in confident, walk out iconic.
        </p>
        <div className="mt-10 flex animate-fade-in-up delay-300 flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/services"
            className="rounded-full bg-violet px-8 py-3.5 text-lg font-bold uppercase tracking-wider text-white transition-all hover:bg-violet-dark hover:shadow-lg hover:shadow-violet/25"
          >
            Book Now
          </Link>
          <a
            href="#services"
            className="rounded-full border-2 border-white/30 px-8 py-3.5 text-lg font-semibold text-white transition-all hover:border-violet hover:bg-violet/10"
          >
            Our Services
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="h-6 w-6 text-white/50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
