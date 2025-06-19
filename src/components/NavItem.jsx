import React from "react";

const NavItem = ({ label }) => {
  return (
    <li className="cursor-pointer hover:underline hover:text-cyan-300 transition-all duration-150">
      {label}
    </li>
  );
};

export default NavItem;
