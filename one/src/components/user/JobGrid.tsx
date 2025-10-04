"use client";
import JobCard from "./JobCard";
import { jobsData } from "@/lib/jobsData";

export default function JobGrid({ query }: { query: string }) {
  const filteredJobs = jobsData.filter(
    (job) =>
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      job.company.toLowerCase().includes(query.toLowerCase()) ||
      job.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 max-w-7xl mx-auto">
      {filteredJobs.length > 0 ? (
        filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
      ) : (
        <p className="col-span-3 text-center text-gray-500">
          ❌ No jobs found for "{query}"
        </p>
      )}
    </div>
  );
}
