"use client";
import SettingsFormPersonal from "./SettingsFormPersonal";
import SettingsFormProfile from "./SettingsFormProfile";
import SettingsFormSocial from "./SettingsFormSocial";
import SettingsFormAccount from "./SettingsFormAccount";

export default function SettingsTabs({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) {
  return (
    <div className="bg-[#111] p-6 rounded-xl border border-gray-800 w-full">
      {/* ====== Tabs ====== */}
      <div className="flex gap-6 border-b border-gray-800 mb-6">
        {["personal", "profile", "social", "account"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 px-2 capitalize ${
              activeTab === tab
                ? "text-green-400 border-b-2 border-green-400"
                : "text-gray-400 hover:text-green-300"
            }`}
          >
            {tab === "personal" && "Personal"}
            {tab === "profile" && "Profile"}
            {tab === "social" && "Social Links"}
            {tab === "account" && "Account Setting"}
          </button>
        ))}
      </div>

      {/* ====== Active Form ====== */}
      {activeTab === "personal" && <SettingsFormPersonal />}
      {activeTab === "profile" && <SettingsFormProfile />}
      {activeTab === "social" && <SettingsFormSocial />}
      {activeTab === "account" && <SettingsFormAccount />}
    </div>
  );
}
