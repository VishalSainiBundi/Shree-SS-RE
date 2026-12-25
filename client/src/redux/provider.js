"use client";

import { useSelector } from "react-redux";

export default function Header() {
  const user = useSelector((state) => state.user.user);

  return (
    <div>
      {user ? `Welcome ${user.name}` : "Not Logged In"}
    </div>
  );
}