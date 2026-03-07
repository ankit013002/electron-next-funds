import React, { useState } from "react";

import { Bell, MessageCircle, Search, Sun, Moon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@radix-ui/react-select";
import UserProfileButton from "./user-profile-button";
const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <div className="flex items-center justify-around min-h-[5vh]">
      {/* Logo select dashboard */}
      <div className="flex items-center gap-x-5">
        <img
          src="../../public/NextFunds.png"
          alt="Logo"
          width={100}
          height={100}
        />
        <select
          defaultValue="Pick a text editor"
          className="select bg-primary text-primary-foreground shadow-xs hover:bg-primary/90"
        >
          <option disabled={true}>Pick an account</option>
          <option>Personal Account</option>
          <option>Business Account</option>
        </select>
      </div>

      {/* Search */}
      <div className="flex items-center">
        <label className="input bg-transparent border-2 border-primary rounded-2xl w-[30vw] max-w-[500px]">
          <Search className="text-primary" />
          <input type="search" className="grow" placeholder="Search" />
        </label>
      </div>

      <label className="flex items-center gap-1 cursor-pointer">
        <Sun size={14} className="text-primary" />
        <input
          type="checkbox"
          checked={isDark}
          onChange={toggleDark}
          className="toggle toggle-xs text-primary border-primary"
        />
        <Moon size={14} className="text-primary" />
      </label>

      {/* chart, notifcations profile*/}
      <div className="flex items-center gap-x-5">
        <UserProfileButton />
      </div>
    </div>
  );
};

export default Navbar;
