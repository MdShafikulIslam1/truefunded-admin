import React, { useState, ReactNode } from 'react';
import { Edit, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

export type TableColumn<T> = {
  key: keyof T;
  title: string;
  headerClassName?: string;
  cellClassName?: string;
  render?: (value: any, row: T) => ReactNode;
};

type TrueFundedTableProps<T> = {
  data: T[];
  columns: TableColumn<T>[];
  itemsPerPage?: number;
  className?: string;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
  showPagination?: boolean;
  title?: string;
};

function TrueFundedTable<T extends { id?: string | number }>({
  data = [],
  columns = [],
  itemsPerPage = 10,
  className = '',
  onEdit,
  onDelete,
  showPagination = true,
  title = '',
}: TrueFundedTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = data.slice(startIndex, endIndex);

  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }

    return pages;
  };

  const handlePageChange = (page: number | string) => {
    if (page !== '...' && typeof page === 'number' && page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

const renderCellContent = (item: T, column: TableColumn<T>): React.ReactNode => {
  const value = item[column.key];

  if (column.render) {
    return column.render(value, item);
  }

  // If it's a valid primitive, return it
  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    React.isValidElement(value)
  ) {
    return value;
  }

  // As a fallback, convert to string
  return String(value ?? '');
};

  return (
    <div className={`bg-tableBg rounded-lg overflow-hidden ${className}`}>
      {title && (
        <div className="p-4 border-b border-slate-700">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-tableBg">
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className={`text-left p-2 text-gray-300 font-medium ${column.headerClassName || ''}`}
                >
                  {column.title}
                </th>
              ))}
              {(onEdit || onDelete) && (
                <th className="text-left p-2 text-gray-300 font-medium">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {currentData.map((item, index) => (
              <tr key={(item.id ?? index).toString()} className="border-t border-slate-700 hover:bg-slate-750 bg-cardBg">
                {columns.map((column) => (
                  <td key={String(column.key)} className={`p-4 ${column.cellClassName || ''}`}>
                    {renderCellContent(item, column)}
                  </td>
                ))}
                {(onEdit || onDelete) && (
                  <td className="p-4">
                    <div className="flex gap-2">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(item)}
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(item)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showPagination && totalPages > 1 && (
        <div className="flex justify-between items-center p-4 border-t border-slate-700">
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentPage === 1}
              className={`flex items-center gap-2 transition-colors ${
                currentPage === 1 ? 'text-gray-600 cursor-not-allowed' : 'text-gray-400 hover:text-white'
              }`}
            >
              <ChevronLeft size={16} />
              Previous
            </button>
            <span className="text-sm text-gray-400">
              Showing {startIndex + 1}-{Math.min(endIndex, data.length)} of {data.length}
            </span>
          </div>

          <div className="flex gap-2">
            {getPageNumbers().map((page, index) => (
              <button
                key={index}
                onClick={() => handlePageChange(page)}
                disabled={page === '...'}
                className={`w-8 h-8 rounded transition-colors ${
                  page === currentPage
                    ? 'bg-orange-500 text-white'
                    : page === '...'
                    ? 'text-gray-400 cursor-default'
                    : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className={`flex items-center gap-2 transition-colors ${
                currentPage === totalPages ? 'text-gray-600 cursor-not-allowed' : 'text-gray-400 hover:text-white'
              }`}
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TrueFundedTable;



type BadgeProps = {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  className?: string;
};

export const Badge = ({ children, variant = 'default', className = '' }: BadgeProps) => {
  const variants: Record<string, string> = {
    default: 'bg-gray-500 text-gray-100',
    success: 'bg-green-500 text-green-100',
    warning: 'bg-yellow-500 text-yellow-100',
    danger: 'bg-red-500 text-red-100',
    info: 'bg-blue-500 text-blue-100',
  };

  return (
    <span className={`px-2 py-1 rounded text-xs ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
