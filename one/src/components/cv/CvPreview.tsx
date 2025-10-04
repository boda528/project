"use client";
import React from "react";

export default function CvPreview({ data }: any) {
  const cv = {
    first_name: data.first_name || data.firstName,
    last_name: data.last_name || data.lastName,
    email: data.email,
    phone: data.phone,
    location: data.location,
    linkedin: data.linkedin,
    website: data.website,
    objective: data.objective,
    skills: Array.isArray(data.skills)
      ? data.skills
      : (typeof data.skills === "string" && data.skills.length > 0
          ? data.skills.split(",").map((s: string) => s.trim())
          : []),
    educations: data.educations || [],
    experiences: data.experiences || [],
    projects: data.projects || [],
    custom_sections: data.custom_sections || [],
  };

  return (
    <div className="max-w-3xl mx-auto bg-white text-black p-8 font-serif leading-relaxed">
      {/* Header */}
      <h1 className="text-3xl font-bold text-center uppercase tracking-wide">
        {(cv.first_name || "FIRSTNAME") + " " + (cv.last_name || "LASTNAME")}
      </h1>
      <p className="text-center text-sm text-gray-700 mt-2">
        {cv.phone || ""} {cv.phone && cv.location ? "⋄" : ""} {cv.location || ""}
      </p>
      <p className="text-center text-sm text-gray-700">
        {cv.email || ""}
        {cv.email && (cv.linkedin || cv.website) ? " ⋄ " : ""}
        {cv.linkedin && (
          <>
            <a href={cv.linkedin} className="text-blue-600 underline">linkedin</a>
            {cv.website ? " ⋄ " : ""}
          </>
        )}
        {cv.website && <a href={cv.website} className="text-blue-600 underline">website</a>}
      </p>

      {/* Objective */}
      {cv.objective && (
        <Section title="OBJECTIVE">
          <p>{cv.objective}</p>
        </Section>
      )}

      {/* Education */}
      {cv.educations?.length > 0 && (
        <Section title="EDUCATION">
          {cv.educations.map((edu: any, i: number) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between">
                <div>
                  <span className="font-bold">{edu.degree || edu.title}</span>
                  {edu.school && <> , <span className="italic">{edu.school}</span></>}
                </div>
                {(edu.from || edu.to) && (
                  <span className="text-sm text-gray-600">
                    {edu.from || ""}{edu.from && edu.to ? " – " : ""}{edu.to || ""}
                  </span>
                )}
              </div>
              {edu.location && <div className="text-sm text-gray-600">{edu.location}</div>}
            </div>
          ))}
        </Section>
      )}

      {/* Skills */}
      {cv.skills?.length > 0 && (
        <Section title="SKILLS">
          <ul className="list-disc ml-6">{cv.skills.map((s: string, i: number) => <li key={i}>{s}</li>)}</ul>
        </Section>
      )}

      {/* Experience */}
      {cv.experiences?.length > 0 && (
        <Section title="EXPERIENCE">
          {cv.experiences.map((exp: any, i: number) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between">
                <div>
                  <p className="font-bold">{exp.role}</p>
                  <p className="italic">{exp.company}</p>
                </div>
                {(exp.from || exp.to) && (
                  <span className="text-sm text-gray-600">
                    {exp.from || ""}{exp.from && exp.to ? " – " : ""}{exp.to || ""}
                  </span>
                )}
              </div>
              {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
              {Array.isArray(exp.tasks) && exp.tasks.length > 0 && (
                <ul className="list-disc ml-6">{exp.tasks.map((t: string, j: number) => <li key={j}>{t}</li>)}</ul>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* Projects */}
      {cv.projects?.length > 0 && (
        <Section title="PROJECTS">
          {cv.projects.map((p: any, i: number) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between">
                <p className="font-bold">{p.title}</p>
                {(p.from || p.to) && (
                  <span className="text-sm text-gray-600">
                    {p.from || ""}{p.from && p.to ? " – " : ""}{p.to || ""}
                  </span>
                )}
              </div>
              {p.location && <p className="text-sm text-gray-600">{p.location}</p>}
              {p.desc && <p>{p.desc}</p>}
            </div>
          ))}
        </Section>
      )}

      {/* Custom Sections */}
      {cv.custom_sections?.length > 0 &&
        cv.custom_sections.map((sec: any, i: number) => (
          <Section key={i} title={sec.section_name || sec.title || "SECTION"}>
            {Array.isArray(sec.items) ? (
              sec.items.map((it: any, k: number) => (
                <div key={k} className="mb-2">
                  <div className="flex justify-between">
                    <p className="font-bold">{it.title}</p>
                    {(it.from || it.to) && (
                      <span className="text-sm text-gray-600">
                        {it.from || ""}{it.from && it.to ? " – " : ""}{it.to || ""}
                      </span>
                    )}
                  </div>
                  {it.location && <p className="text-sm text-gray-600">{it.location}</p>}
                  {it.subtitle && <p className="italic">{it.subtitle}</p>}
                  {it.details && <p>{it.details}</p>}
                </div>
              ))
            ) : (
              <>
                {sec.subtitle && <p className="italic">{sec.subtitle}</p>}
                {sec.details && <p>{sec.details}</p>}
              </>
            )}
          </Section>
        ))}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <h2 className="uppercase font-bold border-b border-gray-400 mb-2">{title}</h2>
      {children}
    </div>
  );
}
