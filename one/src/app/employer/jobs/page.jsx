"use client";

import Sidebar from "@/components/employer/Sidebar";
import MainNavbar from "@/components/employer/MainNavbar";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function MyJobsPage() {
  const [jobs, setJobs] = useState([
    { id: "uiux-designer", title: "UI/UX Designer", type: "Full Time", remaining: "27 days", status: "Active", applications: 798 },
    { id: "senior-ux", title: "Senior UX Designer", type: "Internship", remaining: "8 days", status: "Active", applications: 185 },
    { id: "junior-graphic", title: "Junior Graphic Designer", type: "Full Time", remaining: "24 days", status: "Active", applications: 583 },
    { id: "frontend-dev", title: "Front End Developer", type: "Full Time", remaining: "Dec 7, 2019", status: "Expired", applications: 740 },
    { id: "tech-support", title: "Technical Support Specialist", type: "Part Time", remaining: "4 days", status: "Active", applications: 556 },
  ]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Navbar */}
      <MainNavbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6">
          <h1 className="text-xl font-bold mb-6">My Jobs</h1>

          <div className="bg-[#111] rounded-xl overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] px-4 py-3 bg-[#222] text-gray-400 text-sm font-medium">
              <div>JOBS</div>
              <div>STATUS</div>
              <div>APPLICATIONS</div>
              <div>ACTIONS</div>
            </div>

            {/* Jobs List */}
            <div className="divide-y divide-gray-700 text-sm">
              {jobs.map((job, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[2fr_1fr_1fr_1fr] px-4 py-4 items-center relative"
                >
                  {/* Job Title → يفتح صفحة تفاصيل الوظيفة */}
                  <div>
                    <Link
                      href={`/employer/jobs/${job.id}`}
                      className="font-medium text-green-500 hover:underline"
                    >
                      {job.title}
                    </Link>
                    <p className="text-gray-400 text-xs">
                      {job.type} • {job.remaining} remaining
                    </p>
                  </div>

                  {/* Status */}
                  <div>
                    {job.status === "Active" && (
                      <span className="text-green-500">● Active</span>
                    )}
                    {job.status === "Expired" && (
                      <span className="text-red-500">● Expired</span>
                    )}
                    {job.status === "Promoted" && (
                      <span className="text-blue-400">★ Promoted</span>
                    )}
                  </div>

                  {/* Applications */}
                  <div className="flex items-center gap-2">
                    <Image
                      src="/employer/Vector.png"
                      alt="applications"
                      width={18}
                      height={18}
                    />
                    <span>{job.applications} Applications</span>
                  </div>

                  {/* Actions → زرار يفتح صفحة Applications */}
                  <div className="flex items-center gap-2 relative">
                    <Link
                      href={`/employer/jobs/${job.id}/applications`}
                      className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      View Applications
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      <footer className="w-full mt-16 py-4 text-center text-gray-500 text-sm border-t border-gray-700">
        © 2025 CareerBridge - Job Portal. All rights reserved
      </footer>
    </div>
  );
}
