import {
  LayoutDashboard,
  Trophy,
  Users,
  CreditCard,
  Wallet,
  Share2,
  ShieldCheck,
  Megaphone,
  Download,
  UserCheck
} from "lucide-react";

export const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Challenges", href: "/dashboard/challenges", icon: Trophy },
  { name: "Users", href: "/dashboard/users", icon: Users },
  { name: "Payment", href: "/dashboard/payment", icon: CreditCard },
  { name: "Withdraw", href: "/dashboard/withdraw", icon: Wallet },
  { name: "Affiliate Portal", href: "/dashboard/affiliate-portal", icon: Share2 },
  { name: "Competitions", href: "/dashboard/competitions", icon: Trophy },
  { name: "KYC", href: "/dashboard/kyc", icon: UserCheck },
  { name: "Announcements", href: "/dashboard/announcements", icon: Megaphone },
  { name: "Downloads", href: "/dashboard/downloads", icon: Download },
];
