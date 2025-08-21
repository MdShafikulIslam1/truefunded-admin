import DashboardDrawer from "@/components/DashboardDrawer/DashboardDrawer";
import { Facebook ,Youtube,Twitter,Instagram} from "lucide-react";
import Link from "next/link";



const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <DashboardDrawer>
      <div className="flex flex-col min-h-screen">
        {/* Main Content */}
        <div className="bg-background">{children}</div>

        {/* Footer */}
        <div className="rounded-md p-6 border-[0.3px] border-gray-700/50  space-y-2 text-white">
          <div className="flex justify-between">
            <div className="flex gap-4">
              <Link href={"#"}>2025 True-Funded</Link>
              <Link href={"#"}>Privacy Policy</Link>
              <Link href={"#"}>Term & Conditions</Link>
            </div>
            <div className="flex gap-2">
            {/* <AiOutlineDiscord color="white"/> */}
            <Instagram />
           <Facebook />
            <Youtube />
            <Twitter />
            </div>
          </div>
          <p className="text-sm">
            All information provided on this site is intended solely for the
            study purposes related to trading on financial markets.
          </p>
        </div>
      </div>
    </DashboardDrawer>
  );
};

export default AdminLayout;
