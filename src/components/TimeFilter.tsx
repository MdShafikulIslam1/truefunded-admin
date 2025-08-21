const TimeFilter: React.FC<{
  activeFilter: 'Monthly' | 'Weekly' | 'Today';
  onFilterChange: (filter: 'Monthly' | 'Weekly' | 'Today') => void;
}> = ({ activeFilter, onFilterChange }) => (
  <div className="flex gap-2 h-full">
    {(['Monthly', 'Weekly', 'Today'] as const).map((filter) => (
      <button
        key={filter}
        onClick={() => onFilterChange(filter)}
        className={`px-3 py-1 text-sm rounded-full transition-colors ${
          activeFilter === filter
            ? 'bg-orange-500 text-white'
            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
        }`}
      >
        {filter}
      </button>
    ))}
  </div>
);

export default TimeFilter