"use client";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full bg-black text-white px-8 py-4 flex items-center justify-between">
      {/* Logo + Title */}
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/user/navbar/logo.png"
            alt="logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="text-xl font-bold">AI Employment Analyzer</span>
        </Link>
      </div>

      {/* Links */}
      <div className="flex items-center gap-10 text-lg">
        <Link href="/user/create-cv" className="hover:text-green-400">
          Create CV
        </Link>
        <Link href="/user/CvAnalysis" className="hover:text-green-400">
          CV Analysis
        </Link>
        <Link href="/user/jobs" className="text-green-400 underline">
          Find Jobs
        </Link>
      </div>

      {/* Right icons */}
      <div className="flex items-center gap-6">
        <Image
          src="/user/navbar/notification.png"
          alt="notification"
          width={28}
          height={28}
        />

        {/* 👇 User Icon → يفتح settings */}
        <Link href="/user/settings">
          <Image
            src="/user/navbar/user.png"
            alt="user"
            width={32}
            height={32}
            className="rounded-full cursor-pointer hover:ring-2 hover:ring-green-500"
          />
        </Link>
      </div>
    </nav>
  );
}
