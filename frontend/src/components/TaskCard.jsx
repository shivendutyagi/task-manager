const PRIORITY_STYLES = {
  low:    "bg-blue-950 text-blue-400 border-blue-800",
  medium: "bg-yellow-950 text-yellow-400 border-yellow-800",
  high:   "bg-red-950 text-red-400 border-red-800",
};

export default function TaskCard({ task, onEdit, onDelete, isDragging }) {
  const due = task.due_date ? new Date(task.due_date).toLocaleDateString() : null;
  const overdue = due && new Date(task.due_date) < new Date() && task.status !== "done";

  return (
    <div className={`bg-gray-800 rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition group ${isDragging ? "shadow-lg shadow-violet-500/20 border-violet-500 rotate-2" : ""}`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-sm font-medium text-white leading-snug flex-1">{task.title}</p>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
          <button onClick={() => onEdit(task)}
            className="text-gray-400 hover:text-white text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 transition">
            Edit
          </button>
          <button onClick={() => onDelete(task.id)}
            className="text-gray-400 hover:text-red-400 text-xs px-2 py-1 rounded bg-gray-700 hover:bg-red-950 transition">
            Del
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-gray-400 text-xs mb-3 line-clamp-2">{task.description}</p>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        <span className={`text-xs px-2 py-0.5 rounded-full border ${PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.medium}`}>
          {task.priority}
        </span>
        {due && (
          <span className={`text-xs ${overdue ? "text-red-400" : "text-gray-500"}`}>
            {overdue ? "⚠ " : "📅 "}{due}
          </span>
        )}
      </div>
    </div>
  );
}