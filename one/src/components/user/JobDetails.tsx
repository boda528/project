import Image from "next/image";
import Link from "next/link";

export default function JobDetails({ job }: { job: any }) {
  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-8 mt-8">
      {/* Job Title + Company */}
      <div className="flex items-center gap-4 mb-6">
        <Image src={job.logo} alt="logo" width={50} height={50} />
        <div>
          <h1 className="text-2xl font-bold">{job.title}</h1>
          <p className="text-gray-600">{job.company} • {job.location}</p>
        </div>
      </div>

      {/* Description */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Job Description</h2>
        <p className="text-gray-700 whitespace-pre-line">{job.description}</p>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6 text-sm text-gray-700">
        <div><strong>Posted:</strong> {job.overview.posted}</div>
        <div><strong>Expire:</strong> {job.overview.expire}</div>
        <div><strong>Level:</strong> {job.overview.level}</div>
        <div><strong>Salary:</strong> {job.overview.salary}</div>
        <div><strong>Education:</strong> {job.overview.education}</div>
      </div>

      {/* Apply Button */}
      {job.source === "Company" ? (
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold">
          Apply Now
        </button>
      ) : (
        <Link
          href={job.link}
          target="_blank"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
        >
          Apply on {job.source}
        </Link>
      )}
    </div>
  );
}
