import React from "react";
import NavItem from "./NavItem";
import Logo from "./Logo";

const navItems = ["About", "Contacts", "FAQs"];

const Navbar = () => {
  return (
    <nav
      className="backdrop-blur-md bg-white/10 text-white shadow-sm 
                    flex justify-between items-center px-6 py-3 rounded-full z-50 mx-10 mt-6"
    >
      <Logo />
      <ul className="hidden md:flex gap-10 text-[20px] font-[400]">
        {navItems.map((item) => (
          <NavItem key={item} label={item} />
        ))}
      </ul>
      <div className="flex gap-3">
        <button className="bg-[#23D9E9] hover:bg-cyan-400 text-black text-[25px] font-600 px-4 py-1.5 rounded-full shadow h-[55px] w-[165px]">
          Career
        </button>
        <button className="bg-white/70 text-black text-[25px] font-600 px-4 py-1.5 rounded-full shadow h-[55px] w-[165px]">
          App
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
