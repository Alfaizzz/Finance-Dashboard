import { useState, useMemo } from "react";
import { useTransactions } from "../../contexts/TransactionContext";
import { useRole } from "../../contexts/RoleContext";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { Trash2 } from "lucide-react";
import { TransactionFilters } from "./TransactionFilters";

export const TransactionTable = () => {
  const { 
    transactions, 
    deleteTransaction, 
    filter, 
    setFilter, 
    searchTerm, 
    setSearchTerm 
  } = useTransactions();

  const { role } = useRole();

  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" }>({
    key: "date",
    direction: "desc",
  });

  const filteredAndSortedTransactions = useMemo(() => {
    let result = [...transactions];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(t =>
        t.description.toLowerCase().includes(term) ||
        t.category.toLowerCase().includes(term)
      );
    }

    if (filter !== "all") {
      result = result.filter(t => t.type === filter);
    }

    result.sort((a, b) => {
      if (sortConfig.key === "date") {
        return sortConfig.direction === "asc"
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (sortConfig.key === "amount") {
        return sortConfig.direction === "asc" ? a.amount - b.amount : b.amount - a.amount;
      }
      return 0;
    });

    return result;
  }, [transactions, filter, searchTerm, sortConfig]);

  const handleSort = (key: string) => {
    if (sortConfig.key === key) {
      setSortConfig({
        key,
        direction: sortConfig.direction === "asc" ? "desc" : "asc",
      });
    } else {
      setSortConfig({ key, direction: "desc" });
    }
  };

  const isAdmin = role === "admin";

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800">
        <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">
          Recent Transactions
        </h3>
        <TransactionFilters
          filter={filter}
          setFilter={setFilter}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </div>

      <div className="overflow-x-auto">
        {filteredAndSortedTransactions.length === 0 ? (
          <div className="py-20 text-center">
            <div className="mx-auto w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 text-4xl">
              📭
            </div>
            <p className="text-slate-500 dark:text-slate-400">No transactions found</p>
          </div>
        ) : (
          <table className="w-full min-w-175">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                <th 
                  className="px-6 py-5 text-left text-sm font-medium text-slate-500 cursor-pointer" 
                  onClick={() => handleSort("date")}
                >
                  Date
                </th>
                <th className="px-6 py-5 text-left text-sm font-medium text-slate-500">Description</th>
                <th className="px-6 py-5 text-left text-sm font-medium text-slate-500">Category</th>
                <th 
                  className="px-6 py-5 text-right text-sm font-medium text-slate-500 cursor-pointer" 
                  onClick={() => handleSort("amount")}
                >
                  Amount
                </th>
                <th className="px-6 py-5 text-center text-sm font-medium text-slate-500">Type</th>
                {isAdmin && <th className="w-24"></th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredAndSortedTransactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-950/50">
                  <td className="px-6 py-5 text-sm text-slate-600">{formatDate(t.date)}</td>
                  <td className="px-6 py-5 font-medium">{t.description}</td>
                  <td className="px-6 py-5">
                    <span className="px-3 py-1 text-xs bg-slate-100 dark:bg-slate-800 rounded-full">{t.category}</span>
                  </td>
                  <td className={`px-6 py-5 text-right font-semibold ${t.type === "income" ? "text-emerald-600" : "text-rose-600"}`}>
                    {t.type === "income" ? "+" : ""}{formatCurrency(t.amount)}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={`px-4 py-1 text-xs rounded-full ${t.type === "income" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                      {t.type}
                    </span>
                  </td>
                  {isAdmin && (
                    <td className="px-6 py-5">
                      <button 
                        onClick={() => deleteTransaction(t.id)} 
                        className="text-rose-600 hover:text-rose-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};