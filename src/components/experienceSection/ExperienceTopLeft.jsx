import React from 'react'
import ExperienceInfo from './ExperienceInfo'

const ExperienceTopLeft = () => {
  return (
    <div className="flex flex-col gap-6 w-[300px]">
        <p className="text-orange-400 font-bold uppercase text-3xl font-special text-center">Scince 2024</p>
        <div className="flex justify-center items-center gap-4"> 
          <ExperienceInfo number="1" text="Years"/>
          <p className="font-bold text-6xl text-amber-700 -mt-8">-</p>
          <ExperienceInfo number="3" text="Wbesites"/>
            
        </div>
        <p className="text-center text-white">Passionate web developer with 1 years of experience  and strong Java skills. 
          Always eager to learn and grow</p>
    </div>
  )
}

export default ExperienceTopLeft