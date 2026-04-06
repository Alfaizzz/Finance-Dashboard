// src/pages/Dashboard.tsx (or wherever it is)
import { SummaryCards } from "../components/dashboard/SummaryCards";
import { BalanceTrendChart } from "../components/dashboard/BalanceTrendChart";
import { SpendingBreakdownChart } from "../components/dashboard/SpendingBreakdownChart";
import { InsightsSection } from "../components/insights/InsightsSection";
import { TransactionTable } from "../components/transactions/TransactionTable";
import { AddTransactionModal } from "../components/transactions/AddTransactionModal";
import { useState } from "react";
import { useRole } from "../contexts/RoleContext";   // ← Add this

export default function Dashboard() {
  const [showAddModal, setShowAddModal] = useState(false);
  const { isAdmin } = useRole();     // ← Get isAdmin

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
        <div>
          <h2 className="text-4xl font-semibold text-slate-900 dark:text-white">Dashboard</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Overview • April 2026</p>
        </div>

        {/* Only show Add button to Admin */}
        {isAdmin && (
          <button
            onClick={() => setShowAddModal(true)}
            className="mt-4 sm:mt-0 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-2xl font-medium flex items-center gap-3 shadow-lg shadow-emerald-500/30 active:scale-95"
          >
            + Add Transaction
          </button>
        )}
      </div>

      <SummaryCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>

      <div className="mt-14">
        <TransactionTable />
      </div>

      <div className="mt-16">
        <InsightsSection />
      </div>

      {/* Only render modal for Admin */}
      {isAdmin && (
        <AddTransactionModal 
          isOpen={showAddModal} 
          onClose={() => setShowAddModal(false)} 
        />
      )}
    </>
  );
}