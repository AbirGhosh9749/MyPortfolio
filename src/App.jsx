import React from 'react'
import Navbarmain from './components/navbar/Navbarmain'
import HeroMain from './components/heroSection/HeroMain'
import SubHeroSection from './components/heroSection/SubHeroSection'
import HeroGradient from './components/heroSection/HeroGradient'
import AboutMeMain from './components/aboutMeSection/AboutMeMain'
import HelperSection from './components/HelperSection'
import SkillsMain from './components/skillsSection/SkillsMain'
import AllSkills from './components/skillsSection/AllSkills'
import SubSkills from './components/skillsSection/SubSkills'
import ExperienceMain from './components/experienceSection/ExperienceMain'
import ProjectsMain from './components/projectsSection/ProjectsMain'
import ContactMeMain from './components/contactMeSection/ContactMeMain'

function App() {
  return ( 
  <main className="font-body">
      <Navbarmain/>
      <HeroMain/>
      <HeroGradient/>
      <SubHeroSection/>
      <AboutMeMain/>
      <HelperSection/>
      <SkillsMain/>
      <SubSkills/>
      <ExperienceMain/>
      <ProjectsMain/>
      <ContactMeMain/>
  </main>

     )
}

export default App
