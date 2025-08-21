"use client";

import { signOut, useSession } from "next-auth/react";
import React, { useState } from "react";
import SideBar from "../Sidebar/Sidebar";
import { ChevronDown, Menu } from "lucide-react";

const settings = ["Profile", "Account", "Dashboard"];

export default function DashboardDrawer({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = (setting: string) => {
    setAnchorElUser(null);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Top Navbar */}
      <header className="fixed w-full bg-sidebar-background text-white shadow-sm flex justify-between z-20 items-center h-16 px-6  md:pl-64 border-b border-gray-700/50 ">
        <div className="flex items-center">
          <button onClick={handleDrawerToggle} className="text-white md:hidden">
            <Menu size={24} />
          </button>
          <span className="ml-2 text-gray-400">Dashboard</span>
        </div>
        <div className="flex items-center space-x-4">
          {/* <FiBell
            size={24}
            className="text-gray-300 hover:text-white cursor-pointer"
          /> */}

          <div
            className="flex items-center space-x-2 cursor-pointer bg-gray-500/20 py-1 px-3 rounded-full"
            onMouseOver={handleOpenUserMenu}
          >
            <div className="w-8 h-8 bg-[#FCB040] rounded-full"></div>
            <span className="text-sm">
              {session?.data?.user?.name || "User"}
            </span>
            <ChevronDown  className="text-gray-300" />
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 h-full w-80  text-white shadow-md transition-transform transform ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 z-20`}
      >
        <SideBar />
      </aside>

      {/* Main Content */}
      <main className="flex-1 pt-16 pb-6 pl-8 bg-background overflow-y-auto md:ml-64">
        <div className="p-4">{children}</div>
      </main>

      {/* User Menu Dropdown */}
      {anchorElUser && (
        <div
          className="absolute top-16 right-4 shadow-lg rounded-md w-48 z-50  p-2 bg-primary"
          onMouseLeave={() => handleCloseUserMenu("")}
        >
          {/* {settings.map((setting) => (
            <button
              key={setting}
              onClick={() => handleCloseUserMenu(setting)}
              className="block w-full px-4 py-2 text-left hover:bg-gray-200"
            >
              {setting}
            </button>
          ))} */}
          <button
            onClick={() => signOut()}
            className="block w-full px-4 py-2 text-left bg-primary rounded-md"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
