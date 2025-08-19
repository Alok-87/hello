// components/FilterDropdown.tsx
import { useState } from "react";
import { FiFilter } from "react-icons/fi";

interface FilterDropdownProps {
  onApply: (filters: {paymentStatus?: string;courseType?: string;}) => void;}

const FilterDropdown: React.FC<FilterDropdownProps> = ({ onApply }) => {
  const [tempStatus, setTempStatus] = useState("");
  const [tempCourseType, setTempCourseType] = useState("");
  const [showFilter, setShowFilter] = useState(false);

  const handleApply = () => {
    onApply({
      paymentStatus: tempStatus || undefined,
      courseType: tempCourseType || undefined,
    });
    setShowFilter(false);
  };

  return (
    <div className="relative inline-block ">
      <button
        onClick={() => setShowFilter(!showFilter)}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 dark:text-white rounded-md shadow hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      >
        <FiFilter className="text-lg" />
        Filter
      </button>

      {showFilter && (
        <div className="absolute right-0 top-full mt-2 bg-white dark:bg-gray-800 text-black dark:text-white p-4 rounded-lg shadow border dark:border-gray-600 w-72 z-10 space-y-4">
          {/* Payment Status */}
          <div>
            <label className="block text-sm font-medium mb-1">Payment Status</label>
            <select
              value={tempStatus}
              onChange={(e) => setTempStatus(e.target.value)}
              className="w-full border rounded px-3 py-2 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          {/* Course Type */}
          <div>
            <label className="block text-sm font-medium mb-1">Course Type</label>
            <select
              value={tempCourseType}
              onChange={(e) => setTempCourseType(e.target.value)}
              className="w-full border rounded px-3 py-2 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="">All</option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>



          {/* Buttons */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => {
                setTempStatus("");
                setTempCourseType("");
                setShowFilter(false);
              }}
              className="px-4 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="px-4 py-1 text-sm rounded bg-brand-500 text-white hover:bg-brand-600"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
