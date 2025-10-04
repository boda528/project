"use client";
import { useState } from "react";
import Navbar from "@/components/user/Navbar";
import Footer from "@/components/user/Footer";
import SearchFilter from "@/components/user/SearchFilter";
import JobGrid from "@/components/user/JobGrid";

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="bg-black min-h-screen flex flex-col text-white">
      <Navbar />

      <div className="flex-1">
        <SearchFilter onSearch={setSearchQuery} />
        <JobGrid query={searchQuery} />
      </div>

      <Footer />
    </main>
  );
}
