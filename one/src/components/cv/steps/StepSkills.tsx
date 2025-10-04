// src/components/cv/steps/StepSkills.tsx
"use client";
import React, { useState } from "react";

export default function StepSkills({ formData, setFormData, handleSaveAndNext, setStep }: any) {
  const [skill, setSkill] = useState("");
  const skills: string[] = Array.isArray(formData.skills) ? formData.skills : [];

  const add = () => {
    if (!skill) return;
    setFormData({ ...formData, skills: [...skills, skill] });
    setSkill("");
  };

  const remove = (idx: number) => {
    setFormData({ ...formData, skills: skills.filter((_: any, i: number) => i !== idx) });
  };

  const edit = (idx: number, value: string) => {
    const copy = [...skills];
    copy[idx] = value;
    setFormData({ ...formData, skills: copy });
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Step 4: Skills</h2>

      <div className="flex gap-3 mb-3">
        <input value={skill} onChange={(e) => setSkill(e.target.value)} placeholder="Skill" className="flex-1 p-2 bg-[#111] border border-gray-600 rounded"/>
        <button onClick={add} className="px-4 bg-blue-600 rounded">+ Add</button>
      </div>

      <ul className="space-y-2">
        {skills.map((s: string, i: number) => (
          <li key={i} className="flex items-center gap-2 bg-[#0f0f0f] border border-gray-700 rounded p-2">
            <input
              value={s}
              onChange={(e) => edit(i, e.target.value)}
              className="flex-1 p-2 bg-[#111] border border-gray-600 rounded"
            />
            <button onClick={() => remove(i)} className="text-xs px-2 py-1 bg-red-600 rounded">✕</button>
          </li>
        ))}
      </ul>

      <div className="flex gap-4 mt-6">
        <button onClick={() => setStep(3)} className="px-4 py-2 bg-gray-600 rounded">← Back</button>
        <button onClick={() => handleSaveAndNext(5)} className="px-4 py-2 bg-green-600 rounded">Save & Continue →</button>
      </div>
    </div>
  );
}
