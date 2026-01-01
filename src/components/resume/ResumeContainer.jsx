import SectionTitle from "../common/SectionTitle";
import Certifications from "./Certifications";
import EducationTimeline from "./EducationTimeline";
import ExperienceTimeline from "./ExperienceTimeline";
import Projects from "./Projects";
import { Skills } from "./Skills";


export default function ResumeContainer({ data }) {
  return (
    <>
      <SectionTitle title="Education" />
      <EducationTimeline education={data.education} />

      <SectionTitle title="Experience" />
      <ExperienceTimeline experience={data.experience} />

      <SectionTitle title="Skills" />
      <Skills skills={data.skills} />

      <SectionTitle title="Projects" />
      <Projects projects={data.projects} />

      <SectionTitle title="Certifications" />
      <Certifications certifications={data.certifications} />
    </>
  );
}
