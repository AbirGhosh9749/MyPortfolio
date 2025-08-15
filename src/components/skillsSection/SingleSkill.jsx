import React from 'react';

const SingleSkill = ({ imgSvg, text }) => {
  return (
    <div className="relative group hover:-translate-y-4 transition-transform duration-500">
      {/* Orange glowing line behind */}
      <div className="absolute top-6 h-[120px] w-[20px] bg-orange-400 blur-xl opacity-50 z-[-1] rounded-full"></div>

      <div className="flex flex-col items-center gap-3 relative">
        {/* Gradient border around white icon circle */}
        <div className="bg-gradient-to-tr from-orange-800 via-amber-500 to-yellow-400 p-1 rounded-full">
          <div className="bg-white h-[100px] w-[100px] flex items-center justify-center rounded-full shadow-lg transition-all duration-500 group-hover:scale-110">
            {imgSvg}
          </div>
        </div>

        <p className="text-white font-semibold tracking-wide text-lg group-hover:text-orange-300 transition-colors duration-300">
          {text}
        </p>
      </div>
    </div>
  );
};

export default SingleSkill;
