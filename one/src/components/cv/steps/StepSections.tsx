// src/components/cv/steps/StepSections.tsx
"use client";
import React, { useState } from "react";

type Item = { title: string; subtitle?: string; details?: string; from?: string; to?: string; location?: string };
type Section = { section_name: string; items: Item[] };

export default function StepSections({ formData, setFormData, handleSaveAndNext, setStep }: any) {
  const [sectionName, setSectionName] = useState("");
  const [item, setItem] = useState<Item>({ title: "", subtitle: "", details: "", from: "", to: "", location: "" });
  const [currentItems, setCurrentItems] = useState<Item[]>([]);
  const [editSecIndex, setEditSecIndex] = useState<number | null>(null);
  const [editItemIndex, setEditItemIndex] = useState<number | null>(null);

  const sections: Section[] = Array.isArray(formData.custom_sections) ? formData.custom_sections : [];

  const addOrUpdateItem = () => {
    if (!item.title) return;
    const list = [...currentItems];
    if (editItemIndex !== null) list[editItemIndex] = item;
    else list.push(item);
    setCurrentItems(list);
    setItem({ title: "", subtitle: "", details: "", from: "", to: "", location: "" });
    setEditItemIndex(null);
  };

  const removeItem = (idx: number) => setCurrentItems(currentItems.filter((_, i) => i !== idx));

  const editItem = (idx: number) => {
    setEditItemIndex(idx);
    setItem({ ...(currentItems[idx] || {}) });
  };

  const saveSection = () => {
    if (!sectionName) return;
    const newSection: Section = { section_name: sectionName, items: currentItems };
    const copy = [...sections];
    if (editSecIndex !== null) copy[editSecIndex] = newSection;
    else copy.push(newSection);

    setFormData({ ...formData, custom_sections: copy });
    // reset
    setSectionName("");
    setCurrentItems([]);
    setItem({ title: "", subtitle: "", details: "", from: "", to: "", location: "" });
    setEditItemIndex(null);
    setEditSecIndex(null);
  };

  const editSection = (idx: number) => {
    setEditSecIndex(idx);
    setSectionName(sections[idx].section_name);
    setCurrentItems(sections[idx].items || []);
  };

  const removeSection = (idx: number) => {
    setFormData({ ...formData, custom_sections: sections.filter((_, i) => i !== idx) });
    if (editSecIndex === idx) {
      setSectionName("");
      setCurrentItems([]);
      setEditSecIndex(null);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Step 6: Custom Sections (Certificates, Awards, Projects...)</h2>

      <input
        placeholder="Section Name (e.g., Certificates)"
        value={sectionName}
        onChange={(e) => setSectionName(e.target.value)}
        className="w-full p-2 mb-3 bg-[#111] border border-gray-600 rounded"
      />

      <div className="grid grid-cols-2 gap-3">
        <input name="title" placeholder="Item Title" value={item.title} onChange={(e)=>setItem({...item, title: e.target.value})} className="p-2 bg-[#111] border border-gray-600 rounded col-span-2"/>
        <input name="subtitle" placeholder="Subtitle" value={item.subtitle || ""} onChange={(e)=>setItem({...item, subtitle: e.target.value})} className="p-2 bg-[#111] border border-gray-600 rounded col-span-2"/>
        <input name="from" placeholder="From" value={item.from || ""} onChange={(e)=>setItem({...item, from: e.target.value})} className="p-2 bg-[#111] border border-gray-600 rounded"/>
        <input name="to" placeholder="To" value={item.to || ""} onChange={(e)=>setItem({...item, to: e.target.value})} className="p-2 bg-[#111] border border-gray-600 rounded"/>
        <input name="location" placeholder="Location" value={item.location || ""} onChange={(e)=>setItem({...item, location: e.target.value})} className="p-2 bg-[#111] border border-gray-600 rounded col-span-2"/>
        <textarea name="details" placeholder="Details" value={item.details || ""} onChange={(e)=>setItem({...item, details: e.target.value})} className="p-2 bg-[#111] border border-gray-600 rounded col-span-2"/>
      </div>

      <div className="flex gap-3 mt-3">
        <button onClick={addOrUpdateItem} className="px-4 py-2 bg-blue-600 rounded">
          {editItemIndex !== null ? "Update Item" : "Add Item"}
        </button>
        {editItemIndex !== null && (
          <button onClick={() => { setEditItemIndex(null); setItem({ title: "", subtitle: "", details: "", from: "", to: "", location: "" }); }} className="px-4 py-2 bg-gray-600 rounded">Cancel</button>
        )}
      </div>

      <ul className="mt-3 space-y-2">
        {currentItems.map((it, i) => (
          <li key={i} className="flex items-start justify-between bg-[#0f0f0f] border border-gray-700 rounded p-3">
            <div>
              <div className="font-semibold">{it.title}</div>
              <div className="text-xs text-gray-400">
                {(it.from || "")}{(it.from && it.to) ? " – " : ""}{it.to || ""}{it.location ? ` · ${it.location}` : ""}
              </div>
              {it.subtitle && <div className="italic">{it.subtitle}</div>}
              {it.details && <div>{it.details}</div>}
            </div>
            <div className="flex gap-2">
              <button onClick={() => editItem(i)} className="text-xs px-2 py-1 bg-amber-600 rounded">Edit</button>
              <button onClick={() => removeItem(i)} className="text-xs px-2 py-1 bg-red-600 rounded">✕</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex gap-3 mt-4">
        <button onClick={saveSection} className="px-4 py-2 bg-green-600 rounded">
          {editSecIndex !== null ? "Update Section" : "Save Section"}
        </button>
        {editSecIndex !== null && (
          <button onClick={() => { setEditSecIndex(null); setSectionName(""); setCurrentItems([]); }} className="px-4 py-2 bg-gray-600 rounded">
            Cancel
          </button>
        )}
      </div>

      <h3 className="mt-6 font-bold">Saved Sections</h3>
      <ul className="mt-2 space-y-2">
        {sections.map((sec: Section, i: number) => (
          <li key={i} className="flex items-start justify-between bg-[#0f0f0f] border border-gray-700 rounded p-3">
            <div>
              <div className="font-semibold">{sec.section_name}</div>
              <div className="text-xs text-gray-400">{sec.items?.length || 0} item(s)</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => editSection(i)} className="text-xs px-2 py-1 bg-amber-600 rounded">Edit</button>
              <button onClick={() => removeSection(i)} className="text-xs px-2 py-1 bg-red-600 rounded">✕</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex gap-4 mt-6">
        <button onClick={() => setStep(5)} className="px-4 py-2 bg-gray-600 rounded">← Back</button>
        <button onClick={() => handleSaveAndNext(7)} className="px-4 py-2 bg-green-600 rounded">Finish & Final CV →</button>
      </div>
    </div>
  );
}
