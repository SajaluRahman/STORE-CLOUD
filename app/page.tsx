import ContactSection from "@/components/ContactSection";
import DemoSection from "@/components/DemoSection";
// import Header from "@/componets/Header";
import Hero from "@/components/Hero";
import Pricing from "@/components/pricing";
import PromiseSection from "@/components/PromiseSection";
import WeprovideSection from "@/components/WeprovideSection";
import WhatwedoSection from "@/components/WhatwedoSection";
import Whyyourbussiness from "@/components/Whyyourbussiness";
// import Image from "next/image";

export default function Home() {
  return (
   <main className="overflow-hidden">
   
     <Hero/>
     <DemoSection/>
     <WhatwedoSection/>
     <Whyyourbussiness/>
     <WeprovideSection/>
      <PromiseSection/>
      <Pricing/>
      <ContactSection/>
   </main>
  );
}
