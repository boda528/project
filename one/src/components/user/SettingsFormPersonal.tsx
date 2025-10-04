"use client";
import { useEffect, useState, useRef } from "react";
import { API_BASE_URL } from "@/lib/api";

type CV = {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  objective?: string;
};

export default function SettingsFormPersonal() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // ---- USER FIELDS
  const [fullName, setFullName] = useState("");
  const [headline, setHeadline] = useState("");
  const [experience, setExperience] = useState("");
  const [education, setEducation] = useState("");
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const profileFileRef = useRef<HTMLInputElement>(null);

  // ---- CV FIELDS
  const [cv, setCv] = useState<CV>({});

  // ----- fetch settings
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access");
        const res = await fetch(`${API_BASE_URL}/api/settings/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        const u = data.user || {};
        const c = data.cv || {};

        setFullName(u.full_name || "");
        setHeadline(u.headline || "");
        setExperience(u.experience || "");
        setEducation(u.education || "");
        if (u.profile_picture_url) setProfilePreview(u.profile_picture_url);

        setCv({
          first_name: c.first_name || (u.full_name ? u.full_name.split(" ")[0] : ""),
          last_name: c.last_name || (u.full_name ? u.full_name.split(" ").slice(1).join(" ") : ""),
          email: c.email || u.email || "",
          phone: c.phone || "",
          location: c.location || "",
          linkedin: c.linkedin || "",
          objective: c.objective || "",
        });
      } catch (e: any) {
        setMessage("Failed to load settings: " + e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const onChooseProfile = () => profileFileRef.current?.click();

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setProfilePreview(url);
  };

  const save = async () => {
    try {
      setSaving(true);
      setMessage("");

      const token = localStorage.getItem("access");
      const fd = new FormData();

      // USER
      fd.append("full_name", fullName);
      fd.append("headline", headline);
      fd.append("experience", experience);
      fd.append("education", education);
      if (profileFileRef.current?.files?.[0]) {
        fd.append("profile_picture", profileFileRef.current.files[0]);
      }

      // CV
      fd.append("first_name", cv.first_name || "");
      fd.append("last_name", cv.last_name || "");
      fd.append("cv_email", cv.email || "");
      fd.append("phone", cv.phone || "");
      fd.append("location", cv.location || "");
      fd.append("linkedin", cv.linkedin || "");
      fd.append("objective", cv.objective || "");

      const res = await fetch(`${API_BASE_URL}/api/settings/`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Saved successfully");
      } else {
        setMessage("❌ " + (data?.message || "Save failed"));
      }
    } catch (e: any) {
      setMessage("⚠️ " + e.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-gray-300">Loading...</div>;

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <h3 className="text-lg font-semibold">Basic Information</h3>

      <div className="grid grid-cols-12 gap-6">
        {/* Profile picture */}
        <div className="col-span-12 md:col-span-4">
          <div className="border border-gray-800 rounded-xl p-4 h-full flex flex-col items-center justify-center">
            <div
              onClick={onChooseProfile}
              className="w-full h-48 bg-[#0c0c0c] border border-dashed border-gray-700 rounded-xl flex items-center justify-center cursor-pointer"
            >
              {profilePreview ? (
                <img src={profilePreview} alt="profile" className="max-h-44 rounded-lg" />
              ) : (
                <div className="text-center text-green-400">
                  <div className="mb-2 text-2xl">⬆️</div>
                  <div>Browse photo or drop here</div>
                  <div className="text-xs text-gray-500">A photo larger than 400px works best. Max 5MB.</div>
                </div>
              )}
            </div>
            <input ref={profileFileRef} type="file" accept="image/*" className="hidden" onChange={onFileChange} />
          </div>
        </div>

        {/* Form fields */}
        <div className="col-span-12 md:col-span-8 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400">Full name</label>
              <input
                className="w-full mt-1 bg-[#0f0f0f] border border-gray-700 rounded px-3 py-2"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full name"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400">Title/headline</label>
              <input
                className="w-full mt-1 bg-[#0f0f0f] border border-gray-700 rounded px-3 py-2"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="Ex: Product Designer"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400">Experience</label>
              <input
                className="w-full mt-1 bg-[#0f0f0f] border border-gray-700 rounded px-3 py-2"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="e.g. 5+ Years"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400">Education</label>
              <input
                className="w-full mt-1 bg-[#0f0f0f] border border-gray-700 rounded px-3 py-2"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                placeholder="e.g. Bachelor's in Computer Science"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={save}
              disabled={saving}
              className="bg-[#32c24d] hover:bg-green-600 text-white font-semibold px-6 py-2 rounded"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
            {message && <span className="ml-3 text-sm">{message}</span>}
          </div>
        </div>
      </div>

      {/* Your CV/Resume (عرض واحد فقط) */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold">Your CV/Resume</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
          <div className="border border-gray-800 rounded-xl p-4">
            <div className="text-sm text-gray-400 mb-2">Name</div>
            <div className="font-medium">{cv.first_name || ""} {cv.last_name || ""}</div>

            <div className="text-sm text-gray-400 mt-3 mb-1">Email</div>
            <div className="text-sm">{cv.email || ""}</div>

            <div className="flex gap-2 mt-4">
              <a
                href="/user/create-cv" // ✅ دلوقتي بيروح على صفحة Create CV
                className="px-3 py-1 rounded bg-gray-800 hover:bg-gray-700 text-sm"
              >
                Edit Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
