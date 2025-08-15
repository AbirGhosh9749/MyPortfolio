import React, { useState } from 'react';
import Navbarlogo from './Navbarlogo';
import NavbarLinks from './NavbarLinks';
import NavbarBtn from './NavbarBtn';
import { GiHamburgerMenu } from "react-icons/gi";

const Navbarmain = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="max-w-[1300px] mx-auto px-4 w-full fixed left-1/2 -translate-x-1/2 z-20 flex gap-4 mt-2">
      {/* Main Nav Container */}
      <div className="flex justify-between w-full max-w-[1200px] mx-auto bg-black items-center p-6 rounded-full border border-orange-500">
        <Navbarlogo />

        {/* Desktop Links */}
        <div className="hidden lg:flex justify-between items-center gap-20">
          <NavbarLinks />
          <NavbarBtn />
        </div>

        {/* Hamburger Menu Icon (Mobile) */}
        <div className="lg:hidden block">
          <button
            onClick={toggleMenu}
            className="text-white text-2xl p-3 border border-orange rounded-full"
          >
            <GiHamburgerMenu />
          </button>
        </div>
      </div>

      {/* Mobile Menu Items */}
      {menuOpen && (
        <div className="lg:hidden absolute top-[90px] left-1/2 -translate-x-1/2 bg-black border border-orange-500 rounded-2xl w-[90%] p-4 flex flex-col items-center gap-4 transition-all duration-300">
          <NavbarLinks />
          <NavbarBtn />
        </div>
      )}
    </nav>
  );
};

export default Navbarmain;
