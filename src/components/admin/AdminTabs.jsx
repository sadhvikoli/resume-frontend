import { Tabs, Tab } from "@mui/material";
import { useState } from "react";
import EducationList from "./lists/EducationList";
import ExperienceList from "./lists/ExperienceList";
import SkillsList from "./lists/SkillsList";
import ProjectsList from "./lists/ProjectsList";
import CertificationsList from "./lists/CertificationsList";
import AdminProfile from "./forms/AdminProfile";

export default function AdminTabs() {
  const [tab, setTab] = useState(0);

  return (
    <>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
                <Tab label="Profile"/>
        <Tab label="Education" />
        <Tab label="Experience" />
        <Tab label="Skills" />
        <Tab label="Projects" />
        <Tab label="Certifications" />
      </Tabs>

{tab === 0 && <AdminProfile />}
      {tab === 1 && <EducationList />}
      {tab === 2 && <ExperienceList />}
      {tab === 3 && <SkillsList />}
      {tab === 4 && <ProjectsList />}
      {tab === 5 && <CertificationsList />}
    </>
  );
}
