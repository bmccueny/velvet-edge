"use client";

import { useEffect, useRef } from "react";

const features = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z"
        />
      </svg>
    ),
    title: "Expert Stylists",
    description:
      "Our team trains with top industry artists and stays ahead of every trend. Your vision is in skilled hands.",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.047 8.287 8.287 0 009 9.601a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 18a3.75 3.75 0 00.495-7.468 5.99 5.99 0 00-1.925 3.547 5.975 5.975 0 01-2.133-1.001A3.75 3.75 0 0012 18z"
        />
      </svg>
    ),
    title: "Trend-Forward",
    description:
      "From editorial balayage to bold fashion color, we bring runway-level creativity to every chair.",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    ),
    title: "Inclusive Space",
    description:
      "All hair types, all identities, all welcome. Velvet Edge is a safe, affirming space for everyone.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const el = sectionRef.current;
    if (el) {
      el.querySelectorAll(".fade-section").forEach((child) =>
        observer.observe(child)
      );
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-zinc-900 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="fade-section mx-auto max-w-3xl text-center">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-violet">
            Our Story
          </h2>
          <h3 className="mt-3 text-4xl font-bold text-offwhite md:text-5xl">
            Where Edge Meets Elegance
          </h3>
          <p className="mt-6 text-lg leading-relaxed text-zinc-400">
            Velvet Edge was born from a belief that your hair should be as bold as
            you are. Founded in Hudson, NY, we built a salon where creativity has
            no limits and self-expression is the only rule.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-zinc-400">
            Our stylists are artists — trained in the latest techniques, obsessed
            with color theory, and dedicated to making you feel like the best
            version of yourself. Whether you want a subtle refresh or a head-turning
            transformation, we&apos;re here for it.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`fade-section delay-${(i + 1) * 100} rounded-2xl border border-zinc-700 bg-zinc-800 p-8 text-center transition-shadow hover:shadow-lg hover:shadow-violet/10`}
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet/10 text-violet">
                {feature.icon}
              </div>
              <h4 className="mt-5 text-xl font-bold text-offwhite">
                {feature.title}
              </h4>
              <p className="mt-3 text-zinc-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
