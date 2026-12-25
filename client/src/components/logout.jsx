import React from "react";
import { LogOut } from "lucide-react";

const LogoutButton = ({ onLogout }) => {
  return (
    <button
      onClick={onLogout}
      className="
        group
        flex items-center gap-2
        px-5 py-3
        rounded-xl
        bg-red-500
        text-white
        font-medium
        shadow-lg shadow-red-500/20
        transition-all duration-300
        hover:bg-red-600
        hover:shadow-red-500/40
        hover:scale-105
        active:scale-95
      "
    >
      <LogOut
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
      <span>Logout</span>
    </button>
  );
};

export default LogoutButton;
