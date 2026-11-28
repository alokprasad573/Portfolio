import { NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";
import { EDUCATION } from "@/data/education";
import { TECHNOLOGY_CATEGORIES } from "@/data/technologies";
import { PROJECTS } from "@/data/projects";
import { CERTIFICATIONS } from "@/data/certifications";
import { SOCIALS } from "@/data/socials";

export async function GET() {
  const lines: string[] = [
    `${PROFILE.name.toUpperCase()} - ${PROFILE.role.toUpperCase()}`,
    `${PROFILE.location} | ${PROFILE.academicStatus}`,
    `Email: ${PROFILE.email}`,
    ...SOCIALS.filter((s) => s.id !== "email").map(
      (s) => `${s.label}: ${s.href}`
    ),
    "",
    "SUMMARY",
    "-------",
    PROFILE.aboutParagraph1,
    PROFILE.aboutParagraph2,
    "",
    "EDUCATION",
    "---------",
    ...EDUCATION.map(
      (edu) =>
        `${edu.duration} | ${edu.institution}${edu.institutionNote ? ` (${edu.institutionNote})` : ""} - ${edu.degree} (${edu.location})`
    ),
    "",
    "TECHNICAL SKILLS",
    "----------------",
    ...TECHNOLOGY_CATEGORIES.map(
      (cat) => `${cat.label}: ${cat.items.map((i) => i.name).join(", ")}`
    ),
    "",
    "MISSION ARCHIVE (SELECTED PROJECTS)",
    "-----------------------------------",
    ...PROJECTS.flatMap((p) => [
      `${p.indexLabel}. ${p.name} (${p.categoryLabel})`,
      `   ${p.positioning}`,
      `   Stack: ${p.stack.join(", ")}`,
      `   Live: ${p.liveUrl} | Repo: ${p.repoUrl}`,
      "",
    ]),
    "CERTIFICATIONS",
    "--------------",
    ...CERTIFICATIONS.map(
      (c) => `${c.date} | ${c.title} - ${c.provider} (${c.url})`
    ),
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Alok-Prasad-Engineering-Resume.txt"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
