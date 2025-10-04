"use client";

import { useEffect, useState } from "react";
import OnboardingNavbar from "@/components/OnboardingNavbar";
import Button from "@/components/Button";
import Image from "next/image";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function Step4SocialMedia() {
  const [links, setLinks] = useState<
    { id?: number; platform: string; icon: string; url: string }[]
  >([
    {
      platform: "Facebook",
      icon: "/companyOnboardingStep4/facebook.png",
      url: "",
    },
    {
      platform: "Twitter",
      icon: "/companyOnboardingStep4/twitter.png",
      url: "",
    },
    {
      platform: "Instagram",
      icon: "/companyOnboardingStep4/instagram.png",
      url: "",
    },
    {
      platform: "GitHub",
      icon: "/companyOnboardingStep4/GitHub.png",
      url: "",
    },
  ]);

  // ✅ تحميل اللينكات المحفوظة من الـ backend
  useEffect(() => {
    const fetchLinks = async () => {
      const token = localStorage.getItem("access");
      if (!token) return;

      try {
        // Social Links
        const res = await fetch(`${API_BASE_URL}/api/social-links/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          if (data.length > 0) {
            setLinks(
              data.map((link: any) => ({
                id: link.id,
                platform: link.platform,
                icon: getPlatformIcon(link.platform),
                url: link.url,
              }))
            );
          }
        }

        // Company Profile
        const resProfile = await fetch(
          `${API_BASE_URL}/api/company-profiles/1/`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (resProfile.ok) {
          const profile = await resProfile.json();
          setLinks((prev) =>
            prev.map((l) => {
              if (l.platform.toLowerCase() === "facebook")
                return { ...l, url: profile.facebook_url || l.url };
              if (l.platform.toLowerCase() === "twitter")
                return { ...l, url: profile.twitter_url || l.url };
              if (l.platform.toLowerCase() === "instagram")
                return { ...l, url: profile.instagram_url || l.url };
              if (l.platform.toLowerCase() === "github")
                return { ...l, url: profile.linkedin_url || l.url };
              return l;
            })
          );
        }
      } catch (err) {
        console.error("❌ Error fetching social links:", err);
      }
    };

    fetchLinks();
  }, []);

  // ✅ function تحدد الأيقونة بناءً على الـ platform
  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "facebook":
        return "/companyOnboardingStep4/facebook.png";
      case "twitter":
        return "/companyOnboardingStep4/twitter.png";
      case "instagram":
        return "/companyOnboardingStep4/instagram.png";
      case "github":
        return "/companyOnboardingStep4/GitHub.png";
      default:
        return "/companyOnboardingStep4/custom.png";
    }
  };

  const handleUrlChange = (id: number | undefined, value: string) => {
    setLinks((prev) =>
      prev.map((l) => (l.id === id ? { ...l, url: value } : l))
    );
  };

  const handlePlatformChange = (id: number | undefined, value: string) => {
    setLinks((prev) =>
      prev.map((l) =>
        l.id === id
          ? { ...l, platform: value, icon: getPlatformIcon(value) }
          : l
      )
    );
  };

  const handleRemove = async (id?: number) => {
    if (!id) return;
    const token = localStorage.getItem("access");
    if (!token) return;

    try {
      await fetch(`${API_BASE_URL}/api/social-links/${id}/`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setLinks((prev) => prev.filter((l) => l.id !== id));
    } catch (err) {
      console.error("❌ Failed to delete link:", err);
    }
  };

  // ✅ Add new link AND save it immediately in backend
  const handleAdd = async () => {
    const token = localStorage.getItem("access");
    if (!token) {
      alert("⚠️ Please login first");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/social-links/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          platform: "New Platform",
          url: "",
        }),
      });

      if (res.ok) {
        const created = await res.json();
        setLinks((prev) => [
          ...prev,
          {
            id: created.id,
            platform: created.platform,
            icon: getPlatformIcon(created.platform),
            url: created.url,
          },
        ]);
      } else {
        const errorText = await res.text();
        console.error("❌ Backend Error:", errorText);
        alert("❌ Failed to add new social link: " + errorText);
      }
    } catch (err) {
      console.error("❌ Error adding new social link:", err);
      alert("⚠️ Something went wrong. Please try again.");
    }
  };

  // ✅ تعديل: بعد الحفظ يروح Step3
  const handleSave = async () => {
    const token = localStorage.getItem("access");
    if (!token) {
      alert("⚠️ Please login first");
      return;
    }

    try {
      // ✅ Update/Save in SocialLink table
      for (const link of links) {
        if (link.url) {
          if (link.id) {
            await fetch(`${API_BASE_URL}/api/social-links/${link.id}/`, {
              method: "PATCH",
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                platform: link.platform,
                url: link.url,
              }),
            });
          }
        }
      }

      // ✅ Save in CompanyProfile too
      const formData = new FormData();
      formData.append(
        "facebook_url",
        links.find((l) => l.platform.toLowerCase() === "facebook")?.url || ""
      );
      formData.append(
        "twitter_url",
        links.find((l) => l.platform.toLowerCase() === "twitter")?.url || ""
      );
      formData.append(
        "instagram_url",
        links.find((l) => l.platform.toLowerCase() === "instagram")?.url || ""
      );
      formData.append(
        "linkedin_url",
        links.find((l) => l.platform.toLowerCase() === "github")?.url || ""
      );

      await fetch(`${API_BASE_URL}/api/company-profiles/1/`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      // ✅ بعد الحفظ يروح Step3
      window.location.href = "/employer/onboarding/step3";
    } catch (err) {
      console.error("❌ Error saving social links:", err);
      alert("❌ Failed to save social links");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center">
      <OnboardingNavbar activeStep="Social Media Profile" progress="50%" />

      <main className="bg-black w-full max-w-5xl px-10 mt-10">
        <form className="space-y-6">
          {links.map((link, idx) => (
            <div
              key={link.id ?? idx}
              className="flex items-center gap-3 border border-gray-600 rounded-md px-3 py-2"
            >
              <Image
                src={link.icon}
                alt={link.platform || "Custom"}
                width={22}
                height={22}
              />
              <input
                type="text"
                value={link.platform}
                onChange={(e) =>
                  handlePlatformChange(link.id, e.target.value)
                }
                placeholder="Platform name (e.g. TikTok)"
                className="w-40 px-3 py-2 rounded-md bg-black border border-gray-600 text-white focus:outline-none focus:border-green-500"
              />
              <input
                type="url"
                value={link.url}
                onChange={(e) => handleUrlChange(link.id, e.target.value)}
                placeholder="Profile link/url"
                className="flex-1 px-3 py-2 rounded-md bg-black border border-gray-600 text-white focus:outline-none focus:border-green-500"
              />
              {link.id && (
                <button
                  type="button"
                  onClick={() => handleRemove(link.id)}
                  className="text-green-500 hover:text-green-400 text-lg font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={handleAdd}
            className="w-full py-2 border border-dashed border-gray-500 text-gray-400 hover:text-green-500 hover:border-green-500 rounded-md"
          >
            + Add New Social Link
          </button>

          <div className="flex justify-between mt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                window.location.href = "/employer/onboarding/step2";
              }}
            >
              ← Previous
            </Button>
            <Button type="button" onClick={handleSave}>
              Save & Next →
            </Button>
          </div>
        </form>
      </main>

      <footer className="w-full mt-16 py-4 text-center text-gray-500 text-sm border-t border-gray-700">
        © 2025 CareerBridge - Job Portal. All rights reserved
      </footer>
    </div>
  );
}
