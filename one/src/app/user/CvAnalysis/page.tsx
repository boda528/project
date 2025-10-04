"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/user/Navbar";
import Footer from "@/components/user/Footer";

export default function CvAnalysisPage() {
  const [analysis, setAnalysis] = useState<string>("⏳ Analyzing your CV...");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const analyzeCV = async () => {
      try {
        // 🧠 النص اللي هيتم تحليله — لاحقًا ممكن تجيبه من بيانات المستخدم أو ملف الـCV
        const cvText = `Experienced software engineer skilled in Python, Django, and machine learning.`;

        // 🔗 رابط الـ API الخاص بالباك (Django)
        const response = await fetch("http://127.0.0.1:8000/api/analyze-cv/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text: cvText }),
        });

        const data = await response.json();

        // ✅ تحليل النتيجة القادمة من الـ AI
        if (data.error) {
          setAnalysis("❌ Error: " + data.error);
        } else if (Array.isArray(data) && data[0]?.generated_text) {
          setAnalysis(data[0].generated_text);
        } else {
          setAnalysis(JSON.stringify(data, null, 2));
        }
      } catch (error) {
        setAnalysis("❌ Failed to connect to AI server. Make sure backend is running.");
      } finally {
        setLoading(false);
      }
    };

    analyzeCV();
  }, []);

  // 🟢 نفس دالة تحميل الـ PDF السابقة
  const handleDownload = async () => {
    const { jsPDF } = await import("jspdf");
    const html2canvas = (await import("html2canvas")).default;

    const input = document.getElementById("cv-preview");
    if (!input) {
      alert("❌ CV preview not found!");
      return;
    }

    const canvas = await html2canvas(input as HTMLElement, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position -= pageHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save("MyCV.pdf");
  };

  return (
    <main className="bg-black min-h-screen text-white flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="bg-[#111] shadow-xl rounded-2xl w-full max-w-6xl h-[90vh] flex flex-col">
          {/* Title */}
          <div className="p-6 border-b border-gray-800 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-green-400 flex items-center gap-2">
                🤖 AI CV Analysis
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                Personalized feedback on your CV using AI model
              </p>
            </div>
            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="px-5 py-2 bg-blue-600 rounded hover:bg-blue-700 text-white font-semibold"
            >
              Download CV
            </button>
          </div>

          {/* Analysis Box */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div id="cv-preview" className="flex items-start gap-3">
              <span className="text-green-400 text-xl mt-1">🤖</span>
              <div className="bg-green-900/30 text-green-100 rounded-xl p-5 text-lg leading-relaxed whitespace-pre-line w-full">
                {loading ? "⏳ Analyzing your CV..." : analysis}
              </div>
            </div>
          </div>

          {/* Bottom Button */}
          <div className="p-4 border-t border-gray-800 flex justify-center">
            <button
              disabled={loading}
              className={`px-10 py-4 rounded-xl font-semibold text-lg transition ${
                loading
                  ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700 text-white"
              }`}
              onClick={() => router.push("/user/jobs")}
            >
              {loading ? "Analyzing..." : "Find Your Job"}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}