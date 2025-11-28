"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const handleScroll = () => {
  document.getElementById("about")?.scrollIntoView({
    behavior: "smooth",
  });
};

export default function Header() {
  return (
    <header className="bg-[#002D42] text-white">
      <div className=" mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Image
              src="/Assets/Images/logo.png"
              alt="POS.CLOUD"
              width={120}
              height={40}
            />
          </div>

          <nav className="hidden ml-8 md:flex gap-6 text-lg">
            <Link href="#pricing" onClick={handleScroll} className="hover:underline">Business Type</Link>
            <Link href="#pricing" onClick={handleScroll} className="hover:underline">Plans</Link>
            {/* <a className="hover:underline">Hardware</a>
            <a className="hover:underline">Pricing</a>
            <a className="hover:underline">What's New</a> */}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {/* <button className="text-sm px-3 py-1 rounded-md">Sign in</button> */}
          <button className="bg-white text-[#002D42] text-sm px-3 py-1 rounded-md">Support</button>
        </div>
      </div>
    </header>
  );
}