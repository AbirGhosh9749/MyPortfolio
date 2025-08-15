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


const AllSkillsSM = () => {
  return (
    <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-12 my-2">
      {skills.map((item, index) => {
        return (
          <div key={index} className="flex flex-col items-center">
            <item.icon className="text-7xl text-orange" />
            <p className="text-center text-white mt-4">{item.skill}</p>
          </div>
        );
      })}
    </div>
  );
};

export default AllSkillsSM;
