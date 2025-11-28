import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Hero() {
  return (
    <div>  <div className=" md:h-screen bg-[url('/Assets/Images/herobg.png')] bg-cover bg-center">
        <div className=" mx-auto  pl-6 md:pl-15">
          <div className="relative h-full overflow-hidden">
            {/* Decorative left ring / stroke */}
            {/* <div
              aria-hidden
              className="absolute -left-6 top-10 w-28 h-28 rounded-full border-4 border-teal-900/80 dark:border-teal-200/20"
            /> */}

            {/* Content: two columns on md+ */}
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[60vh] md:min-h-screen gap-8 ">
              {/* LEFT: Text */}
              <div className="z-10 relative top-10 md:top-50">
                <h1 className="text-5xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-tight text-black">
                  {/* Line breaks are explicit to match the design */}
                  Be The Next
                  <br />
                  Big Thing
                </h1>

                <h2 className="mt-6 text-[#002D42] font-semibold text-lg lg:text-4xl">
                  We Help you to Grow Your BUSINESS
                </h2>

                <p className="mt-4 text-slate-600 max-w-xl">
                  Handle all your Business channels from one seamless dashboard. Monitor
                  inventory instantly, enhance team efficiency, and keep operations running
                  smoothly. Powered by our Integrated Retail Framework, your business becomes
                  simpler, sharper, and ready to grow.
                </p>

                {/* Buttons */}
                <div className="mt-8 flex flex-wrap text-xl gap-4">
                  <Link href="#pricing"
                   
                    className="px-6 py-3 rounded-full border-2 border-slate-300 text-slate-700 hover:bg-slate-50 transition"
                  >
                    Pricing
                  </Link>

                  <button
                    type="button"
                    className="px-6 py-3 rounded-full bg-[#002D42] text-white shadow hover:opacity-95 transition"
                  >
                    Contact Sales
                  </button>
                </div>
              </div>

              {/* RIGHT: Illustration (kept inline, no subcomponents) */}
              <div className="relative -bottom-20 right-0 z-20 hidden md:flex justify-center md:justify-end items-center">
                  <div className=' h-40 w-60 lg:h-80 lg:w-200  rounded-l-full bg-[#002d42]' > 
                    <Image src={"/Assets/Images/robo.png"} alt='robo' height={800} width={800} className=' absolute top-40 lg:top-10 xl:-top-10 right-20'/>
                  </div>
              </div>
            </div>

            {/* Subtle diagonal stripe overlay to mimic the image design */}
            {/* <svg className="pointer-events-none absolute inset-0 w-full h-full opacity-5" preserveAspectRatio="none">
              <defs>
                <pattern id="p" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
                  <rect width="40" height="80" fill="white" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#p)" />
            </svg> */}
          </div>
        </div>
      </div></div>
  )
}

export default Hero