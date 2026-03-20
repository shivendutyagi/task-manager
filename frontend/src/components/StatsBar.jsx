export default function StatsBar({ tasks }) {
  const total = tasks.length;
  const done  = tasks.filter(t => t.status === "done").length;
  const high  = tasks.filter(t => t.priority === "high" && t.status !== "done").length;
  const pct   = total ? Math.round((done / total) * 100) : 0;

  const cards = [
    { label: "Total Tasks",    value: total, color: "text-white" },
    { label: "Completed",      value: done,  color: "text-green-400" },
    { label: "High Priority",  value: high,  color: "text-red-400" },
    { label: "Completion",     value: `${pct}%`, color: "text-violet-400" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map(c => (
        <div key={c.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <p className="text-gray-500 text-xs mb-1">{c.label}</p>
          <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
        </div>
      ))}
      {/* Progress bar */}
      <div className="col-span-2 md:col-span-4 bg-gray-900 border border-gray-800 rounded-xl p-4">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>Overall Progress</span>
          <span>{pct}%</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full bg-violet-600 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}