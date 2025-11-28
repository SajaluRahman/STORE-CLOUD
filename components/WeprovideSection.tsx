import { LucideDivide } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

type Feature = {
  id: number
  title: string
  subtitle?: string
  description: string
  imageSrc: string
}

/* ---------------------- Data ----------------------- */
const FEATURES: Feature[] = [
  {
    id: 1,
    imageSrc: '/Assets/Images/img1.png',
    title: 'Clothing & Fashion Stores',
    // subtitle: 'Apparel, boutiques & fashion retailers',
    description:
      'Our platform helps fashion retailers manage product variations, sizes, colors, and stock with ease. From new arrivals to seasonal collections, you can update your catalog instantly, track orders in real time, and deliver a seamless shopping experience across all devices.',
  },
  {
    id: 2,
    imageSrc: '/Assets/Images/img2.png',
    title: 'Food & Restaurants',
    // subtitle: 'Quick service, dine-in, delivery',
    description:
      'Perfect for food businesses that need fast order processing and accurate inventory control. Manage menus, track perishable items, handle online delivery orders, and ensure smooth customer experiences with real-time updates and secure payments.',
  },
  {
    id: 3,
    imageSrc: '/Assets/Images/img3.png',
    title: 'Electronics Stores',
    // subtitle: 'Gadgets, appliances & more',
    description:
      'Electronics businesses can manage product specs, warranties, stock levels, and bulk orders efficiently. Our system keeps your catalog organized, supports high-traffic sales, and ensures quick, reliable performance for all your online customers.',
  },
  {
    id: 4,
    imageSrc: '/Assets/Images/img4.png',
    title: 'Pharmacies & Medicine Stores',
    // subtitle: 'Pharmacy inventory & prescriptions',
    description:
      'For pharmacies, our platform ensures safe, compliant, and accurate handling of medicine listings, prescriptions, and online orders. Easily manage stock expiry, batch numbers, and product availability while maintaining a secure and trustworthy customer experience.',
  },
  {
    id: 5,
    imageSrc: '/Assets/Images/img5.png',
    title: 'Cosmetics & Beauty Stores',
    // subtitle: 'Beauty products & personal care',
    description:
      'Cosmetic brands can showcase their products with high-quality visuals, variants (shades, sizes), and detailed descriptions. Our system helps you manage promotions, new launches, and customer reviews all from one easy-to-use dashboard.',
  },
  {
    id: 6,
    imageSrc: '/Assets/Images/img6.png',
    title: 'Grocery & Supermarkets',
    // subtitle: 'Fresh, packaged & bulk goods',
    description:
      'Grocery businesses benefit from real-time inventory tracking, quick catalog updates, and fast order fulfillment. Manage thousands of SKUs, daily essentials, delivery slots, and customer subscriptions effortlessly with our cloud-powered platform.',
  },
]

function Thumbnail({ imageSrc, label }: { imageSrc: string; label: string }) {
  return (
    <Image src={imageSrc} width={160} height={30} alt={label} className='rounded-2xl min-w-30 h-40 w-full  lg:h-full xl:h-50 xl:min-w-60 object-cover object-center' />
  )
}

/* ------------------ Presentational ------------------ */
function FeatureCard({ item }: { item: Feature }) {
  return (
    <div
      className="flex flex-col lg:flex-row gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition"
      role="listitem"
      aria-labelledby={`feature-${item.id}`}
    >
      <Thumbnail imageSrc={item.imageSrc} label={item.title} />

      <div className="min-w-0">
        <h3 id={`feature-${item.id}`} className="  md:text-xl lg:text-2xl font-semibold text-[#0095DA]">
          {item.title}
        </h3>
       
        <p className="text-xs md:text-sm 2xl:text-lg text-[#002D42] mt-2">{item.description}</p>
      </div>
    </div>
  )
}

function WeprovideSection() {
  return (
  <div className="min-h-490 md:min-h-[200vh] bg-[#002D42] lg:min-h-[100vh] mt-110 md:mt-0 py-5 relative">
  <div className='w-full bg-[#002D42] h-full relative'>
    <Image
      src="/Assets/Images/we-provide-bg.png"
      alt="we provide section bg"
      height={600}
      width={1800}
      className="w-full md:flex hidden h-[400vh] md:h-[200vh] lg:h-[140vh] 2xl:h-[120vh] object-center"
    />

  <div className= " absolute inset-0 flex items-center justify-center  text-slate-50 mt-240 md:mt-10 2xl:mt-0">
    <div className="w-full mx-auto px-2 md:px-10">
      <div className="mb-8">
        <h1 className="text-5xl lg:text-6xl relative  mb-10 xl:text-7xl font-extrabold leading-tight inline-block">
          <span className="block text-[#62BCFF]">We provide</span>
          <Image src="/Assets/Images/underline2.png" alt="underline" width={200} height={50} className="inline-block absolute ml-4 w-110 mt-"/>
        </h1>

        <p className="mt-6 lg:mt-4 text-xs md:text-sm  2xl:text-xl lg:mb-5 text-slate-200 ">
         a complete cloud-based e-commerce solution designed to power businesses across all industries including clothing, food, electronics, medicines, cosmetics, and groceries. Our platform helps you manage products, track inventory, process secure payments, and handle online orders effortlessly from a single dashboard. Whether you’re running a fashion store, a supermarket, a pharmacy, or an electronics shop, our system ensures smooth operations, real-time insights, and fast performance across all devices. With cloud accessibility, seamless integrations, and dedicated support, we make it easier for you to grow your digital presence and deliver a reliable shopping experience to your customers.
        </p>
      </div>

      <div>
        <div className=" md:px-10 lg:p-6 rounded-2xl shadow-inner">
          <div role="list" className="grid grid-cols-2 md:grid-cols-2 gap-2 md:gap-6">
            {FEATURES.map((f) => (
              <FeatureCard key={f.id} item={f} />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
  </div>

</div>

  )
}

export default WeprovideSection