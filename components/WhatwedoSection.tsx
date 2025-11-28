import Image from 'next/image'
import React from 'react'

function WhatwedoSection() {
  return (
    <div className='h-auto relative'>
      <Image src={"/Assets/Images/bannerbg.png"} alt='what we do bg' height={700} width={1600} className='w-full h-[60vh] lg:h-auto'/>
      <div className='absolute   inset-0 flex items-center justify-center'>
        <div className='pl-10 xl:pl-30 h-full flex justify-center py-8 2xl:py-20'>
           <div>
           <div className='relative'>
              <h3 className= ' text-5xl xl:text-6xl 2xl:text-7xl mb-5 xl:mb-20 text-[#62BCFF]'>What We Do</h3>
              <Image src={"/Assets/Images/underline.png"} alt='decorative line' height={50} width={200} className='absolute xl:top-16 top-12 left-25 xl:left-30 2xl:left-50'/>
           </div>
            <p className='text-white xl:max-w-[80%]'>We provide a powerful cloud-based e-commerce platform that helps businesses create, manage, and grow their online stores with ease. From product listings and inventory management to secure payments and real-time analytics, we deliver everything you need to run a successful online business. Our system centralizes your operations, automates daily tasks, and ensures your store performs smoothly across all devices. With seamless integrations, dedicated support, and continuous updates, we help you stay ahead in the digital marketplace faster, smarter, and more efficiently.</p>
        
           </div>
           </div>
        <div>
            <Image src={"/Assets/Images/storeimg.png"} alt='what we do illustration' height={400} width={1800} className='w-800 hidden md:block mt-65 lg:mt-15 xl:mt-28 2xl:mt-35 h-auto'/>
        </div>
      </div>
        
    </div>
  )
}

export default WhatwedoSection