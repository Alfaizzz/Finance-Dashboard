interface TransactionFiltersProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  filter: "all" | "income" | "expense";
  setFilter: (value: "all" | "income" | "expense") => void;
}

export const TransactionFilters = ({
  searchTerm,
  setSearchTerm,
  filter,
  setFilter,
}: TransactionFiltersProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      
      {/* Search */}
      <input
        type="text"
        placeholder="Search transactions..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="flex-1 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:border-emerald-500"
      />

      {/* Filter */}
      <select
        value={filter}
        onChange={(e) =>
          setFilter(e.target.value as "all" | "income" | "expense")
        }
        className="px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
      >
        <option value="all">All Transactions</option>
        <option value="income">Income Only</option>
        <option value="expense">Expense Only</option>
      </select>
    </div>
  );
};