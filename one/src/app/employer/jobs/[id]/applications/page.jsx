"use client";

import Sidebar from "@/components/employer/Sidebar";
import MainNavbar from "@/components/employer/MainNavbar";
import { useState } from "react";
import Image from "next/image";

export default function JobApplicationsPage() {
  const [columns, setColumns] = useState([
    {
      name: "All Applications",
      apps: [
        {
          name: "Esther Howard",
          role: "Website Designer (UI/UX)",
          avatar: "/employer/user1.png",
          bio: "I've been passionate about graphic design and digital art...",
          coverLetter:
            "Dear Sir, I am writing to express my interest in the Instructor position...",
          dob: "14 June, 2021",
          nationality: "Bangladesh",
          marital: "Single",
          gender: "Male",
          experience: "7 Years",
          education: "Master Degree",
          resume: "/employer/resume.pdf",
          website: "www.estherhoward.com",
          location:
            "Beverly Hills, California 90202\nZone/Block Basement 1Unit B2,1372\nSpring Avenue, Portland",
          phone: "+1-202-555-0141",
          phone2: "+1-202-555-0189",
          email: "esther.howard@gmail.com",
        },
      ],
    },
    { name: "Shortlisted", apps: [] },
  ]);

  const [menuOpen, setMenuOpen] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newColumn, setNewColumn] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [editColumnIndex, setEditColumnIndex] = useState(null);
  const [editColumnName, setEditColumnName] = useState("");

  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);

  // إضافة عمود جديد
  const handleAddColumn = () => {
    if (newColumn.trim() !== "") {
      setColumns([...columns, { name: newColumn, apps: [] }]);
      setNewColumn("");
      setShowAddModal(false);
    }
  };

  // تعديل اسم العمود
  const handleEditColumn = () => {
    if (editColumnName.trim() !== "" && editColumnIndex !== null) {
      const updated = [...columns];
      updated[editColumnIndex].name = editColumnName;
      setColumns(updated);
      setEditColumnIndex(null);
      setEditColumnName("");
      setShowEditModal(false);
    }
  };

  // حذف عمود
  const handleDeleteColumn = (index) => {
    const updated = [...columns];
    updated.splice(index, 1);
    setColumns(updated);
    setMenuOpen(null);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <MainNavbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-6">Job Applications</h1>

          {/* زرار إضافة عمود */}
          <div className="flex justify-end mb-6">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-green-600 rounded hover:bg-green-700"
            >
              + Create Column
            </button>
          </div>

          {/* الأعمدة */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {columns.map((col, idx) => (
              <div key={idx} className="bg-[#111] rounded-lg p-4 relative">
                {/* العنوان + زرار ⋮ */}
                <div className="flex justify-between items-center mb-4 relative">
                  <h2 className="font-semibold">
                    {col.name} ({col.apps.length})
                  </h2>
                  <div className="relative">
                    <button
                      className="text-gray-400"
                      onClick={() =>
                        setMenuOpen(menuOpen === idx ? null : idx)
                      }
                    >
                      ⋮
                    </button>
                    {menuOpen === idx && (
                      <div className="absolute right-0 mt-2 w-40 bg-[#1c1c1c] border border-gray-700 rounded shadow-lg z-50">
                        <button
                          onClick={() => {
                            setEditColumnIndex(idx);
                            setEditColumnName(col.name);
                            setShowEditModal(true);
                            setMenuOpen(null);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-gray-700 text-white text-sm"
                        >
                          Edit Column
                        </button>
                        <button
                          onClick={() => handleDeleteColumn(idx)}
                          className="w-full text-left px-4 py-2 hover:bg-red-600 text-red-400 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* المتقدمين */}
                <div className="space-y-4">
                  {col.apps.length === 0 && (
                    <p className="text-gray-500 text-sm">No applications yet</p>
                  )}
                  {col.apps.map((app, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        setSelectedApplicant(app);
                        setShowProfileModal(true);
                      }}
                      className="bg-[#1c1c1c] p-4 rounded-lg cursor-pointer hover:bg-[#2a2a2a]"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <Image
                          src={app.avatar}
                          alt={app.name}
                          width={40}
                          height={40}
                          className="rounded-full"
                        />
                        <div>
                          <p className="font-medium">{app.name}</p>
                          <p className="text-gray-400 text-sm">{app.role}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-400">
                        Click to view profile
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Modal بروفايل المتقدم */}
      {showProfileModal && selectedApplicant && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-6">
          <div className="bg-[#111] rounded-lg w-[1000px] max-h-screen overflow-y-auto p-8 relative shadow-xl">
            {/* زر إغلاق */}
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute top-4 right-4 text-white text-xl"
            >
              ✕
            </button>

            {/* Header ثابت */}
            <div className="flex items-center gap-4 mb-8 border-b border-gray-700 pb-4 sticky top-0 bg-[#111] z-10">
              <Image
                src={selectedApplicant.avatar}
                alt={selectedApplicant.name}
                width={70}
                height={70}
                className="rounded-full"
              />
              <div>
                <h2 className="text-2xl font-bold">{selectedApplicant.name}</h2>
                <p className="text-gray-400">{selectedApplicant.role}</p>
              </div>

              <div className="ml-auto flex gap-3">
                <button className="bg-[#333] p-2 rounded hover:bg-[#444]">
                  <Image
                    src="/employer/Bookmark.png"
                    alt="Bookmark"
                    width={20}
                    height={20}
                  />
                </button>
                <button className="bg-green-600 px-4 py-2 rounded hover:bg-green-700 flex items-center gap-2">
                  <Image
                    src="/employer/Envelope.png"
                    alt="Mail"
                    width={18}
                    height={18}
                  />
                  Send Mail
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="grid grid-cols-3 gap-6">
              {/* Bio + Cover Letter */}
              <div className="col-span-2 space-y-6">
                <div className="bg-[#1c1c1c] p-6 rounded-lg">
                  <h3 className="font-semibold mb-2">BIOGRAPHY</h3>
                  <p className="text-gray-300">{selectedApplicant.bio}</p>
                </div>
                <div className="bg-[#1c1c1c] p-6 rounded-lg">
                  <h3 className="font-semibold mb-2">COVER LETTER</h3>
                  <p className="text-gray-300 whitespace-pre-line">
                    {selectedApplicant.coverLetter}
                  </p>
                </div>
              </div>

              {/* Info Section */}
              <div className="space-y-6 text-sm">
                {/* Personal Info */}
                <div className="bg-[#1c1c1c] p-6 rounded-lg grid grid-cols-2 gap-4">
                  <div>
                    <Image src="/employer/BirthdayCake.png" alt="dob" width={18} height={18} />
                    <p className="text-gray-400">DATE OF BIRTH</p>
                    <p>{selectedApplicant.dob}</p>
                  </div>
                  <div>
                    <Image src="/employer/Map.png" alt="nationality" width={18} height={18} />
                    <p className="text-gray-400">NATIONALITY</p>
                    <p>{selectedApplicant.nationality}</p>
                  </div>
                  <div>
                    <Image src="/employer/Clipboard.png" alt="marital" width={18} height={18} />
                    <p className="text-gray-400">MARITAL STATUS</p>
                    <p>{selectedApplicant.marital}</p>
                  </div>
                  <div>
                    <Image src="/employer/UserCircle.png" alt="gender" width={18} height={18} />
                    <p className="text-gray-400">GENDER</p>
                    <p>{selectedApplicant.gender}</p>
                  </div>
                  <div>
                    <Image src="/employer/Stack.png" alt="experience" width={18} height={18} />
                    <p className="text-gray-400">EXPERIENCE</p>
                    <p>{selectedApplicant.experience}</p>
                  </div>
                  <div>
                    <Image src="/employer/GraduationCap.png" alt="education" width={18} height={18} />
                    <p className="text-gray-400">EDUCATION</p>
                    <p>{selectedApplicant.education}</p>
                  </div>
                </div>

                {/* Resume */}
                <div className="bg-[#1c1c1c] p-6 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Image src="/employer/File.png" alt="resume" width={20} height={20} />
                    <div>
                      <p className="text-gray-400 text-sm">Download My Resume</p>
                      <p className="font-medium">
                        {selectedApplicant.name} <span className="text-gray-400">PDF</span>
                      </p>
                    </div>
                  </div>
                  <a href={selectedApplicant.resume} className="bg-[#222] p-2 rounded hover:bg-[#333]">
                    <Image src="/employer/Download.png" alt="Download" width={20} height={20} />
                  </a>
                </div>

                {/* Contact Info */}
                <div className="bg-[#1c1c1c] p-6 rounded-lg space-y-3">
                  <h3 className="font-semibold mb-2">Contact Information</h3>
                  <p className="flex items-center gap-2">
                    <Image src="/employer/Website.png" alt="website" width={18} height={18} />
                    <a href={selectedApplicant.website} className="text-green-500 hover:underline">
                      {selectedApplicant.website}
                    </a>
                  </p>
                  <p className="flex items-start gap-2 whitespace-pre-line">
                    <Image src="/employer/Location.png" alt="location" width={18} height={18} />
                    {selectedApplicant.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <Image src="/employer/Phone.png" alt="phone" width={18} height={18} />
                    {selectedApplicant.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Image src="/employer/Phone.png" alt="phone2" width={18} height={18} />
                    {selectedApplicant.phone2}
                  </p>
                  <p className="flex items-center gap-2">
                    <Image src="/employer/Envelope.png" alt="email" width={18} height={18} />
                    {selectedApplicant.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal إضافة عمود */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-[#111] p-6 rounded-lg w-[400px]">
            <h2 className="text-lg font-bold mb-4">Add New Column</h2>
            <input
              type="text"
              value={newColumn}
              onChange={(e) => setNewColumn(e.target.value)}
              placeholder="Column Name"
              className="w-full p-2 rounded bg-black border border-gray-600 text-white mb-4"
            />
            <div className="flex justify-between">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleAddColumn}
                className="px-4 py-2 bg-green-600 rounded hover:bg-green-700"
              >
                Add Column
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal تعديل عمود */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-[#111] p-6 rounded-lg w-[400px]">
            <h2 className="text-lg font-bold mb-4">Edit Column</h2>
            <input
              type="text"
              value={editColumnName}
              onChange={(e) => setEditColumnName(e.target.value)}
              placeholder="Column Name"
              className="w-full p-2 rounded bg-black border border-gray-600 text-white mb-4"
            />
            <div className="flex justify-between">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleEditColumn}
                className="px-4 py-2 bg-green-600 rounded hover:bg-green-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="w-full mt-16 py-4 text-center text-gray-500 text-sm border-t border-gray-700">
        © 2025 CareerBridge - Job Portal. All rights reserved
      </footer>
    </div>
  );
}
