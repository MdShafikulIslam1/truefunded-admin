"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import TrueFundedTable, { Badge, TableColumn } from "@/components/Table/Table"; // Make sure TableColumn is exported
import UserAnalyticsDashboard, {
  UserCard,
} from "@/components/UserCard/UserCard";
import { Button } from "@/components/ui/button";

type TCompetitions = {
  name: string;
  email: string;
  phone: string;
  comments: string;
  created: string;
  status: string;
};

const CompetitionsPage = () => {
  const [activeTab, setActiveTab] = useState<"Monthly" | "Weekly" | "Today">(
    "Today"
  );

  const mockData: TCompetitions[] = Array.from({ length: 50 }, (_, i) => ({
    name: "Adam Smith",
    email:"adam@gmail.com",
    phone:"+8801974295563",
    comments: "this is an test comments for development purpose",
    created: "31 May 2025, 12:00am",
    status: "Published",
  }));

  const columns: TableColumn<TCompetitions>[] = [
    // {
    //   key: "id",
    //   title: "ID",
    //   cellClassName: "text-green-400 font-mono",
    // },
    {
      key: "name",
      title: "Name",
    },
    {
      key: "email",
      title: "Email",
    },
    {
      key: "phone",
      title: "Phone",
    },
    {
      key: "comments",
      title: "Comments",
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

  const handleEdit = (item: TCompetitions) => {
    console.log("Edit:", item);
  };

  const handleDelete = (item: TCompetitions) => {
    console.log("Delete:", item);
  };

  const tabs: Array<"Monthly" | "Weekly" | "Today"> = [
    "Monthly",
    "Weekly",
    "Today",
  ];

  return (
    <div className="text-white space-y-4">
      {/* Announcements table */}
      <div className="w-full h-full gap-4">
        {/* Recen Challenge Activitice Table */}
        {/* Left Side */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <div className=" flex gap-4 w-full justify-between items-center">
              <div className="flex gap-2">
                <h1 className="text-2xl font-bold">Competitions</h1>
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

export default CompetitionsPage;
