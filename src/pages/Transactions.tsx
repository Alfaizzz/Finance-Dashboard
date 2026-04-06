import { TransactionTable } from "../components/transactions/TransactionTable";
import { AddTransactionModal } from "../components/transactions/AddTransactionModal";
import { useState } from "react";

export default function Transactions() {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-4xl font-semibold text-slate-900 dark:text-white">Transactions</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">All your financial activity</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-2xl font-medium flex items-center gap-3"
        >
          + New Transaction
        </button>
      </div>

      {/* Removed showAddButton prop - it was causing the error */}
      <TransactionTable />

      <AddTransactionModal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)} 
      />
    </>
  );
}