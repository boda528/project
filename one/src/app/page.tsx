"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";   // ✅ مهم علشان التنقل بين الصفحات

export default function Home() {
  const [showMsg, setShowMsg] = useState(false);

  useEffect(() => {
    // رسالة ترحيب بعد ثانية
    const timer = setTimeout(() => {
      setShowMsg(true);
      setTimeout(() => setShowMsg(false), 4000);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="bg-black min-h-screen text-white flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-20 flex items-center px-8 z-50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-500 border border-white/20" />
          <span className="text-green-500 font-bold text-xl">
            AI Employment Analyzer
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 pt-28 md:pt-32 gap-12 mb-16">
        {/* Left */}
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold leading-snug mb-4">
            Build Your{" "}
            <span className="text-blue-400 hover:text-green-500 transition-colors">
              Perfect Resume
            </span>{" "}
            in Minutes
          </h1>
          <p className="text-gray-300 text-lg mb-6">
            Create professional, ATS-optimized resumes that get you noticed by
            recruiters and land your dream job. No design experience required.
          </p>

          {/* ✅ زرار يروح للصفحة الجديدة */}
          <Link
            href="/auth/login"
            id="mainBtn"
            className="inline-block bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow transition-transform hover:scale-105"
          >
            Start Building Free →
          </Link>

          {/* Stats */}
          <div className="flex gap-10 mt-10">
            <div>
              <div className="text-green-500 font-bold text-2xl">50K+</div>
              <div className="text-gray-400 text-sm">Resumes Created</div>
            </div>
            <div>
              <div className="text-green-500 font-bold text-2xl">95%</div>
              <div className="text-gray-400 text-sm">ATS Pass Rate</div>
            </div>
            <div>
              <div className="text-green-500 font-bold text-2xl">4.9/5</div>
              <div className="text-gray-400 text-sm">User Rating</div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center md:justify-end items-center">
          {/* الخلفية (الفريم) */}
          <Image
            src="/intro/2.png"
            alt="Frame"
            width={450}
            height={450}
            className="absolute z-0"
          />

          {/* الصورة الرئيسية (الشخص) */}
          <Image
            src="/intro/Image.png"
            alt="Hero Illustration"
            width={500}
            height={500}
            className="relative z-10"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111] mt-auto py-12 px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 max-w-6xl mx-auto text-gray-400">
          <div>
            <h3 className="text-green-500 text-lg mb-2">
              AI Employment Analyzer
            </h3>
            <p className="text-sm">
              Call now:{" "}
              <span className="text-green-400">(+20) 109-949-4799</span>
            </p>
            <p className="text-sm">texttexttexttexttext...</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Link</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-500">About</a></li>
              <li><a href="#" className="hover:text-green-500">Contact</a></li>
              <li><a href="#" className="hover:text-green-500">Pricing</a></li>
              <li><a href="#" className="hover:text-green-500">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Candidate</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-500">Browse Jobs</a></li>
              <li><a href="#" className="hover:text-green-500">Browse Employers</a></li>
              <li><a href="#" className="hover:text-green-500">Dashboard</a></li>
              <li><a href="#" className="hover:text-green-500">Saved Jobs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Employers</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-500">Post a Job</a></li>
              <li><a href="#" className="hover:text-green-500">Browse Candidates</a></li>
              <li><a href="#" className="hover:text-green-500">Dashboard</a></li>
              <li><a href="#" className="hover:text-green-500">Applications</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-green-500">FAQs</a></li>
              <li><a href="#" className="hover:text-green-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-green-500">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
        <p className="text-center text-gray-600 text-xs mt-10 border-t border-gray-800 pt-4">
          © 2025 AI Employment Analyzer. All Rights Reserved.
        </p>
      </footer>

      {/* Welcome Message */}
      {showMsg && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg font-semibold transition-opacity">
          👋 Welcome to AI Employment Analyzer!
        </div>
      )}
    </main>
  );
}
