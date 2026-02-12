"use client";

import { useEffect, useRef, useState } from "react";

const hours = [
  { days: "Tuesday - Friday", time: "10:00 AM - 8:00 PM" },
  { days: "Saturday", time: "9:00 AM - 6:00 PM" },
  { days: "Sunday", time: "10:00 AM - 4:00 PM" },
  { days: "Monday", time: "Closed" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="visit"
      ref={sectionRef}
      className="bg-black px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="fade-section text-center">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-violet">
            Come See Us
          </h2>
          <h3 className="mt-3 text-4xl font-bold text-offwhite md:text-5xl">
            Visit the Studio
          </h3>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {/* Info + Map */}
          <div className="fade-section space-y-8">
            <div>
              <h4 className="text-lg font-bold text-offwhite">Location</h4>
              <p className="mt-2 text-zinc-400">
                327 Warren Street
                <br />
                Hudson, NY 12534
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-offwhite">Hours</h4>
              <div className="mt-2 space-y-1">
                {hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex justify-between text-zinc-400"
                  >
                    <span>{h.days}</span>
                    <span
                      className={`font-medium ${h.time === "Closed" ? "text-pink" : ""}`}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold text-offwhite">Contact</h4>
              <p className="mt-2 text-zinc-400">
                Phone: (518) 555-0199
                <br />
                Email: hello@velvetedge.com
              </p>
            </div>

            {/* Interactive Map */}
            <div className="overflow-hidden rounded-2xl border border-zinc-800">
              <iframe
                title="Velvet Edge Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-73.7950%2C42.2480%2C-73.7830%2C42.2560&layer=mapnik&marker=42.2520%2C-73.7890"
                width="100%"
                height="200"
                className="border-0"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="fade-section delay-200">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-sm">
              <h4 className="text-xl font-bold text-offwhite">
                Get in Touch
              </h4>
              <p className="mt-1 text-sm text-zinc-500">
                Questions about services, booking, or just want to say hi?
                We&apos;d love to hear from you.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-xl bg-violet/10 p-6 text-center">
                  <p className="text-lg font-semibold text-violet">
                    Thanks for reaching out!
                  </p>
                  <p className="mt-1 text-sm text-violet-light">
                    We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-offwhite outline-none transition-colors focus:border-violet focus:ring-1 focus:ring-violet"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-offwhite outline-none transition-colors focus:border-violet focus:ring-1 focus:ring-violet"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-zinc-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      className="mt-1 w-full resize-none rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-offwhite outline-none transition-colors focus:border-violet focus:ring-1 focus:ring-violet"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-violet py-3 font-bold uppercase tracking-wider text-white transition-colors hover:bg-violet-dark"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
