import React from "react";

const links = [
  { link: "About Me", section: "about" },
  { link: "Skills", section: "skills" },
  { link: "Experience", section: "experience" },
  { link: "Projects", section: "projects" },
  { link: "Contact", section: "contact" },
];

const NavbarLinks = () => {
  return (
    <ul className="flex flex-row items-center gap-8 text-white font-bold text-center">
      {links.map((link, index) => (
        <li key={index} className="group relative">
          <a
            href={`#${link.section}`}
            className="cursor-pointer hover:text-cyan-400 transition duration-300"
          >
            {link.link}
          </a>
          {/* Underline on hover */}
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
        </li>
      ))}
    </ul>
  );
};

export default NavbarLinks;
