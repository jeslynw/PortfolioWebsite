import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";
import { experienceList as fallbackExperience } from "@/app/data/experience";
import { educationList as fallbackEducation } from "@/app/data/education";
import { projectList as fallbackProjects } from "@/app/data/projects";

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published", // never show unpublished drafts on the live site
  token: process.env.SANITY_API_READ_TOKEN || undefined,
});

// Live: cache for 60s (the webhook refreshes it instantly). Local dev: always fresh.
const opts = { next: { revalidate: process.env.NODE_ENV === "development" ? 0 : 60, tags: ["sanity"] } };

const EXPERIENCE = `*[_type == "experience"] | order(orderRank asc, _createdAt asc){
  role, company, when, current, location, description, bullets[]{lead, text}, skills, logoBackground,
  "logo": logo.asset->url
}`;
const EDUCATION = `*[_type == "education"] | order(orderRank asc, _createdAt asc){
  school, short, degree, when, current, coursework, club, hackathon,
  "logo": logo.asset->url
}`;
const PROJECTS = `*[_type == "project"] | order(orderRank asc, _createdAt asc){
  title, month_year, category, description, bullets, skills, achievement, link, mediumLink,
  "pics": pics[].asset->url,
  "picNames": pics[].caption
}`;

// If Sanity is unreachable or still empty, the site falls back to the data files.
async function load(query, fallback) {
  try {
    const rows = await client.fetch(query, {}, opts);
    return Array.isArray(rows) && rows.length ? rows : fallback;
  } catch (err) {
    console.error("Sanity fetch failed, using local data:", err?.message);
    return fallback;
  }
}

export async function getExperience() {
  const rows = await load(EXPERIENCE, null);
  if (!rows) return fallbackExperience;
  return rows.map((e) => ({
    ...e,
    bullets: (e.bullets || []).filter((b) => b?.lead || b?.text),
    skills: (e.skills || []).filter(Boolean),
  }));
}

export async function getEducation() {
  const rows = await load(EDUCATION, null);
  if (!rows) return fallbackEducation;
  return rows.map((e) => ({
    ...e,
    coursework: (e.coursework || []).filter(Boolean),
    club: e.club?.lead ? e.club : null,
    hackathon: e.hackathon?.text?.length ? e.hackathon : null,
  }));
}

export async function getProjects() {
  const rows = await load(PROJECTS, null);
  if (!rows) return fallbackProjects;
  return rows.map((p, i) => {
    const bullets = (p.bullets || []).filter(Boolean);
    return {
      ...p,
      number: String(i + 1).padStart(2, "0"),
      pics: p.pics || [],
      picNames: p.picNames || [],
      skills: (p.skills || []).filter(Boolean),
      bullets: bullets.length ? bullets : null,
      description: bullets.length ? bullets.join(" ") : p.description || "",
    };
  });
}
