import Image from "next/image";
import Link from "next/link";
import { serviceData } from "@/data/services";

export const metadata = {
  title: "Services & Pricing | Velvet Edge",
  description:
    "Full menu of hair services at Velvet Edge — cuts, color, treatments, styling, and specialty services in Hudson, NY.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-black pb-16 pt-24">
      {/* Header */}
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-violet">
          Velvet Edge
        </h2>
        <h1 className="mt-3 text-5xl font-bold text-offwhite md:text-6xl">
          Services & Pricing
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-400">
          Every service starts with a consultation to make sure we nail your
          vision. Prices vary based on hair length, density, and complexity.
        </p>
      </div>

      {/* Service Categories */}
      <div className="mx-auto mt-16 max-w-5xl px-6">
        {serviceData.map((category) => (
          <div key={category.category} className="mb-16">
            {/* Category header */}
            <div className="mb-8 flex items-center gap-4">
              <h3 className="whitespace-nowrap text-2xl font-bold text-offwhite">
                {category.category}
              </h3>
              <div className="h-px w-full bg-zinc-800" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="group flex overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition-all hover:border-violet/30 hover:shadow-md hover:shadow-violet/5"
                >
                  {item.image && (
                    <div className="relative w-24 shrink-0 sm:w-28">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 items-start justify-between gap-4 p-4">
                    <div>
                      <h4 className="font-bold text-offwhite transition-colors group-hover:text-violet">
                        {item.name}
                      </h4>
                      <p className="mt-1 text-sm text-zinc-500">
                        {item.description}
                      </p>
                    </div>
                    <span className="shrink-0 text-lg font-bold text-pink">
                      ${item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Back link + CTA */}
      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Link
          href="/"
          className="inline-block rounded-full border-2 border-zinc-700 px-8 py-3 font-bold uppercase tracking-wider text-zinc-400 transition-all hover:border-offwhite hover:text-offwhite"
        >
          &larr; Back to Home
        </Link>
        <a
          href="/#visit"
          className="inline-block rounded-full bg-violet px-8 py-3 font-bold uppercase tracking-wider text-white transition-all hover:bg-violet-dark"
        >
          Book an Appointment
        </a>
      </div>
    </div>
  );
}
