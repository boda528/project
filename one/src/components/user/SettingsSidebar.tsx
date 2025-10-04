"use client";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";

export default function SettingsSidebar() {
  const router = useRouter();

  const logout = async () => {
    try {
      const token = localStorage.getItem("access");
      await fetch(`${API_BASE_URL}/api/logout/`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {}
    // امسح التوكن وأعمل ريديركت
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user_type");
    localStorage.removeItem("user_email");
    router.push("/"); // الصفحة الرئيسية
  };

  return (
    <aside className="w-64 shrink-0">
      {/* ... باقي عناصر القائمة الجانبية عندك ... */}
      <button
        onClick={logout}
        className="mt-6 inline-flex items-center gap-2 text-red-400 hover:text-red-300"
      >
        🚪 Log-out
      </button>
    </aside>
  );
}
