import { useState } from "react";

const def = { title: "", description: "", status: "todo", priority: "medium", due_date: "" };

export default function TaskModal({ task, onSave, onClose }) {
  const [form, setForm] = useState(task ? {
    ...task,
    due_date: task.due_date ? task.due_date.split("T")[0] : "",
  } : def);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, due_date: form.due_date ? new Date(form.due_date).toISOString() : null };
      await onSave(payload);
    } finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
      <div className="bg-gray-900 rounded-2xl w-full max-w-md p-6 border border-gray-700 shadow-2xl">
        <h2 className="text-lg font-semibold text-white mb-5">{task ? "Edit Task" : "New Task"}</h2>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Title *</label>
            <input name="title" value={form.title} onChange={onChange} required
              className="w-full bg-gray-800 text-white rounded-lg px-4 py-2.5 border border-gray-700 focus:border-violet-500 focus:outline-none text-sm" />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Description</label>
            <textarea name="description" value={form.description} onChange={onChange} rows={3}
              className="w-full bg-gray-800 text-white rounded-lg px-4 py-2.5 border border-gray-700 focus:border-violet-500 focus:outline-none text-sm resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Status</label>
              <select name="status" value={form.status} onChange={onChange}
                className="w-full bg-gray-800 text-white rounded-lg px-3 py-2.5 border border-gray-700 focus:border-violet-500 focus:outline-none text-sm">
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Priority</label>
              <select name="priority" value={form.priority} onChange={onChange}
                className="w-full bg-gray-800 text-white rounded-lg px-3 py-2.5 border border-gray-700 focus:border-violet-500 focus:outline-none text-sm">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Due Date</label>
            <input name="due_date" type="date" value={form.due_date} onChange={onChange}
              className="w-full bg-gray-800 text-white rounded-lg px-4 py-2.5 border border-gray-700 focus:border-violet-500 focus:outline-none text-sm" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 border border-gray-700 text-gray-300 hover:text-white py-2.5 rounded-lg text-sm transition">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-medium transition">
              {loading ? "Saving…" : "Save Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}