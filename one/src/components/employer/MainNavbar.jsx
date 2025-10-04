import Image from "next/image";
import Link from "next/link";

export default function MainNavbar() {
  return (
    <nav className="w-full bg-black text-white flex items-center justify-between px-8 py-4">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Image src="/logo.png" alt="logo" width={36} height={36} />
        <span className="font-bold text-lg">boda</span>
      </div>

      {/* Links */}
      <div className="flex gap-8">
        <Link href="/community" className="hover:text-green-500">
          Community
        </Link>
        <Link href="/jobs" className="hover:text-green-500">
          Find Jobs
        </Link>
        <div className="group relative">
          <button className="hover:text-green-500">Companies ▾</button>
          <div className="hidden group-hover:block absolute bg-[#111] text-sm rounded shadow-lg mt-2 min-w-[150px]">
            <Link href="/companies/a" className="block px-4 py-2 hover:bg-green-600/20">
              Company A
            </Link>
            <Link href="/companies/b" className="block px-4 py-2 hover:bg-green-600/20">
              Company B
            </Link>
          </div>
        </div>
        <Link href="/salaries" className="hover:text-green-500">
          Salaries
        </Link>
      </div>

      {/* Icons */}
      <div className="flex items-center gap-6">
        <Image
          src="/employer/notification.png"
          alt="notif"
          width={24}
          height={24}
        />
        <Image
          src="/employer/user.png"
          alt="user"
          width={32}
          height={32}
          className="rounded-full cursor-pointer hover:ring-2 hover:ring-green-500"
        />
      </div>
    </nav>
  );
}
