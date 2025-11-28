"use client";

import Image from "next/image";
import React, { useState } from "react";
import EnquiryModal from "./EnquiryModal";
import { useUserFormStore } from "@/store/useFromStore";

type Plan = {
  title: string;
  subtitle?: string;
  price: string;
  features: string[];
};

const plans: Plan[] = [
  {
    title: "Business Elite",
    subtitle: "Scale Your Business",
    price: "₹1,200/mo",
    features: [
      "Free domain for 1 year",
      "Unlimited storage space",
      "Multi-cloud hosting",
      "Advanced marketing suite",
      "Accept payments",
      "Advanced eCommerce",
      "Scheduling and services",
      "Advanced developer platform",
      // "100 site collaborators"
    ]
  },
  {
    title: "Business",
    subtitle: "Grow your brand",
    price: "₹600/mo",
    features: [
      "Free domain for 1 year",
      "100 GB storage space",
      "Multi-cloud hosting",
      "Standard marketing suite",
      "Accept payments",
      "Standard eCommerce",
      "Scheduling and services",
      // "10 site collaborators"
    ]
  },
  {
    title: "Light",
    subtitle: "Get the basics",
    price: "₹350/mo",
    features: [
      "Free domain for 1 year",
      "2 GB storage space",
      "Multi-cloud hosting",
      "Light marketing suite",
      // "2 site collaborators"
    ]
  }
];

export default function Pricing() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>();
  const submitForm = useUserFormStore((state) => state.submitForm);

 const handleEnquirySubmit = async (data: any) => {
  submitForm({
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,          // ✔ UI phone field
    message: data.message,  // ✔ mapping
  });
};


  const openEnquiry = (planTitle: string) => {
    setSelectedPlan(planTitle);
    setIsModalOpen(true);
  };

  // const handleFormSubmit = (formData: any) => {
  //   console.log("Enquiry Submitted:", {
  //     plan: selectedPlan,
  //     ...formData
  //   });

  //   // You can send this to your backend here
  //   // fetch('/api/enquiry', { method: 'POST', body: JSON.stringify({ plan: selectedPlan, ...formData }) })

  //   alert(`Thank you! Your enquiry for "${selectedPlan}" has been submitted successfully.`);
  // };

  return (
    <>
      <section  className="bg-[#002D42] relative  py-20">
        <div className="py-5">
          <div className="mx-auto px-6 text-center">
            <h2 className="text-white text-3xl lg:text-6xl 2xl:text-7xl">
              Choose the best plan that fits you best
            </h2>
            <p className="text-slate-200 mt-3">
              Flexible and affordable pricing, No locked-in contracts. Upgrade or cancel anytime.
            </p>
            <div className="mt-8">
              <button className="bg-white rounded-full px-16 py-3 font-bold text-[#002D42] text-2xl lg:text-3xl shadow">
                Start for free
              </button>
            </div>
            <div className="mt-6 mb-10 flex flex-wrap justify-center gap-6 text-slate-200 hero-features">
              {["Custom domain", "Reliable web hosting", "User friendly Interface", "24/7 customer care"].map(
                (text, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Image
                      src={`/Assets/Icons/${i === 0 ? "gridicon" : i === 1 ? "material-symbol" : i === 2 ? "user-check" : "streamline"}.png`}
                      alt={text}
                      width={30}
                      height={30}
                    />
                    <span className="text-sm md:text-lg">{text}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div id="pricing" className="max-w-7xl 2xl:max-w-[1500px] rounded-[40px] bg-[#F4F4F4] mx-auto px-6 py-20 -mt-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:px-10 py-5 place-items-center">
            {plans.map((plan) => (
              <div
                key={plan.title}
                className="rounded-[40px] relative w-full max-w-md h-full bg-white pb-28 p-8 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-[#002D42] text-2xl lg:text-3xl font-bold">{plan.title}</h3>
                    {plan.subtitle && <p className="text-sm text-slate-600 mt-1">{plan.subtitle}</p>}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-4xl lg:text-5xl font-bold text-[#002D42]">{plan.price}</div>
                </div>

                <ul className="mt-8 space-y-4 text-slate-700">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Image src="/Assets/Icons/tick.png" alt="check" width={20} height={20} className="mt-0.5 flex-none" />
                      <span className="text-sm lg:text-base">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="absolute left-0 right-0 bottom-0 w-[90%] mx-auto mb-8">
                  <button
                    onClick={() => openEnquiry(plan.title)}
                    className="w-full border-2 border-[#002D42] text-[#002D42] rounded-full px-6 py-4 text-lg lg:text-xl font-semibold hover:bg-[#002D42] hover:text-white transition duration-300"
                  >
                    Click for Enquiry
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs md:text-lg text-slate-300 text-center mt-10 px-6 max-w-5xl mx-auto">
          Displayed prices are for yearly subscriptions, paid in full at the time of purchase. Additional subscription periods are available. Prices do not include applicable taxes.
        </p>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        planTitle={selectedPlan}
          onSubmit={handleEnquirySubmit}
      />
    </>
  );
}