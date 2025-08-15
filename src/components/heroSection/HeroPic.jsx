import React from 'react';
import { PiHexagonThin } from "react-icons/pi";

const HeroPic = () => {
  return (
    <div className="relative h-full flex items-center justify-center md:translate-x-48">
      {/* Hexagon Background */}
      <div className="absolute -z-10 animate-pulse">
        <PiHexagonThin className="h-[350px] w-auto text-blue-100 blur-md animate-spin-slow" />
      </div>

      {/* Profile Picture with Ring */}
      <div className="relative w-58 h-48 md:w-46 md:h-56 rounded-full ring-4 ring-white shadow-xl overflow-hidden z-10">
        <img
          src="/images/Abirpic.jpg"
          alt="Abir Ghosh"
          className="object-cover w-full h-full rounded-full"
        />
      </div>
    </div>
  );
};

export default HeroPic;
