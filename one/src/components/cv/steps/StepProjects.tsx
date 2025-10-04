"use client";
import React, { useState } from "react";

export default function StepProjects({ formData, setFormData, handleSaveAndNext, setStep }: any) {
  const [project, setProject] = useState({ title: "", desc: "", from: "", to: "" });

  const handleChange = (e: any) => setProject({ ...project, [e.target.name]: e.target.value });

  const saveProject = () => {
    if (project.title) {
      setFormData({
        ...formData,
        projects: [...(formData.projects || []), project],
      });
      setProject({ title: "", desc: "", from: "", to: "" });
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Step 6: Projects</h2>
      <input name="title" placeholder="Project Title" value={project.title} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <textarea name="desc" placeholder="Project Description" value={project.desc} onChange={handleChange} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <div className="flex gap-4 mt-6">
        <button onClick={() => setStep(5)} className="px-4 py-2 bg-gray-600 rounded">← Back</button>
        <button onClick={() => { saveProject(); handleSaveAndNext(7); }} className="px-4 py-2 bg-green-600 rounded">Save & Continue →</button>
      </div>
    </div>
  );
}
