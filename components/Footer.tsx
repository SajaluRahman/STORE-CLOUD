import Image from "next/image";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#002D42] text-white mt-10">
      {/* <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-6">
        <div>
          <h4 className="text-2xl font-bold">We're all ears and ready to help</h4>
          <p className="mt-3 text-slate-200">We are always available to answer your questions about features, sales, support, implementation, and more.</p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="bg-white/10 rounded p-4">
            <div className="text-sm">For immediate assistance</div>
            <div className="font-semibold mt-2">Call : 1023456780</div>
            <div className="font-semibold">3251585853</div>
          </div>

          <div className="bg-white/10 rounded p-4">
            <div className="text-sm">Mail Us</div>
            <div className="font-semibold mt-2">pos.cloud@gmail.com</div>
            <div className="font-semibold">pos.cloud@gmail.com</div>
          </div>
        </div>

        <div className="flex flex-col justify-end text-sm text-slate-200">
          <div className="mb-3">© {new Date().getFullYear()} POS.CLOUD</div>
          <div>Privacy • Terms • Help</div>
        </div>
      </div> */}
      <div className="py-10 flex justify-center">
        <Image
          src="/Assets/Images/logo.png"
          alt="POS.CLOUD Logo"
          width={250}
          height={150}
        />
      </div>
    </footer>
  );
}