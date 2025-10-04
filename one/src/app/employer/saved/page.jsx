"use client";

import Sidebar from "@/components/employer/Sidebar";
import MainNavbar from "@/components/employer/MainNavbar";
import { useState } from "react";
import Image from "next/image";

export default function SavedCandidatesPage() {
  const [menuOpen, setMenuOpen] = useState(null);

  const savedCandidates = [
    {
      name: "Guy Hawkins",
      role: "Technical Support Specialist",
      avatar: "/employer/user1.png",
    },
    {
      name: "Jacob Jones",
      role: "Product Designer",
      avatar: "/employer/user2.png",
    },
    {
      name: "Cameron Williamson",
      role: "Marketing Officer",
      avatar: "/employer/user3.png",
    },
    {
      name: "Robert Fox",
      role: "Marketing Manager",
      avatar: "/employer/user4.png",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <MainNavbar />

      <div className="flex flex-1">
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-6">Saved Candidates</h1>

          <div className="space-y-4">
            {savedCandidates.map((candidate, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-[#111] p-4 rounded-lg"
              >
                {/* User Info */}
                <div className="flex items-center gap-4">
                  <Image
                    src={candidate.avatar}
                    alt={candidate.name}
                    width={50}
                    height={50}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{candidate.name}</p>
                    <p className="text-gray-400 text-sm">{candidate.role}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  {/* Bookmark */}
                  <button className="p-2 bg-[#222] rounded">
                    <Image
                      src="/employer/Bookmark.png"
                      alt="bookmark"
                      width={18}
                      height={18}
                    />
                  </button>

                  {/* View Profile */}
                  <button className="bg-green-600 px-4 py-2 rounded hover:bg-green-700">
                    View Profile
                  </button>

                  {/* Menu */}
                  <div className="relative">
                    <button
                      className="p-2 bg-[#222] rounded"
                      onClick={() =>
                        setMenuOpen(menuOpen === idx ? null : idx)
                      }
                    >
                      ⋮
                    </button>

                    {menuOpen === idx && (
                      <div className="absolute right-0 mt-2 w-40 bg-[#1c1c1c] border border-gray-700 rounded shadow-lg z-50">
                        <button className="w-full text-left px-4 py-2 hover:bg-gray-700 text-sm">
                          Send Email
                        </button>
                        <button className="w-full text-left px-4 py-2 hover:bg-gray-700 text-sm">
                          Download CV
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <footer className="w-full mt-16 py-4 text-center text-gray-500 text-sm border-t border-gray-700">
        © 2025 CareerBridge - Job Portal. All rights reserved
      </footer>
    </div>
  );
}
