import Head from 'next/head'
import type { NextPage } from 'next'
import React from 'react'
import Image from 'next/image'

/**
 * Simplified, well-typed Next.js + TypeScript + Tailwind page.
 * - Features are defined as data (id, title, description).
 * - A small, self-contained FeatureCard component renders each feature.
 * - Inline comments explain the structure.
 *
 * Keep this file as the single-page entry point (no external components).
 */

/* --- Types --- */
type Feature = {
  id: number
  title: string
  description: string
}

/* --- Data --- */
const FEATURES: Feature[] = [
  {
    id: 1,
    title: 'All-in-one Cloud Platform',
    description: 'Manage your entire online store products, orders, payments, and customers from one unified dashboard.',
  },
  {
    id: 2,
    title: 'Safe, Secure & Reliable',
    description: 'Enterprise-grade security, encrypted data, and 24/7 system monitoring ensure your business is always protected.',
  },
  {
    id: 3,
    title: 'Easy to Use',
    description: 'A clean, intuitive interface that requires zero technical expertise anyone on your team can operate it effortlessly.',
  },
  {
    id: 4,
    title: 'Fast, Scalable & Always Available',
    description: 'Cloud infrastructure built for speed and growth, ensuring your store runs smoothly even during high-traffic days.',
  },
  {
    id: 5,
    title: 'Access from Anywhere',
    description: 'Run your business anytime, from any device, with real-time synced data across all channels.',
  },
  {
    id: 6,
    title: 'Cost-Efficient',
    description: 'Reduce hardware, maintenance, and IT costs with our fully managed cloud solution.',
  },
  {
    id: 7,
    title: 'Real-Time Insights & Analytics',
    description: 'Make smarter decisions with live sales reports, customer insights, and performance tracking.',
  },
  {
    id: 8,
    title: 'Dedicated Support',
    description: 'Our expert team is always ready to assist with onboarding, setup, customizations, and troubleshooting.',
  },
  {
    id: 9,
    title: 'Seamless Integrations',
    description: 'Connect with payment gateways, logistics partners, marketing tools, and POS systems effortlessly.',
  },
  {
    id: 10,
    title: 'Constant Updates & Innovation',
    description: 'Enjoy regular upgrades, new features, and enhanced performance without any downtime.',
  },
]

/* --- Small presentational component kept inside the file for clarity --- */
function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <li
      className="flex items-center justify-center gap-4 p-4 bg-[url('/Assets/Images/grid-bg.png')] border text-center border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition"
      role="listitem"
    >
     

      <div>
        <h3 className="text-xl xl:text-2xl font-semibold text-[#002D42]">{feature.title}</h3>
        <p className="text-xs xl:text-sm 2xl:text-lg text-center w-full text-slate-900 mt-1">{feature.description}</p>
      </div>
    </li>
  )
}

/* --- Page component --- */
const Whyyourbussiness: NextPage = () => {
  return (
    <>
      
      <main className="max-h-screen  flex items-start ">
        <div className=" w-full mx-auto ">
          <section className="bg-white rounded-2xl  overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 md:py-10 xl:p-12 items-start">
              {/* LEFT column: Heading + illustration */}
              <div className="lg:col-span-1 flex flex-col gap-6">
                <div>
                  <h1 className="text-3xl md:text-5xl xl:text-7xl font-bold text-slate-900 leading-tight">
                    <p className="block"> Why Your<span className="lg:block bg-[url('/Assets/Images/text-bg.png')] bg-cover w-70 lg:w-70 xl:w-100 2xl:w-105 px-5 text-white">Business</span>
                     Needs Us</p>
                     
                  </h1>

                 
                </div>

                {/* Simple inline SVG mockup (keeps no external assets) */}
                <Image src="/Assets/Images/lap.png" alt="Business illustration" height={300} width={600} className='lg:block hidden'/>
              </div>

              {/* RIGHT column: Features grid */}
              <div className="lg:col-span-2">
                <ul
                  role="list"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  aria-label="Key product features"
                >
                  {FEATURES.map((f) => (
                    <FeatureCard key={f.id} feature={f} />
                  ))}
                </ul>
              </div>
            </div>

            {/* subtle bottom rounded border */}
            {/* <div className="h-6 bg-gradient-to-r from-transparent via-white to-transparent" /> */}
          </section>
        </div>
      </main>
    </>
  )
}

export default Whyyourbussiness