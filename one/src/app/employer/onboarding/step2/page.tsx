"use client";

import { useState, useEffect } from "react";
import Button from "@/components/Button";
import OnboardingNavbar from "@/components/OnboardingNavbar";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function Step2FoundingInfo() {
  const [organizationType, setOrganizationType] = useState("");
  const [industryType, setIndustryType] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [year, setYear] = useState("");
  const [website, setWebsite] = useState("");
  const [vision, setVision] = useState("");

  // ✅ Prefill from backend
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("access");
      if (!token) return;

      try {
        const res = await fetch(`${API_BASE_URL}/api/company-profiles/1/`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          const data = await res.json();
          setOrganizationType(data.organization_type || "");
          setIndustryType(data.industry_type || "");
          setTeamSize(data.team_size || "");
          setYear(data.year_of_establishment || "");
          setWebsite(data.company_website || "");
          setVision(data.vision || "");
        }
      } catch (err) {
        console.error("❌ Failed to fetch founding info:", err);
      }
    };

    fetchProfile();
  }, []);

  const handleSave = async () => {
    const token = localStorage.getItem("access");
    if (!token) {
      alert("⚠️ Please login first");
      return;
    }

    try {
      // ✅ FormData to support backend parsers
      const formData = new FormData();
      formData.append("organization_type", organizationType);
      formData.append("industry_type", industryType);
      formData.append("team_size", teamSize);
      formData.append("year_of_establishment", year);
      formData.append("company_website", website);
      formData.append("vision", vision);

      const res = await fetch(`${API_BASE_URL}/api/company-profiles/1/`, {
        method: "PATCH", // ✅ update only provided fields
        headers: { Authorization: `Bearer ${token}` }, // ❌ don't set Content-Type manually
        body: formData,
      });

      if (res.ok) {
        // ✅ بعد الحفظ يروح مباشرةً على Social Media Profile (Step4)
        window.location.href = "/employer/onboarding/step4";
      } else {
        const errorText = await res.text();
        console.error("❌ Backend Error:", errorText);
        alert("❌ Failed to save founding info: " + errorText);
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center">
      {/* Navbar */}
      <OnboardingNavbar activeStep="Founding Info" progress="25%" />

      <main className="bg-black w-full max-w-5xl px-10 mt-10">
        <form className="space-y-6">
          <div className="grid grid-cols-3 gap-6">
            <div>
              <label className="block mb-2 text-gray-300 text-sm">
                Organization Type
              </label>
              <input
                type="text"
                value={organizationType}
                onChange={(e) => setOrganizationType(e.target.value)}
                placeholder="Enter organization type"
                className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white focus:border-green-500"
              />
            </div>
            <div>
              <label className="block mb-2 text-gray-300 text-sm">
                Industry Types
              </label>
              <input
                type="text"
                value={industryType}
                onChange={(e) => setIndustryType(e.target.value)}
                placeholder="Enter industry"
                className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white focus:border-green-500"
              />
            </div>
            <div>
              <label className="block mb-2 text-gray-300 text-sm">
                Team Size
              </label>
              <input
                type="number"
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                placeholder="Enter team size"
                className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white focus:border-green-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-gray-300 text-sm">
                Year of Establishment
              </label>
              <input
                type="date"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white focus:border-green-500"
              />
            </div>
            <div>
              <label className="block mb-2 text-gray-300 text-sm">
                Company Website
              </label>
              <input
                type="url"
                placeholder="Website url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white focus:border-green-500"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-gray-300 text-sm">
              Company Vision
            </label>
            <textarea
              rows={5}
              placeholder="Tell us about your company vision."
              value={vision}
              onChange={(e) => setVision(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-black border border-gray-600 text-white focus:border-green-500"
            ></textarea>
          </div>

          <div className="flex justify-between">
            <Button
              type="button"
              variant="secondary"
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                event.preventDefault();
                window.location.href = "/employer/onboarding/step1";
              }}
            >
              ← Previous
            </Button>
            <Button
              type="button"
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                event.preventDefault();
                handleSave();
              }}
            >
              Save & Next →
            </Button>
          </div>
        </form>
      </main>

      <footer className="w-full mt-16 py-4 text-center text-gray-500 text-sm border-t border-gray-700">
        © 2025 CareerBridge - Job Portal. All rights reserved
      </footer>
    </div>
  );
}
