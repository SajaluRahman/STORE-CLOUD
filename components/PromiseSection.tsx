import Image from "next/image";
import React from "react";

/**
 * Simple, self-contained component that reproduces the layout in the screenshot:
 * - Big centered headline
 * - Two paragraphs centered under the headline
 * - Thin horizontal rules across the section
 * - A laptop/dashboard image on the right that overlaps the section edge
 *
 * Usage: place <PromiseSection /> on any page. Image file expected at /public/laptop.png
 */

export default function PromiseSection() {
  return (
    <section className="relative  bg-white">
      {/* Full-width thin borders (top & bottom) */}
            <hr className="h-0.5 bg-[#002D42] hidden xl:block w-full top-65 absolute" />
            <hr className="h-0.5 bg-[#002D42] hidden xl:block w-full bottom-40 absolute" />
            <hr className="h-0.5 bg-[#002D42] hidden xl:block w-full bottom-37 absolute" />

      <div className="border-t border-b border-slate-200">
        <div className=" mx-auto px-2 lg:px-6 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 items-center lg:gap-">
          {/* Left content */}
          
          <div className="order-1 2xl:pl-25  md:order-1 flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-4xl md:text-4xl xl:text-6xl text-center  w-full font-extrabold leading-tight text-[#0f3b47]">
              Our promise to you
            </h2>

            <div className="mt-6 max-w-3xl text-center text-sm 2xl:text-base text-slate-900 space-y-6">
              <p>
               At store.cloud, we don’t just provide a platform we deliver a system that adapts to the way you do business. We streamline your operations, cut down unnecessary software expenses, and give you complete, real-time visibility across every part of your business. The result? You make decisions faster, serve your customers better, and scale your growth with confidence.

              </p>

              <p>
                Built, managed, and continuously improved by Glossy IT, your
                ERP is always evolving with your needs. Want to add a new
                feature? Modify a workflow? Remove a module you don't use? We
                make it happen. You're not just buying software — you're
                shaping your own ERP with a dedicated team behind you every
                step of the way.
              </p>
            </div>
          </div>

          {/* Right image */}
          <div className="order-2 md:order-2 relative flex justify-end md:pr-6 pointer-events-none">
            {/* Container to allow image to overflow to the right like the design */}
            <div className="relative w-[360px] sm:w-[460px] md:w-[620px] lg:w-[760px] -mr-16 md:-mr-24">
              {/* Next/Image for optimized loading */}
              <Image
                src="/Assets/Images/lap2.png"
                alt="Dashboard on laptop"
                width={1200}
                height={800}
                className="w-full h-auto object-contain drop-shadow-lg -rotate-3"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom thin colored trim like the screenshot */}
      <div className="absolute left-0 right-0 bottom-0 h-3 bg-gradient-to-r from-transparent via-[#0f3b47] to-transparent opacity-80"></div>
    </section>
  );
}