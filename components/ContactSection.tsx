import Link from "next/link";
import React from "react";

/**
 * ContactSection
 * - Entirely styled using Tailwind utility classes (no extra CSS except a tiny helper in globals.css)
 * - Two-column layout: left content and right dark info card
 * - Responsive: stacks on small screens
 */
export default function     ContactSection() {
  return (
    <section className="max-w-7xl relative mx-auto px-2 md:px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        {/* Left column */}
        <div className="md:pr-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl  leading-tight text-[#002D42]">
            We're all ears and <br /> ready to help
          </h2>

          <p className="mt-6 text-xl lg:text-2xl text-slate-800 max-w-xl">
            We are always available to answer your questions about features, sales, support, implementation, and more.
          </p>

          <h3 className="mt-10 text-3xl lg:text-5xl 2xl:text-6xl font-bold underline decoration-[#002D42] decoration-2 underline-offset-8 contact-left-underline max-w-max">
            Get in touch with us
          </h3>
        </div>

        {/* Right column: dark card */}
        <aside className="w-full flex justify-center md:justify-end">
          <div className="bg-[#002D42] text-white rounded-2xl w-full max-w-lg p-15">
            <div className="space-y-6">
              <div>
                <h4 className="text-3xl font-medium">For immediate assistance,</h4>

                <div className="mt-4 bg-slate-100 lg:text-xl text-[#002D42] rounded-lg px-6 py-4 text-center font-semibold shadow-sm">
                  <Link href="tel:+91 9645076370" target="_blank">
                 +91 9645076370
                </Link>
                </div>
              </div>

              <div>
                <h4 className="text-3xl font-medium">Mail Us</h4>

                <div className="mt-4 bg-slate-100 lg:text-xl text-[#002D42] rounded-lg md:px-6 py-4 text-center font-semibold shadow-sm">
                 <Link href="mailto:mail@infartechnologies.com" target="_blank">
                  mail@infartechnologies.com
                </Link>
                </div>
              </div>

              <p className="text-sm text-slate-200">
                We are always available to answer your questions about features, sales, support, implementation, and more.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}