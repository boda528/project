"use client";
import React, { useState } from "react";

type Exp = { role: string; company: string; location?: string; from?: string; to?: string; tasks: string[] };

export default function StepExperience({ formData, setFormData, handleSaveAndNext, setStep }: any) {
  const [exp, setExp] = useState<Exp>({ role: "", company: "", location: "", from: "", to: "", tasks: [] });
  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const list: Exp[] = Array.isArray(formData.experiences) ? formData.experiences : [];

  const change = (e: any) => setExp({ ...exp, [e.target.name]: e.target.value });

  const addTask = () => {
    if (!task) return;
    setExp({ ...exp, tasks: [...(exp.tasks || []), task] });
    setTask("");
  };

  const removeTask = (idx: number) => {
    setExp({ ...exp, tasks: (exp.tasks || []).filter((_, i) => i !== idx) });
  };

  const save = () => {
    if (!exp.role && !exp.company) return;
    const copy = [...list];
    if (editIndex !== null) copy[editIndex] = exp;
    else copy.push(exp);
    setFormData({ ...formData, experiences: copy });
    setExp({ role: "", company: "", location: "", from: "", to: "", tasks: [] });
    setTask("");
    setEditIndex(null);
  };

  const edit = (idx: number) => {
    setEditIndex(idx);
    setExp({ ...(list[idx] || { role: "", company: "", location: "", from: "", to: "", tasks: [] }) });
    setTask("");
  };

  const remove = (idx: number) => {
    setFormData({ ...formData, experiences: list.filter((_, i) => i !== idx) });
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Step 5: Experience</h2>

      <input name="role" placeholder="Role" value={exp.role} onChange={change} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>
      <input name="company" placeholder="Company" value={exp.company} onChange={change} className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"/>

      <div className="grid grid-cols-2 gap-3">
        <input name="from" placeholder="From (e.g. 2021-01)" value={exp.from || ""} onChange={change} className="p-2 bg-[#111] border border-gray-600 rounded"/>
        <input name="to" placeholder="To (e.g. 2023-06)" value={exp.to || ""} onChange={change} className="p-2 bg-[#111] border border-gray-600 rounded"/>
        <input name="location" placeholder="Location" value={exp.location || ""} onChange={change} className="col-span-2 p-2 bg-[#111] border border-gray-600 rounded"/>
      </div>

      <div className="flex gap-3 my-3">
        <input placeholder="Task / Achievement" value={task} onChange={(e) => setTask(e.target.value)} className="flex-1 p-2 bg-[#111] border border-gray-600 rounded"/>
        <button onClick={addTask} className="px-4 bg-blue-600 rounded">+ Task</button>
      </div>

      {Array.isArray(exp.tasks) && exp.tasks.length > 0 && (
        <ul className="list-disc ml-6 mb-3">
          {exp.tasks.map((t, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="flex-1">{t}</span>
              <button onClick={() => removeTask(i)} className="text-xs px-2 py-0.5 bg-red-600 rounded">✕</button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex gap-3">
        <button onClick={save} className="px-4 py-2 bg-blue-600 rounded">{editIndex !== null ? "Update" : "Add"}</button>
        {editIndex !== null && (
          <button onClick={() => { setEditIndex(null); setExp({ role: "", company: "", location: "", from: "", to: "", tasks: [] }); setTask(""); }} className="px-4 py-2 bg-gray-600 rounded">Cancel</button>
        )}
      </div>

      <ul className="mt-4 space-y-2">
        {list.map((e: Exp, i: number) => (
          <li key={i} className="flex items-start justify-between bg-[#0f0f0f] border border-gray-700 rounded p-3">
            <div>
              <div className="font-semibold">{e.role}</div>
              <div className="italic">{e.company}</div>
              <div className="text-xs text-gray-400">
                {(e.from || "")}{(e.from && e.to) ? " – " : ""}{e.to || ""}{e.location ? ` · ${e.location}` : ""}
              </div>
              {Array.isArray(e.tasks) && e.tasks.length > 0 && (
                <ul className="list-disc ml-6">{e.tasks.map((t: string, j: number) => <li key={j}>{t}</li>)}</ul>
              )}
            </div>
            <div className="flex gap-2">
              <button onClick={() => edit(i)} className="text-xs px-2 py-1 bg-amber-600 rounded">Edit</button>
              <button onClick={() => remove(i)} className="text-xs px-2 py-1 bg-red-600 rounded">✕</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex gap-4 mt-6">
        <button onClick={() => setStep(4)} className="px-4 py-2 bg-gray-600 rounded">← Back</button>
        <button onClick={() => { save(); handleSaveAndNext(6); }} className="px-4 py-2 bg-green-600 rounded">
          Save & Continue →
        </button>
      </div>
    </div>
  );
}
