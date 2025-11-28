import Image from 'next/image'
import React from 'react'

function DemoSection() {
  return (
   <div className='max-h-screen relative py-2 md:py-20 xl:px-20 2xl:px-50'>
  <Image
    src={"/Assets/Images/demo.png"}
    alt='demo section bg'
    height={600}
    width={1200}
    className='w-full h-auto'
  />

  {/* <div className='absolute inset-0 flex -mt-10 lg:-mt-40 xl:mt-0 items-center justify-center'>
    <button className='bg-[#002D42] text-white px-12 py-2 rounded-2xl'>
See a demo    </button>
  </div> */}
</div>

  )
}

export default DemoSection