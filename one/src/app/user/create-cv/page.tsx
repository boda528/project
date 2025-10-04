"use client";
import React, { useState, useEffect } from "react";
import CvFormStep from "@/components/cv/CvFormStep";
import CvPreview from "@/components/cv/CvPreview";
import Navbar from "@/components/user/Navbar";
import Footer from "@/components/user/Footer";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function CreateCvPage() {
  const [formData, setFormData] = useState<any>({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
    objective: "",
    skills: [],
    educations: [],
    experiences: [],
    projects: [],
    custom_sections: [],
  });

  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [cvId, setCvId] = useState<number | null>(null);

  useEffect(() => {
    const fetchExistingCV = async () => {
      const token = localStorage.getItem("access");
      if (!token) return;

      try {
        const res = await fetch(`${API_BASE_URL}/api/cvs/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok && data.length > 0) {
          setCvId(data[0].id);
          setFormData({
            first_name: data[0].first_name || "",
            last_name: data[0].last_name || "",
            email: data[0].email || "",
            phone: data[0].phone || "",
            location: data[0].location || "",
            linkedin: data[0].linkedin || "",
            website: data[0].website || "",
            objective: data[0].objective || "",
            skills: data[0].skills || [],
            educations: data[0].educations || [],
            experiences: data[0].experiences || [],
            projects: data[0].projects || [],
            custom_sections: data[0].custom_sections || [],
          });
        }
      } catch (err) {
        console.error("⚠️ Failed to fetch existing CV:", err);
      }
    };

    fetchExistingCV();
  }, []);

  const handleSaveAndNext = async (nextStep: number) => {
    try {
      const token = localStorage.getItem("access");
      if (!token) {
        alert("⚠️ You must login first.");
        window.location.href = "/auth/login";
        return;
      }

      const url = cvId ? `${API_BASE_URL}/api/cvs/${cvId}/` : `${API_BASE_URL}/api/cvs/`;

      const res = await fetch(url, {
        method: cvId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setCvId(data.id);
        localStorage.setItem("cvData", JSON.stringify(data));

        if (nextStep <= 6) {
          setStep(nextStep);
        } else {
          window.location.href = "/user/create-cv/FinalCV";
        }
      } else {
        setMessage("❌ Error: " + JSON.stringify(data));
      }
    } catch (err: any) {
      setMessage("⚠️ Something went wrong: " + err.message);
    }
  };

  return (
    <main className="bg-black min-h-screen text-white flex flex-col">
      <Navbar />

      <div className="flex-1 flex">
        <div className="w-full lg:w-1/2 border-r border-gray-700 p-6 overflow-y-auto">
          <CvFormStep
            step={step}
            setStep={setStep}
            formData={formData}
            setFormData={setFormData}
            handleSaveAndNext={handleSaveAndNext}
          />
          {message && <p className="mt-3 text-sm text-red-400">{message}</p>}
        </div>

        <div className="hidden lg:block lg:w-1/2 bg-white text-black p-6 overflow-y-auto">
          <div id="cv-preview">
            <CvPreview data={formData} />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
