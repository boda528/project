"use client";

import Sidebar from "@/components/employer/Sidebar";
import MainNavbar from "@/components/employer/MainNavbar";
import { useState } from "react";

export default function PostJobPage() {
  const [jobData, setJobData] = useState({
    title: "",
    tags: "",
    role: "",
    education: "",
    experience: "",
    jobType: "",
    vacancies: "",
    expirationDate: "",
    jobLevel: "",
    country: "",
    city: "",
    benefits: [],
    description: "",
    applyOption: "jobpilot",
  });

  const benefitsOptions = [
    "40% Salary",
    "Distributed Team",
    "Async",
    "Vision Insurance",
    "Dental Insurance",
    "Medical Insurance",
    "Unlimited vacation",
    "4 day workweek",
    "401k matching",
    "Company retreats",
    "Learning budget",
    "Free gym membership",
    "Pay in crypto",
    "Profit Sharing",
    "Equity Compensation",
    "No whiteboard interview",
    "No politics at work",
    "We hire old (and young!)",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Job Data Submitted: ", jobData);
  };

  const toggleBenefit = (benefit) => {
    setJobData((prev) => {
      const exists = prev.benefits.includes(benefit);
      return {
        ...prev,
        benefits: exists
          ? prev.benefits.filter((b) => b !== benefit)
          : [...prev.benefits, benefit],
      };
    });
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Navbar */}
      <MainNavbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Page Title */}
          <h1 className="text-2xl font-bold mb-6">Post a job</h1>

          <form
            onSubmit={handleSubmit}
            className="space-y-8 bg-[#111] p-6 rounded-xl"
          >
            {/* Job Title */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-300">
                Job Title
              </label>
              <input
                type="text"
                placeholder="Add job title, role, vacancies etc"
                value={jobData.title}
                onChange={(e) => setJobData({ ...jobData, title: e.target.value })}
                className="w-full p-3 rounded bg-black border border-gray-700"
              />
            </div>

            {/* Tags & Role */}
            <div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-300">
                    Tags
                  </label>
                  <input
                    type="text"
                    placeholder="Job keywords, tags etc"
                    value={jobData.tags}
                    onChange={(e) =>
                      setJobData({ ...jobData, tags: e.target.value })
                    }
                    className="w-full p-3 rounded bg-black border border-gray-700"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-300">
                    Job Role
                  </label>
                  <select
                    value={jobData.role}
                    onChange={(e) =>
                      setJobData({ ...jobData, role: e.target.value })
                    }
                    className="w-full p-3 rounded bg-black border border-gray-700"
                  >
                    <option value="">Select Job Role</option>
                    <option value="designer">Designer</option>
                    <option value="developer">Developer</option>
                    <option value="manager">Manager</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Advance Information */}
            <div>
              <h2 className="text-md font-semibold text-gray-200 mb-4">
                Advance Information
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <select
                  value={jobData.education}
                  onChange={(e) =>
                    setJobData({ ...jobData, education: e.target.value })
                  }
                  className="w-full p-3 rounded bg-black border border-gray-700"
                >
                  <option value="">Education</option>
                  <option value="bachelor">Bachelor</option>
                  <option value="master">Master</option>
                </select>
                <input
                  type="text"
                  placeholder="Experience"
                  value={jobData.experience}
                  onChange={(e) =>
                    setJobData({ ...jobData, experience: e.target.value })
                  }
                  className="w-full p-3 rounded bg-black border border-gray-700"
                />
                <select
                  value={jobData.jobType}
                  onChange={(e) =>
                    setJobData({ ...jobData, jobType: e.target.value })
                  }
                  className="w-full p-3 rounded bg-black border border-gray-700"
                >
                  <option value="">Job Type</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="internship">Internship</option>
                </select>
                <input
                  type="number"
                  placeholder="Vacancies"
                  value={jobData.vacancies}
                  onChange={(e) =>
                    setJobData({ ...jobData, vacancies: e.target.value })
                  }
                  className="w-full p-3 rounded bg-black border border-gray-700"
                />
                <input
                  type="date"
                  placeholder="Expiration Date"
                  value={jobData.expirationDate}
                  onChange={(e) =>
                    setJobData({ ...jobData, expirationDate: e.target.value })
                  }
                  className="w-full p-3 rounded bg-black border border-gray-700"
                />
                <select
                  value={jobData.jobLevel}
                  onChange={(e) =>
                    setJobData({ ...jobData, jobLevel: e.target.value })
                  }
                  className="w-full p-3 rounded bg-black border border-gray-700"
                >
                  <option value="">Job Level</option>
                  <option value="junior">Junior</option>
                  <option value="mid">Mid</option>
                  <option value="senior">Senior</option>
                </select>
              </div>
            </div>

            {/* Location */}
            <div>
              <h2 className="text-md font-semibold text-gray-200 mb-4">
                Location
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <select
                  value={jobData.country}
                  onChange={(e) =>
                    setJobData({ ...jobData, country: e.target.value })
                  }
                  className="w-full p-3 rounded bg-black border border-gray-700"
                >
                  <option value="">Select Country</option>
                  <option value="uae">UAE</option>
                  <option value="egypt">Egypt</option>
                </select>
                <input
                  type="text"
                  placeholder="City"
                  value={jobData.city}
                  onChange={(e) =>
                    setJobData({ ...jobData, city: e.target.value })
                  }
                  className="w-full p-3 rounded bg-black border border-gray-700"
                />
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h2 className="text-md font-semibold text-gray-200 mb-4">
                Job Benefits
              </h2>
              <div className="flex flex-wrap gap-2">
                {benefitsOptions.map((b, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggleBenefit(b)}
                    className={`px-3 py-1 rounded border ${
                      jobData.benefits.includes(b)
                        ? "bg-green-600 text-white border-green-600"
                        : "bg-black border-gray-700 text-gray-400 hover:border-green-600"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Job Description */}
            <div>
              <h2 className="text-md font-semibold text-gray-200 mb-2">
                Job Requirement (Optional)
              </h2>
              <textarea
                rows="5"
                placeholder="Add your job description..."
                value={jobData.description}
                onChange={(e) =>
                  setJobData({ ...jobData, description: e.target.value })
                }
                className="w-full p-3 rounded bg-black border border-gray-700"
              />
            </div>

            {/* Apply Options */}
            <div>
              <h2 className="mb-2 text-sm text-gray-400">Apply Job on:</h2>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 border p-3 rounded cursor-pointer">
                  <input
                    type="radio"
                    name="applyOption"
                    value="jobpilot"
                    checked={jobData.applyOption === "jobpilot"}
                    onChange={(e) =>
                      setJobData({ ...jobData, applyOption: e.target.value })
                    }
                  />
                  On Jobpilot
                </label>
                <label className="flex items-center gap-2 border p-3 rounded cursor-pointer">
                  <input
                    type="radio"
                    name="applyOption"
                    value="external"
                    checked={jobData.applyOption === "external"}
                    onChange={(e) =>
                      setJobData({ ...jobData, applyOption: e.target.value })
                    }
                  />
                  External Platform
                </label>
                <label className="flex items-center gap-2 border p-3 rounded cursor-pointer">
                  <input
                    type="radio"
                    name="applyOption"
                    value="email"
                    checked={jobData.applyOption === "email"}
                    onChange={(e) =>
                      setJobData({ ...jobData, applyOption: e.target.value })
                    }
                  />
                  On Your Email
                </label>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="px-6 py-3 bg-green-600 rounded-lg text-white hover:bg-green-700 transition"
            >
              Post Job
            </button>
          </form>
        </main>
      </div>

      <footer className="w-full mt-16 py-4 text-center text-gray-500 text-sm border-t border-gray-700">
        © 2025 CareerBridge - Job Portal. All rights reserved
      </footer>
    </div>
  );
}
