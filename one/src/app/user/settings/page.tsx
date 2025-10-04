"use client";
import Navbar from "@/components/user/Navbar";
import Footer from "@/components/user/Footer";
import SettingsSidebar from "@/components/user/SettingsSidebar";
import SettingsTabs from "@/components/user/SettingsTabs";
import { useState } from "react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("personal"); // Default tab

  return (
    <main className="bg-black min-h-screen text-white flex flex-col">
      {/* ===== Navbar فوق ===== */}
      <Navbar />

      {/* ===== Main Content ===== */}
      <div className="flex-1 flex max-w-7xl mx-auto w-full px-6 py-10 gap-10">
        {/* ===== Sidebar شمال ===== */}
        <SettingsSidebar />

        {/* ===== Tabs يمين ===== */}
        <div className="flex-1">
          <SettingsTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>

      {/* ===== Footer تحت ===== */}
      <Footer />
    </main>
  );
}
