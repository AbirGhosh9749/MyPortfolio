import React from 'react'

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
        <h2 className="text-6xl text-cyan-400 mb-4">About Me</h2>
     <p className="text-white">My name is Abir Ghosh and i am a passionate Web Developer with a B.Tech in Computer Science and Engineering from Techno India University. 
        I have hands-on experience in building responsive and visually appealing websites using HTML, CSS, and JavaScript.
        I enjoy turning ideas into functional, user-friendly web interfaces and constantly strive to improve my skills and learn new technologies.
        My goal is to grow as a full-stack developer and contribute to impactful digital experiences.
</p>
<button className="border border-orange-800 rounded-full py-2 px-4 text-lg flex items-center mt-4 hover:bg-orange-400 transition-all duration-500 cursor-pointer md:self-start sm:self-center text-white hover:text-cyan-500 ">My Projects</button>
    </div>
  )
}

export default AboutMeText