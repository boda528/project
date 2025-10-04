"use client";
import React, { useState } from "react";

export default function StepCustomSections({ formData, setFormData, handleSaveAndNext, setStep }: any) {
  const [section, setSection] = useState({ title: "", subtitle: "", details: "" });

  const handleChange = (e: any) => setSection({ ...section, [e.target.name]: e.target.value });

  const saveSection = () => {
    if (section.title) {
      setFormData({
        ...formData,
        custom_sections: [...(formData.custom_sections || []), section],
      });
      setSection({ title: "", subtitle: "", details: "" });
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Step 7: Custom Sections</h2>
      <input name="title" placeholder="Section Title" value={section.title} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <input name="subtitle" placeholder="Subtitle" value={section.subtitle} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <textarea name="details" placeholder="Details" value={section.details} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>

      <div className="flex gap-4 mt-6">
        <button onClick={() => setStep(6)} className="px-4 py-2 bg-gray-600 rounded">← Back</button>
        <button onClick={() => { saveSection(); handleSaveAndNext(8); }} className="px-4 py-2 bg-green-600 rounded">Finish & View CV →</button>
      </div>
    </div>
  );
}
