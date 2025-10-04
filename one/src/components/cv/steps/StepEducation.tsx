// src/components/cv/steps/StepEducation.tsx
"use client";
import React, { useState } from "react";

type Edu = { degree: string; school: string; from?: string; to?: string; location?: string };

export default function StepEducation({ formData, setFormData, handleSaveAndNext, setStep }: any) {
  const [edu, setEdu] = useState<Edu>({ degree: "", school: "", from: "", to: "", location: "" });
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const onChange = (e: any) => setEdu({ ...edu, [e.target.name]: e.target.value });

  const save = () => {
    if (!edu.degree && !edu.school) return;
    const list = [...(formData.educations || [])];
    if (editIndex !== null) {
      list[editIndex] = edu;
    } else {
      list.push(edu);
    }
    setFormData({ ...formData, educations: list });
    setEdu({ degree: "", school: "", from: "", to: "", location: "" });
    setEditIndex(null);
  };

  const edit = (idx: number) => {
    setEditIndex(idx);
    setEdu({ ...(formData.educations?.[idx] || {}) });
  };

  const remove = (idx: number) => {
    const list = (formData.educations || []).filter((_: any, i: number) => i !== idx);
    setFormData({ ...formData, educations: list });
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Step 3: Education</h2>

      <div className="grid grid-cols-2 gap-3">
        <input name="degree" placeholder="Degree" value={edu.degree} onChange={onChange} className="p-2 bg-[#111] border border-gray-600 rounded col-span-2"/>
        <input name="school" placeholder="School" value={edu.school} onChange={onChange} className="p-2 bg-[#111] border border-gray-600 rounded col-span-2"/>
        <input name="from" placeholder="From (e.g. 2019)" value={edu.from || ""} onChange={onChange} className="p-2 bg-[#111] border border-gray-600 rounded"/>
        <input name="to" placeholder="To (e.g. 2023)" value={edu.to || ""} onChange={onChange} className="p-2 bg-[#111] border border-gray-600 rounded"/>
        <input name="location" placeholder="Location" value={edu.location || ""} onChange={onChange} className="p-2 bg-[#111] border border-gray-600 rounded col-span-2"/>
      </div>

      <div className="flex gap-4 mt-3">
        <button onClick={save} className="px-4 py-2 bg-blue-600 rounded">{editIndex !== null ? "Update" : "Add"}</button>
        {editIndex !== null && (
          <button onClick={() => { setEditIndex(null); setEdu({ degree: "", school: "", from: "", to: "", location: "" }); }} className="px-4 py-2 bg-gray-600 rounded">Cancel</button>
        )}
      </div>

      <ul className="mt-4 space-y-2">
        {(formData.educations || []).map((e: Edu, i: number) => (
          <li key={i} className="flex items-start justify-between bg-[#0f0f0f] border border-gray-700 rounded p-3">
            <div>
              <div className="font-semibold">{e.degree}</div>
              <div className="text-sm">{e.school}</div>
              <div className="text-xs text-gray-400">
                {(e.from || "")}{(e.from && e.to) ? " – " : ""}{e.to || ""}{e.location ? ` · ${e.location}` : ""}
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => edit(i)} className="text-xs px-2 py-1 bg-amber-600 rounded">Edit</button>
              <button onClick={() => remove(i)} className="text-xs px-2 py-1 bg-red-600 rounded">✕</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex gap-4 mt-6">
        <button onClick={() => setStep(2)} className="px-4 py-2 bg-gray-600 rounded">← Back</button>
        {/* ✅ Save data + move to next */}
        <button onClick={() => { save(); handleSaveAndNext(4); }} className="px-4 py-2 bg-green-600 rounded">
          Save & Continue →
        </button>
      </div>
    </div>
  );
}
