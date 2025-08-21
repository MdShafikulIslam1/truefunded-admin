import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import truefundedlogo from "../../../public/icons/logo.svg";
import { menuItems } from "./MenuItems";

const SideBar = () => {
  const [activeMenu, setActiveMenu] = useState("Overview");
  const pathName = usePathname();

  useEffect(() => {
    setActiveMenu(pathName);
  }, [pathName]);

  return (
    <div className="w-64 h-screen text-white flex flex-col border-r border-white/30 bg-tableBg">
      {/* Branding Section */}
      <div className="sticky top-0 z-10 bg-black">
        <div className="flex items-center justify-center py-6 px-4 border-b border-gray-800">
          <Link href="/">
            <Image
              src={truefundedlogo}
              alt="SBT Token Logo"
              width={120}
              height={120}
            />
          </Link>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 mt-3 transition-colors duration-500">
        <nav className="flex flex-col space-y-2">
          {menuItems.map(({ name, href, icon: Icon }) => (
            <Link key={name} href={href}>
              <div
                onClick={() => setActiveMenu(name)}
                className={`flex items-center p-3 space-x-3 rounded transition-colors cursor-pointer ${
                  activeMenu === href
                    ? "bg-gradient-to-r from-[rgba(252,176,64,0)] from-[38.11%] to-[rgba(252,176,64,0.5)] to-[100%]"
                    : ""
                }`}
              >
                {Icon && <Icon className="text-xl" />}
                <span className="text-sm font-medium">{name}</span>
              </div>
            </Link>
          ))}
        </nav>
      </div>

      {/* Bottom Fixed Section */}
      <div className="border-t border-[#FFFFFF4D] px-4 py-4 bg-[#1F1F1F]">
        <Link
          href="/dashboard/trading-plans"
          className="block px-6 py-2 bg-[#FCB04054] text-white rounded-full text-sm font-semibold text-center border border-[#FCB040] hover:bg-[#FCB040]"
        >
          Join Discord
        </Link>
      </div>
    </div>
  );
};

export default SideBar;
