"use client";
import Navbar from "@/components/user/Navbar";
import Footer from "@/components/user/Footer";
import { jobsData } from "@/lib/jobsData";
import Image from "next/image";
import Link from "next/link";
import JobCard from "@/components/user/JobCard";
import { useState } from "react";
import ApplyForm from "@/components/user/ApplyForm";

export default function JobDetailsPage({ params }: { params: { id: string } }) {
  const job = jobsData.find((j) => j.id === params.id);
  const [showApply, setShowApply] = useState(false);

  if (!job) {
    return (
      <main className="bg-black min-h-screen text-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-400">❌ Job not found</p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="bg-black min-h-screen text-white flex flex-col">
      <Navbar />

      {/* Search Bar */}
      <div className="bg-[#111] p-6">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <input
            type="text"
            placeholder="Job title or keyword"
            className="flex-1 rounded-lg px-4 py-2 bg-[#1c1c1c] text-white placeholder-gray-400 border border-gray-700 focus:outline-none"
          />
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg">
            Find Job
          </button>
        </div>
      </div>

      {/* Job Details */}
      <div className="max-w-6xl mx-auto flex gap-8 mt-8 px-6">
        {/* Left Section */}
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-6">
            <Image src={job.logo} alt="logo" width={60} height={60} />
            <div>
              <h1 className="text-2xl font-bold">{job.title}</h1>
              <p className="text-gray-400">
                at {job.company} •{" "}
                <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded">
                  {job.type}
                </span>
                {job.source === "Company" && (
                  <span className="ml-2 bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded">
                    Featured
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Job Description */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Job Description</h2>
            <p className="text-gray-300 whitespace-pre-line">{job.description}</p>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-80 flex flex-col gap-6">
          {/* Apply & Bookmark */}
          <div className="flex items-center justify-between">
            <button className="bg-gray-700 px-4 py-2 rounded-lg">🔖</button>

            {job.source === "Company" ? (
              <button
                onClick={() => setShowApply(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold"
              >
                Apply Now →
              </button>
            ) : job.link ? (
              <Link
                href={job.link}
                target="_blank"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold"
              >
                Apply on {job.source} →
              </Link>
            ) : (
              <button
                disabled
                className="bg-gray-500 text-white px-6 py-2 rounded-lg font-semibold cursor-not-allowed"
              >
                Apply Not Available
              </button>
            )}
          </div>

          {/* Location */}
          <div className="bg-[#111] p-4 rounded-lg border border-gray-800">
            <h3 className="text-green-400 font-semibold mb-2">Job Location</h3>
            <p className="text-gray-300">{job.location}</p>
          </div>

          {/* Overview */}
          <div className="bg-[#111] p-4 rounded-lg border border-gray-800">
            <h3 className="text-green-400 font-semibold mb-2">Job Overview</h3>
            <p className="text-gray-300">📅 Posted: {job.overview.posted}</p>
            <p className="text-gray-300">⏳ Expires: {job.overview.expire}</p>
            <p className="text-gray-300">🎯 Level: {job.overview.level}</p>
            <p className="text-gray-300">💰 Salary: {job.overview.salary}</p>
            <p className="text-gray-300">🎓 Education: {job.overview.education}</p>
          </div>

          {/* Share */}
          <div className="bg-[#111] p-4 rounded-lg border border-gray-800">
            <h3 className="text-green-400 font-semibold mb-2">Share Job</h3>
            <div className="flex gap-3 text-xl">
              <Link href="#">🔗</Link>
              <Link href="#">💼</Link>
              <Link href="#">📧</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Related Jobs */}
      <div className="max-w-6xl mx-auto mt-12 px-6">
        <h2 className="text-xl font-bold mb-6">Related Jobs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {jobsData
            .filter((related) => related.id !== job.id)
            .slice(0, 3)
            .map((related) => (
              <JobCard key={related.id} job={related} />
            ))}
        </div>
      </div>

      {/* Apply Form Modal */}
      {showApply && (
        <ApplyForm jobTitle={job.title} onClose={() => setShowApply(false)} />
      )}

      <Footer />
    </main>
  );
}
