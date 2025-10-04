import Image from "next/image";

export default function DashboardNavbar() {
  return (
    <header className="w-full bg-[#111] shadow flex justify-between items-center px-6 py-4">
      <h1 className="text-lg font-semibold">Dashboard Overview</h1>

      <div className="flex items-center gap-6">
        <Image src="/employer/notification.png" alt="notif" width={24} height={24} />
        <Image
          src="/employer/user.png"
          alt="user"
          width={32}
          height={32}
          className="rounded-full cursor-pointer hover:ring-2 hover:ring-green-500"
        />
      </div>
    </header>
  );
}
