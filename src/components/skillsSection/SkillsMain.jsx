import React from 'react';
import SkillsText from './SkillsText';
import AllSkills from './AllSkills';
import AllSkillsSM from './AllSkillsSM';

const SkillsMain = () => {
  return (
    <div id="skills" className="rgb-[69, 0 ,25]] pt-4 pb-6">
  <div className="max-w-[1200px] px-4 mx-auto min-h-[400px] relative overflow-hidden">
    <SkillsText />
  </div>

  {/* Show this on large devices only */}
  <div className="hidden lg:block">
    <AllSkills />
  </div>

  {/* Show this on small/medium devices only */}
  <div className="block lg:hidden">
    <AllSkillsSM />
  </div>
</div>
  );
};

export default SkillsMain;
