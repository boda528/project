"use client";

import Image from "next/image";
import Link from "next/link";

export default function OnboardingNavbar({
  activeStep = "Company Info",
  progress = "0%",
}) {
  const steps = [
    { key: "Company Info", label: "Company Info", path: "/employer/onboarding/step1", icon: "ri-building-line" },
    { key: "Founding Info", label: "Founding Info", path: "/employer/onboarding/step2", icon: "ri-lightbulb-line" },
    { key: "Social Media Profile", label: "Social Media Profile", path: "/employer/onboarding/step4", icon: "ri-share-line" },
    { key: "Contact", label: "Contact", path: "/employer/onboarding/step3", icon: "ri-phone-line" },
    { key: "Completed", label: "Completed", path: "/employer/onboarding/step5", icon: "ri-check-line" },
  ];

  return (
    <header className="w-full flex flex-col border-b border-gray-700">
      {/* Top bar with logo */}
      <div className="w-full flex justify-between items-center px-10 py-6">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="logo" width={40} height={40} />
          <span className="font-bold text-xl text-white">AI EMPLOYEMEN</span>
        </div>
      </div>

      {/* Steps */}
      <nav className="flex justify-center gap-12 px-10 pb-4">
        {steps.map((step) => (
          <Link
            key={step.key}
            href={step.path}
            className={`flex items-center gap-2 text-sm px-3 py-2 rounded-md transition ${
              activeStep === step.key
                ? "text-green-500 font-bold"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <i className={step.icon}></i>
            <span>{step.label}</span>
          </Link>
        ))}
      </nav>

      {/* Progress Bar */}
      <div className="h-1 bg-gray-700">
        <div
          className="h-1 bg-green-500 transition-all duration-300"
          style={{ width: progress }}
        />
      </div>
    </header>
  );
}
