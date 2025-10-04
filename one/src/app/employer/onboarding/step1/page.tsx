"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import OnboardingNavbar from "@/components/OnboardingNavbar";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function Step1CompanyInfo() {
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [about, setAbout] = useState("");

  // ✅ Load existing data
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("access");
      if (!token) return;
      try {
        const res = await fetch(`${API_BASE_URL}/api/company-profiles/1/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setCompanyName(data.company_name || "");
          setAbout(data.company_description || "");
          if (data.company_logo) {
            setLogoPreview(API_BASE_URL + data.company_logo);
          }
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  // ✅ handle file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("❌ Only image files are allowed");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("❌ File size must be less than 5MB");
        return;
      }
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  // ✅ save to backend
  const handleSave = async () => {
    const token = localStorage.getItem("access");
    if (!token) return alert("⚠️ Please login first");

    const formData = new FormData();
    formData.append("company_name", companyName);
    formData.append("company_description", about);
    if (logoFile) formData.append("company_logo", logoFile);

    try {
      const res = await fetch(`${API_BASE_URL}/api/company-profiles/1/`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (res.ok) {
        window.location.href = "/employer/onboarding/step2";
      } else {
        alert("❌ Failed to save company info");
      }
    } catch {
      alert("⚠️ Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center">
      <OnboardingNavbar activeStep="Company Info" progress="0%" />

      <main className="bg-black w-full max-w-5xl px-10 mt-8">
        <form className="space-y-6">
          <label className="border border-gray-600 rounded-md h-60 flex flex-col justify-center items-center text-center cursor-pointer">
            {logoPreview ? (
              <img src={logoPreview} alt="Logo Preview" className="h-full w-full object-contain rounded-md" />
            ) : (
              <>
                <Image src="/Image 47.png" alt="upload" width={40} height={40} />
                <p className="mt-2 text-gray-400 text-sm">
                  Upload logo or banner <br />
                  <span className="text-xs">Best size larger than 400px. Max 5MB.</span>
                </p>
              </>
            )}
            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </label>

          <div>
            <label className="block mb-2 text-gray-300 text-sm">Company Name</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Enter company name"
              className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white"
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-300 text-sm">About Us</label>
            <textarea
              rows={5}
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              placeholder="Write about your company..."
              className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white"
            />
          </div>

          <Button
  type="button"
  onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    handleSave();
  }}
>
  Save & Next →
</Button>
        </form>
      </main>
    </div>
  );
}
