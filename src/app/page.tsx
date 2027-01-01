import "./manuscript.css";
import Manuscript from "@/components/ms/Manuscript";
import { getProjects, getExperiences, getSkillGroups, getSiteFiles } from "@/lib/portfolio-data";

export const instant = false;

export default async function Home() {
  const [projects, experiences, skillGroups, files] = await Promise.all([
    getProjects(),
    getExperiences(),
    getSkillGroups(),
    getSiteFiles(),
  ]);

  return (
    <Manuscript
      projects={projects}
      experiences={experiences}
      skillGroups={skillGroups}
      portraitSrc={files.portraitSrc}
      resumeHref={files.resumeHref}
    />
  );
}
