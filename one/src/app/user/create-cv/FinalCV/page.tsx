"use client";
import React, { useEffect, useState } from "react";
import CvPreview from "@/components/cv/CvPreview";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function FinalCVPage() {
  const [cvData, setCvData] = useState<any>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchCV = async () => {
      const token = localStorage.getItem("access");
      if (!token) {
        window.location.href = "/auth/login";
        return;
      }

      try {
        const res = await fetch(`${API_BASE_URL}/api/cvs/`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const text = await res.text();
        let data;
        try {
          data = JSON.parse(text);
        } catch {
          setMessage("⚠️ Backend did not return JSON:\n" + text);
          return;
        }

        if (res.ok && data.length > 0) {
          setCvData(data[0]); // ✅ أول CV للمستخدم
        } else {
          const local = localStorage.getItem("cvData");
          if (local) setCvData(JSON.parse(local));
          else setMessage("⚠️ No CV data found.");
        }
      } catch (err: any) {
        setMessage("⚠️ Failed to load CV: " + err.message);
      }
    };

    fetchCV();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-6">Your Final CV</h1>

      <div id="cv-preview" className="bg-white text-black w-full max-w-3xl p-6 rounded shadow-md">
        {cvData ? <CvPreview data={cvData} /> : <p>{message || "⚠️ Loading CV data..."}</p>}
      </div>

      <div className="flex gap-6 mt-6">
        <button
          onClick={() => (window.location.href = "/user/cv-analysis")}
          className="px-6 py-3 bg-green-600 text-white font-bold rounded hover:bg-green-700"
        >
          CV Analysis
        </button>
      </div>
    </div>
  );
}
