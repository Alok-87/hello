import { useEffect,useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { getAllPayments } from "../../../redux/slices/payment";
import FilterDropdown from "../components/FilterDropdown";
import Pagination from "../../../utils/Pagination";


const AllPayments = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { payments, loading, error,pagination } = useSelector((state: RootState) => state.payment);

   
     const [currentPage, setCurrentPage] = useState(1);
     const [limit] = useState(10); // fixed
     const [filters, setFilters] = useState<{ status?: string; method?: string }>({});
   
     // ✅ Common fetch function (always includes filters + page)
     const fetchPayments = (page = 1, appliedFilters = filters) => {
       setCurrentPage(page);
   
       const validFilters = Object.fromEntries(
         Object.entries(appliedFilters).filter(([, value]) => value)
       );
   
       const query = new URLSearchParams({
         page: String(page),
         limit: String(limit),
         ...validFilters,
       }).toString();
   
       dispatch(getAllPayments(query));
     };
   
     // ✅ Initial fetch
     useEffect(() => {
       fetchPayments(currentPage, filters);
     }, []);
   
     // ✅ When user applies filters (⚡ do NOT reset page, just use current page)
     const handleApplyFilters = (newFilters: { status?: string; method?: string }) => {
       setFilters(newFilters);
       fetchPayments(currentPage, newFilters); // keep same page
     };

    return (
        <div className="p-4 sm:p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Payments</h1>
                <FilterDropdown onApply={handleApplyFilters} />
            </div>

            {loading && <p className="text-gray-700 dark:text-gray-200">Loading users...</p>}
            {error && <p className="text-red-500">{error}</p>}

            {!loading && !error && (
                <div className="w-full overflow-x-auto border rounded-lg dark:border-gray-700">
                    <table className="min-w-full text-left border-collapse ">
                        <thead className="bg-gray-100 dark:bg-gray-700">
                            <tr className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                <th className="p-4 whitespace-nowrap">Transaction ID</th>
                                <th className="p-4 whitespace-nowrap">Payment ID</th>
                                <th className="p-4 whitespace-nowrap">Amount </th>
                                <th className="p-4 whitespace-nowrap">Method</th>
                                <th className="p-4 whitespace-nowrap">Status</th>
                                <th className="p-4 whitespace-nowrap">Paid Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payments.map((payment) => (
                                <tr
                                    key={payment._id}
                                    className="border-t dark:border-gray-700 bg-white  dark:bg-gray-800 transition-colors"
                                >

                                    <td className="p-4 text-gray-800 dark:text-gray-100">{payment.transactionId}</td>
                                    <td className="p-4 text-gray-800 dark:text-gray-100">{payment.order?.paymentId} </td>
                                    <td className="p-4 text-gray-700 dark:text-gray-200">{payment.amount}</td>
                                    <td className="p-4 text-gray-700 dark:text-gray-300">{payment.method}</td>
                                    <td className="p-4 text-gray-700 dark:text-gray-200">{payment.status}</td>
                                    <td className="p-4 text-gray-700 dark:text-gray-200">{payment.paidAt}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {pagination?.total >= 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={pagination.total}
          onPageChange={(page) => fetchPayments(page)} // keeps filters applied
        />
      )}
        </div>

    );
};

export default AllPayments;
					

