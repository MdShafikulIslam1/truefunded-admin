import React from 'react';

export const UserCard = ({ title, value, isActive = false }:{title?:string,value:any,isActive?:boolean}) => {
  return (
    <div className={`bg-cardBg rounded-lg p-4 border-2 ${isActive ? 'border-blue-400' : 'border-transparent'} min-h-[200px]`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white text-sm font-normal">{title}</h3>
        <div className="flex space-x-1 text-xs">
          <button className="text-gray-400 hover:text-white px-2 py-1">Monthly</button>
          <button className="text-gray-400 hover:text-white px-2 py-1">Weekly</button>
          <button className="bg-orange-400 hover:bg-orange-500 text-white px-2 py-1 rounded text-xs font-medium">
            Daily
          </button>
        </div>
      </div>

      {/* Value Display */}
      <div className="mb-4">
        <div className="bg-amber-800 text-white px-3 py-2 rounded text-xl font-bold inline-block min-w-[60px] text-center">
          {value}
        </div>
      </div>

      {/* Chart Area */}
      <div className="h-16 relative">
        <svg viewBox="0 0 200 40" className="w-full h-full">
          {/* Chart line */}
          <polyline
            points="10,35 30,30 50,25 70,15 90,10 110,8 130,12 150,20 170,15 190,10"
            fill="none"
            stroke="#22c55e"
            strokeWidth="2"
          />
          {/* Fill area under curve */}
          <polygon
            points="10,35 30,30 50,25 70,15 90,10 110,8 130,12 150,20 170,15 190,10 190,40 10,40"
            fill="url(#gradient)"
            opacity="0.4"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default function UserAnalyticsDashboard({}) {
  return (
    <div className="bg-gray-900 p-6">
      <div className="">
        <div className="grid grid-cols-3 gap-4">
          <UserCard 
            title="Active User" 
            value="350" 
            isActive={true}
          />
          <UserCard 
            title="Inactive user" 
            value="350" 
          />
          <UserCard 
            title="New User" 
            value="350" 
          />
        </div>
      </div>
    </div>
  );
}