"use client";

import React from "react";
import { cn } from "@/lib/utils"; // لو عندك util classnames
import { CheckCircle } from "lucide-react";

interface Step {
  key: string;
  label: string;
  icon: string;
}

export default function EmployerOnboardingNavbar({
  activeStep,
  progress,
}: {
  activeStep: string;
  progress: string;
}) {
  const steps: Step[] = [
    { key: "Company Info", label: "Company Info", icon: "ri-building-line" },
    { key: "Founding Info", label: "Founding Info", icon: "ri-lightbulb-line" },
    { key: "Social Media Profile", label: "Social Media", icon: "ri-share-line" },
    { key: "Contact", label: "Contact", icon: "ri-phone-line" },
    { key: "Completed", label: "Completed", icon: "ri-check-line" },
  ];

  return (
    <header className="w-full flex justify-between items-center px-10 py-6 border-b border-gray-700">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <span className="font-bold text-xl text-white">CareerBridge Employer</span>
      </div>

      {/* Steps */}
      <nav className="flex items-center gap-8">
        {steps.map((step) => (
          <div key={step.key} className="flex flex-col items-center">
            <i
              className={cn(
                `ri ${step.icon} text-xl`,
                activeStep === step.key ? "text-green-500" : "text-gray-500"
              )}
            />
            <span
              className={cn(
                "text-xs mt-1",
                activeStep === step.key ? "text-green-500 font-semibold" : "text-gray-400"
              )}
            >
              {step.label}
            </span>
          </div>
        ))}
      </nav>

      {/* Progress Bar */}
      <div className="w-40 h-2 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-green-500 transition-all duration-300"
          style={{ width: progress }}
        ></div>
      </div>
    </header>
  );
}
