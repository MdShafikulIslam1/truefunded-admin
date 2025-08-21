"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import TrueFundedTable, { Badge, TableColumn } from "@/components/Table/Table"; // Make sure TableColumn is exported
import UserAnalyticsDashboard, {
  UserCard,
} from "@/components/UserCard/UserCard";
import { Button } from "@/components/ui/button";

type TAffiliatePortal = {
  id: string;
  totalReferral: number;
  challengeSold: number;
  withdraw: number;
  earnCommission: number;
  requestedPayout: number;
  created: string;
  status: string;
};

const AffiliatePortalPage = () => {
  const [activeTab, setActiveTab] = useState<"Monthly" | "Weekly" | "Today">(
    "Today"
  );

  const mockData: TAffiliatePortal[] = Array.from({ length: 50 }, (_, i) => ({
    id: "6523598ED",
    totalReferral: 50,
    challengeSold: 120,
    withdraw: 80,
    earnCommission: 2300,
    requestedPayout: 2500,
    created: "31 May 2025, 12:00am",
    status: "Published",
  }));

  const columns: TableColumn<TAffiliatePortal>[] = [
    // {
    //   key: "id",
    //   title: "ID",
    //   cellClassName: "text-green-400 font-mono",
    // },
    {
      key: "id",
      title: "ID",
    },
    {
      key: "totalReferral",
      title: "Total Referral",
    },
    {
      key: "challengeSold",
      title: "Challenges Sold ($)",
    },
    {
      key: "withdraw",
      title: "Withdraw ($)",
    },
    {
      key: "earnCommission",
      title: "Earn Commissions ($)",
    },
    {
      key: "requestedPayout",
      title: "Requested Payout ($)",
    },
    {
      key: "created",
      title: "Created at",
      cellClassName: "text-gray-400",
    },
    {
      key: "status",
      title: "Status",
      render: (value) => <Badge variant="success">{value}</Badge>,
    },
  ];

  const handleEdit = (item: TAffiliatePortal) => {
    console.log("Edit:", item);
  };

  const handleDelete = (item: TAffiliatePortal) => {
    console.log("Delete:", item);
  };

  const tabs: Array<"Monthly" | "Weekly" | "Today"> = [
    "Monthly",
    "Weekly",
    "Today",
  ];

  return (
    <div className="text-white space-y-4">
      {/* Analytics Board */}
      <div>
        <div className="grid grid-cols-3 gap-12">
          <UserCard title="Total Referrals" value="350" isActive={true} />
          <UserCard title="Challenges Sold" value="150" />
          <UserCard title="Agerage Order" value="200" />
        </div>
      </div>
      {/* Announcements table */}
      <div className="w-full h-full gap-4">
        {/* Recen Challenge Activitice Table */}
        {/* Left Side */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <div className=" flex gap-4 w-full justify-between items-center">
              <div className="flex gap-2">
                <h1 className="text-2xl font-bold">Affiliate Portal</h1>
                <div className="flex bg-slate-800 rounded-lg p-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 rounded-md transition-colors ${
                        activeTab === tab
                          ? "bg-orange-500 text-white"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Button className="bg-orange-500 text-white">
                  <Plus /> Add New
                </Button>
              </div>
            </div>
          </div>

          {/* Table */}
          <TrueFundedTable<any>
            data={mockData}
            columns={columns}
            itemsPerPage={10}
            // onEdit={handleEdit}
            // onDelete={handleDelete}
            showPagination={true}
            // title="Trading Accounts"
          />
        </div>
      </div>
    </div>
  );
};

export default AffiliatePortalPage;
