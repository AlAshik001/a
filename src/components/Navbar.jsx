import React from "react";
import NavItem from "./NavItem";
import Logo from "./Logo";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = ["About", "Contacts", "FAQs"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="backdrop-blur-md bg-white/10 text-white shadow-sm 
                   flex justify-between items-center px-6 py-3 rounded-full z-50 mx-4 md:mx-10 mt-6 relative"
    >
      {/* Logo */}
      <Logo />

      {/* Desktop Nav */}
      <ul className="hidden md:flex gap-10 text-[20px] font-[400]">
        {navItems.map((item) => (
          <NavItem key={item} label={item} />
        ))}
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden md:flex gap-3">
        <button className="bg-[#23D9E9] hover:bg-cyan-400 text-black text-[25px] font-600 px-4 py-1.5 rounded-full shadow h-[55px] w-[165px]">
          Career
        </button>
        <button className="bg-white/70 text-black text-[25px] font-600 px-4 py-1.5 rounded-full shadow h-[55px] w-[165px]">
          App
        </button>
      </div>

      {/* Mobile Hamburger */}
      <div
        className="md:hidden text-3xl text-white z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-[70px] right-0 w-1/2 my-5 backdrop-blur-md bg-white/80 text-black rounded-xl shadow-lg px-6 py-4 flex flex-col text-center items-center gap-4 text-[18px] font-medium md:hidden z-50">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="w-full hover:underline"
            >
              {item}
            </a>
          ))}
          <button className="bg-[#23D9E9] hover:bg-cyan-400 text-black w-3/4 text-[20px] font-600 px-4 py-2 rounded-full shadow">
            Career
          </button>
          <button className="bg-black/10 hover:bg-black/20 w-3/4 text-black text-[20px] font-600 px-4 py-2 rounded-full shadow">
            App
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
