"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import TrueFundedTable, { Badge, TableColumn } from "@/components/Table/Table"; // Make sure TableColumn is exported
import UserAnalyticsDashboard, {
  UserCard,
} from "@/components/UserCard/UserCard";

type Account = {
  id: string;
  platform: string;
  plan: string;
  balance: string;
  equity: string;
  status: string;
  created: string;
  rank: number;
  kyc: "Verified" | "Pending";
};

const UserPage = () => {
  const [activeTab, setActiveTab] = useState<"Monthly" | "Weekly" | "Today">(
    "Today"
  );

  const mockData: Account[] = Array.from({ length: 50 }, (_, i) => ({
    id: `E58456${88 + i}`, // ✅ Fixed template string
    platform: "MT5",
    plan: "1 Step",
    balance: "$50,000",
    equity: "$50,100",
    status: "Active",
    created: "31 May 2025, 12:00am",
    rank: 1,
    kyc: i % 5 === 1 ? "Pending" : "Verified",
  }));

  const columns: TableColumn<Account>[] = [
    {
      key: "id",
      title: "ID",
      cellClassName: "text-green-400 font-mono",
    },
    {
      key: "platform",
      title: "Platform",
    },
    {
      key: "plan",
      title: "Plan",
    },
    {
      key: "balance",
      title: "Balance",
    },
    {
      key: "equity",
      title: "Equity/Drawdown",
      cellClassName: "text-green-400",
    },
    {
      key: "status",
      title: "Status",
      render: (value) => <Badge variant="success">{value}</Badge>,
    },
    {
      key: "created",
      title: "Created at",
      cellClassName: "text-gray-400",
    },
    {
      key: "rank",
      title: "Rank",
    },
    {
      key: "kyc",
      title: "KYC",
      render: (value) => (
        <Badge variant={value === "Verified" ? "success" : "warning"}>
          {value}
        </Badge>
      ),
    },
  ];

  const handleEdit = (item: Account) => {
    console.log("Edit:", item);
  };

  const handleDelete = (item: Account) => {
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
        <div className="grid grid-cols-3 gap-4">
          <UserCard title="Active User" value="350" isActive={true} />
          <UserCard title="Inactive User" value="150" />
          <UserCard title="New User" value="200" />
        </div>
      </div>

      {/* user table */}
      <div className="w-full h-full gap-4">
        {/* Recen Challenge Activitice Table */}
        {/* Left Side */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <div className=" flex gap-4 w-full">
              <div className="flex gap-2">
                <h1 className="text-2xl font-bold">Users</h1>
                {/* <div className="bg-amber-800 text-white px-6 py-2 rounded text-xl font-bold inline-block min-w-[60px] text-center">
                  250
                </div> */}
              </div>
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
          </div>

          {/* Table */}
          <TrueFundedTable<Account>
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

export default UserPage;
