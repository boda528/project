"use client";

import Sidebar from "@/components/employer/Sidebar";
import MainNavbar from "@/components/employer/MainNavbar";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EmployerSettings() {
  const [activeTab, setActiveTab] = useState("company");
  const router = useRouter();

  // ⛔ Close Account Action
  const handleCloseAccount = () => {
    alert("Your account has been closed.");
    router.push("/"); // أو "/login" لو عاوزها صفحة اللوجين
  };

  // ⛔ Logout Action (اللي في الـ Sidebar)
  const handleLogout = () => {
    router.push("/"); // أو "/login"
  };

  // Tabs Array
  const tabs = ["company", "founding", "social", "account"];

  // Move to Next Tab
  const handleNext = () => {
    const currentIndex = tabs.indexOf(activeTab);
    if (currentIndex < tabs.length - 1) {
      setActiveTab(tabs[currentIndex + 1]);
    }
  };

  // Move to Previous Tab
  const handlePrevious = () => {
    const currentIndex = tabs.indexOf(activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabs[currentIndex - 1]);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <MainNavbar />

      <div className="flex flex-1">
        <Sidebar onLogout={handleLogout} />

        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-6">Settings</h1>

          {/* Tabs */}
          <div className="flex gap-6 border-b border-gray-700 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 capitalize ${
                  activeTab === tab
                    ? "text-green-500 border-b-2 border-green-500"
                    : "text-gray-400"
                }`}
              >
                {tab === "company"
                  ? "Company Info"
                  : tab === "founding"
                  ? "Founding Info"
                  : tab === "social"
                  ? "Social Media Profile"
                  : "Account Settings"}
              </button>
            ))}
          </div>

          {/* Company Info */}
          {activeTab === "company" && (
            <div className="space-y-6">
              {/* Upload Logo */}
              <div className="bg-[#111] p-6 rounded-lg">
                <label className="block mb-2 font-medium">Upload Logo</label>
                <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
                  <p className="text-gray-400">
                    Browse photo or drop here <br />
                    <span className="text-xs">
                      Best size: larger than 400px | Max 5MB
                    </span>
                  </p>
                  <input type="file" className="hidden" id="logo-upload" />
                </div>
              </div>

              {/* Banner Image */}
              <div className="bg-[#111] p-6 rounded-lg">
                <label className="block mb-2 font-medium">Banner Image</label>
                <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
                  <p className="text-gray-400">
                    Banner optimal size: 1520x400px | Max 5MB
                  </p>
                  <input type="file" className="hidden" id="banner-upload" />
                </div>
              </div>

              {/* Company Name */}
              <div className="bg-[#111] p-6 rounded-lg">
                <label className="block mb-2">Company Name</label>
                <input
                  type="text"
                  className="w-full p-2 rounded bg-black border border-gray-600"
                />
              </div>

              {/* About Us */}
              <div className="bg-[#111] p-6 rounded-lg">
                <label className="block mb-2">About Us</label>
                <textarea className="w-full p-2 rounded bg-black border border-gray-600 h-24"></textarea>
              </div>

              {/* Actions */}
              <div className="flex justify-between">
                <button
                  onClick={handlePrevious}
                  className="bg-gray-600 px-6 py-2 rounded disabled:opacity-50"
                  disabled={activeTab === "company"}
                >
                  Previous
                </button>
                <button
                  onClick={handleNext}
                  className="bg-green-600 px-6 py-2 rounded"
                >
                  Save & Next →
                </button>
              </div>
            </div>
          )}

          {/* Founding Info */}
          {activeTab === "founding" && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <input
                  placeholder="Organization Type"
                  className="p-2 bg-black border border-gray-600 rounded"
                />
                <input
                  placeholder="Industry Type"
                  className="p-2 bg-black border border-gray-600 rounded"
                />
                <input
                  placeholder="Team Size"
                  className="p-2 bg-black border border-gray-600 rounded"
                />
              </div>
              <input
                placeholder="Year of Establishment"
                type="date"
                className="p-2 bg-black border border-gray-600 rounded w-full"
              />
              <input
                placeholder="Company Website"
                className="p-2 bg-black border border-gray-600 rounded w-full"
              />
              <textarea
                placeholder="Company Vision"
                className="p-2 bg-black border border-gray-600 rounded w-full h-24"
              ></textarea>

              {/* Actions */}
              <div className="flex justify-between">
                <button
                  onClick={handlePrevious}
                  className="bg-gray-600 px-6 py-2 rounded"
                >
                  Previous
                </button>
                <button
                  onClick={handleNext}
                  className="bg-green-600 px-6 py-2 rounded"
                >
                  Save & Next →
                </button>
              </div>
            </div>
          )}

          {/* Social Media */}
          {activeTab === "social" && (
            <div className="space-y-4">
              {["Facebook", "Twitter", "Instagram", "YouTube"].map(
                (platform) => (
                  <input
                    key={platform}
                    placeholder={`${platform} URL`}
                    className="p-2 bg-black border border-gray-600 rounded w-full"
                  />
                )
              )}

              {/* Actions */}
              <div className="flex justify-between">
                <button
                  onClick={handlePrevious}
                  className="bg-gray-600 px-6 py-2 rounded"
                >
                  Previous
                </button>
                <button
                  onClick={handleNext}
                  className="bg-green-600 px-6 py-2 rounded"
                >
                  Save & Next →
                </button>
              </div>
            </div>
          )}

          {/* Account Settings */}
          {activeTab === "account" && (
            <div className="space-y-6">
              <input
                placeholder="Map Location"
                className="p-2 bg-black border border-gray-600 rounded w-full"
              />
              <input
                placeholder="Phone Number"
                className="p-2 bg-black border border-gray-600 rounded w-full"
              />
              <input
                placeholder="Email"
                className="p-2 bg-black border border-gray-600 rounded w-full"
              />
              <button className="bg-green-600 px-6 py-2 rounded">
                Save Changes
              </button>

              {/* Change Password */}
              <div className="grid grid-cols-3 gap-4">
                <input
                  placeholder="Current Password"
                  type="password"
                  className="p-2 bg-black border border-gray-600 rounded"
                />
                <input
                  placeholder="New Password"
                  type="password"
                  className="p-2 bg-black border border-gray-600 rounded"
                />
                <input
                  placeholder="Confirm Password"
                  type="password"
                  className="p-2 bg-black border border-gray-600 rounded"
                />
              </div>
              <button className="bg-green-600 px-6 py-2 rounded">
                Change Password
              </button>

              {/* Delete Company */}
              <div className="mt-6 bg-[#1c1c1c] p-6 rounded-lg">
                <h3 className="font-semibold mb-2 text-red-500">
                  Delete Your Company
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  If you delete your Jobpilot account, you won’t be able to
                  access any matched jobs or candidates.  
                  You will be removed from all services.
                </p>
                <button
                  onClick={handleCloseAccount}
                  className="bg-red-600 px-6 py-2 rounded hover:bg-red-700"
                >
                  Close Account
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      <footer className="w-full mt-16 py-4 text-center text-gray-500 text-sm border-t border-gray-700">
        © 2025 CareerBridge - Job Portal. All rights reserved
      </footer>
    </div>
  );
}
