import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Cover from "./components/Cover";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Toolkit from "./components/Toolkit";
import Projects from "./components/Projects";
// import Writing from "./components/Writing";
import Petals from "./components/Petals";
import { Rule } from "./components/ui";
import { getEducation, getExperience, getProjects } from "@/sanity/content";

export default async function Home() {
  const [experienceList, educationList, projectList] = await Promise.all([
    getExperience(),
    getEducation(),
    getProjects(),
  ]);

  return (
    <div className="grid min-h-screen grid-cols-[244px_minmax(0,1fr)] items-start max-[900px]:grid-cols-1">
      <Sidebar />

      <div className="paper min-h-screen shadow-paper max-[900px]:shadow-none max-[900px]:pb-16">
        <TopBar />

        {/* The Notion cover banner. The page icon below overlaps its lower edge. */}
        <div className="relative h-[clamp(120px,20vh,176px)] max-[600px]:h-[84px] overflow-hidden bg-[radial-gradient(120%_140%_at_15%_0%,var(--sakura-200),transparent_55%),linear-gradient(105deg,#6E8159_0%,var(--sage)_55%,var(--sage-mid)_100%)]">
          <Petals />
        </div>

        <div className="mx-auto max-w-[1000px] px-[42px] pb-24 max-[900px]:px-5">
          <Cover />
          <Rule />
          <About />
          <Rule />
          <Experience items={experienceList} />
          <Rule />
          <Education items={educationList} />
          <Rule />
          <Projects items={projectList} />
          <Rule />
          <Toolkit />
          {/* <Rule />
          <Writing /> */}
        </div>
      </div>
    </div>
  );
}
