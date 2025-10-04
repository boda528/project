import Sidebar from "@/components/employer/Sidebar";
import DashboardHeader from "@/components/employer/DashboardHeader";
import DashboardCard from "@/components/employer/DashboardCard";
import JobTable from "@/components/employer/JobTable";
import MainNavbar from "@/components/employer/MainNavbar"; // 👈 Navbar الأساسي

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Main Navbar */}
      <MainNavbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6 space-y-6">
          {/* Header */}
          <DashboardHeader username="Instagram" />

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DashboardCard
              title="Open Jobs"
              value="10"
              icon="/employer/my-jobs.png"
              bg="bg-green-50 text-black"
            />
            <DashboardCard
              title="Saved Candidates"
              value="30"
              icon="/employer/profile.png"
              bg="bg-red-50 text-black"
            />
          </div>

          {/* Jobs Table */}
          <JobTable />
        </main>
      </div>
    </div>
  );
}
