import { InsightsSection } from "../components/insights/InsightsSection";

export default function Insights() {
  return (
    <>
      <div className="mb-10">
        <h2 className="text-4xl font-semibold text-slate-900 dark:text-white">Insights</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Smart observations from your data</p>
      </div>
      <InsightsSection />
    </>
  );
}