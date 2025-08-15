import React from 'react'
import { LuAArrowDown, LuSquareArrowDownLeft, LuSquareArrowDownRight, LuSquareArrowOutDownLeft, LuSquareArrowOutDownRight } from 'react-icons/lu'

const NavbarBtn = () => {
  return<button className="px-6 flex items-center gap-2 py-2 rounded-full text-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-orange-400 shadow-md hover:border-orange hover:scale-105 transition-all duration-300 hover:shadow-cyanShadow">
  Hire Me
  <div className="sm:hidden md:block">
  <LuSquareArrowDownRight/>
  </div>
</button>
}

export default NavbarBtn