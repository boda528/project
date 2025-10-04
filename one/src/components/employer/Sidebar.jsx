import Image from "next/image";
import Link from "next/link";

export default function Sidebar() {
  const menu = [
    { name: "Overview", icon: "/employer/overview.png", href: "/employer/dashboard" },
    { name: "Employer Profile", icon: "/employer/profile.png", href: "/employer/profile" },
    { name: "Post a Job", icon: "/employer/post-job.png", href: "/employer/jobs/post" },
    { name: "My Jobs", icon: "/employer/my-jobs.png", href: "/employer/jobs" },
    { name: "Saved Candidate", icon: "/employer/saved.png", href: "/employer/saved" },
    { name: "Plans & Billing", icon: "/employer/plans.png", href: "/employer/plans" },
    { name: "All Companies", icon: "/employer/companies.png", href: "/employer/companies" },
    { name: "Settings", icon: "/employer/settings.png", href: "/employer/settings" },
  ];

  return (
    <aside className="w-64 bg-[#111] text-white h-screen flex flex-col p-6">
      <h2 className="text-sm text-gray-400 mb-6">EMPLOYERS DASHBOARD</h2>

      <nav className="flex-1 space-y-3">
        {menu.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className="flex items-center gap-3 p-2 rounded hover:bg-green-600/20 hover:text-green-400"
          >
            <Image src={item.icon} alt={item.name} width={20} height={20} />
            {item.name}
          </Link>
        ))}
      </nav>

      <button className="mt-auto flex items-center gap-2 text-red-500 hover:text-red-600">
        🚪 Log-out
      </button>
    </aside>
  );
}
