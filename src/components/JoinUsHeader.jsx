import React from "react";
import bgImage from "../assets/aboutHeader.jpg";

const JoinUsHeader = () => {
  return (
    <header
      className="relative h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0" />
      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex justify-end px-8 py-6 z-10 text-gray-300 text-[30px] underline underline-offset-4 space-x-20 font-medium">
        <a href="#home" className="hover:text-gray-600 transition">
          Home
        </a>
        <a href="#contact" className="hover:text-gray-600 transition">
          Contact
        </a>
        <a href="#about" className="hover:text-gray-600 transition">
          About us
        </a>
      </nav>
      {/* Center Text */}
      <div className="relative z-10 flex pt-30 items-start justify-center h-full">
        <h1 className="text-white text-5xl md:text-[120px] font-bold drop-shadow-lg">
          Join to us<span className="text-white">!</span>
        </h1>
      </div>
    </header>
  );
};

export default JoinUsHeader;
