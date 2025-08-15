import React from 'react';
import { FaHtml5, FaCss3Alt,FaJava, FaNodeJs } from "react-icons/fa";
import { SiTypescript, SiRedux } from "react-icons/si";
import { RiReactjsFill, RiTailwindCssFill } from "react-icons/ri";
import SingleSkill from './SingleSkill';

const skills = [
  { skill: "HTML", icon: FaHtml5 },
  { skill: "CSS", icon: FaCss3Alt },
  { skill: "JavaScript", icon: FaNodeJs },
 // { skill: "TypeScript", icon: SiTypescript },
  { skill: "ReactJs", icon: RiReactjsFill },
 // { skill: "Redux", icon: SiRedux },
  { skill: "Java", icon: FaJava },
  
  { skill: "TailwindCss", icon: RiTailwindCssFill },
];

const AllSkills = () => {
  return (
    <section className="bg-gradient-to-br from-[#240016] via-[#3f0030] to-[#1a0014] py-6">
      <h2 className="text-center text-4xl text-white font-bold mb-10">Tech Stack</h2>
      <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto px-4">
        {skills.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <SingleSkill
              key={index}
              text={item.skill}
              imgSvg={<IconComponent className="text-5xl text-cyan-700 group-hover:text-cyan-500 transition-colors duration-300" />}
            />
          );
        })}
      </div>
    </section>
  );
};

export default AllSkills;
