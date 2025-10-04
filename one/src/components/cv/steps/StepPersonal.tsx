// src/components/cv/steps/StepPersonal.tsx
"use client";
import React from "react";

export default function StepPersonal({ formData, setFormData, setStep, handleSaveAndNext }: any) {
  const handleChange = (e: any) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Step 1: Personal Information</h2>
      <input name="first_name" placeholder="First Name" value={formData.first_name || ""} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <input name="last_name" placeholder="Last Name" value={formData.last_name || ""} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <input name="email" placeholder="Email" value={formData.email || ""} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <input name="phone" placeholder="Phone" value={formData.phone || ""} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <input name="location" placeholder="Location" value={formData.location || ""} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <input name="linkedin" placeholder="LinkedIn" value={formData.linkedin || ""} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <input name="website" placeholder="Website" value={formData.website || ""} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>

      <div className="flex gap-4 mt-4">
        <button onClick={() => handleSaveAndNext(2)} className="px-4 py-2 bg-green-600 rounded">Save & Continue →</button>
      </div>
    </div>
  );
}
