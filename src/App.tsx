import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { TransactionProvider } from "./contexts/TransactionContext";
import { RoleProvider } from "./contexts/RoleContext";

import { Header } from "./components/layout/Header";
import { Sidebar } from "./components/layout/Sidebar";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";

function AppContent() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header />
      <Sidebar />

      {/* Main Content Area */}
      <div className="lg:pl-72 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/insights" element={<Insights />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <RoleProvider>
        <TransactionProvider>
          <AppContent />
        </TransactionProvider>
      </RoleProvider>
    </Router>
  );
}

export default App;