import { DrawerItem } from "@/types";
import Link from "next/link";

import { usePathname } from "next/navigation";

type IProps = {
  item: DrawerItem;
};

const SidebarItem = ({ item }: IProps) => {
  const linkPath = `/dashboard/${item.path}`;
  const pathname = usePathname();

  const isActive = pathname === linkPath;

  return (
    <Link href={linkPath} className="block">
      <div
        className={`flex items-center p-2 mb-2 text-gray-300 rounded-lg hover:bg-gray-700 ${
          isActive ? "border-r-4 border-blue-600 text-blue-600" : ""
        }`}
      >
        {/* {item.icon && <span className="mr-3">{item.icon}</span>} */}
        <span>{item.title}</span>
      </div>
    </Link>
  );
};

export default SidebarItem;
