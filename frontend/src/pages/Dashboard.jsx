import { useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import StatsBar from "../components/StatsBar";

const STATUSES = ["todo", "in_progress", "done"];
const STATUS_LABELS = { todo: "To Do", in_progress: "In Progress", done: "Done" };
const STATUS_COLORS = {
  todo: "border-gray-600",
  in_progress: "border-yellow-500",
  done: "border-green-500",
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null); // task being edited

  const fetchTasks = async () => {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchTasks(); }, []);

  const openCreate = () => { setEditing(null); setModalOpen(true); };
  const openEdit = (t) => { setEditing(t); setModalOpen(true); };

  const handleDelete = async (id) => {
    await api.delete(`/tasks/${id}`);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleSave = async (data) => {
    if (editing) {
      await api.put(`/tasks/${editing.id}`, data);
    } else {
      await api.post("/tasks", data);
    }
    setModalOpen(false);
    fetchTasks();
  };

  const byStatus = (s) => tasks.filter(t => t.status === s);

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination || destination.droppableId === source.droppableId) return;

    const newStatus = destination.droppableId;
    const task = tasks.find(t => t.id === draggableId);
    if (!task) return;

    // Optimistic update
    setTasks(prev => prev.map(t => t.id === draggableId ? { ...t, status: newStatus } : t));

    try {
      await api.put(`/tasks/${draggableId}`, { ...task, status: newStatus });
    } catch {
      // Revert on failure
      setTasks(prev => prev.map(t => t.id === draggableId ? { ...t, status: source.droppableId } : t));
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center font-bold text-sm">TM</div>
          <span className="font-semibold text-lg">TaskManager</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">Hi, {user?.name}</span>
          <button onClick={logout}
            className="text-sm text-gray-400 hover:text-white border border-gray-700 hover:border-gray-500 px-3 py-1.5 rounded-lg transition">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <StatsBar tasks={tasks} />

        {/* Header row */}
        <div className="flex items-center justify-between mt-8 mb-6">
          <h2 className="text-xl font-semibold">Your Tasks</h2>
          <button onClick={openCreate}
            className="bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2">
            <span className="text-lg leading-none">+</span> New Task
          </button>
        </div>

        {/* Kanban columns */}
        {loading ? (
          <div className="text-center text-gray-500 py-20">Loading tasks…</div>
        ) : (
          <DragDropContext onDragEnd={onDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STATUSES.map(s => (
                <Droppable droppableId={s} key={s}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`bg-gray-900 rounded-2xl border-t-2 ${STATUS_COLORS[s]} p-4 transition ${snapshot.isDraggingOver ? "bg-gray-800/50" : ""}`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wide text-gray-300">
                          {STATUS_LABELS[s]}
                        </h3>
                        <span className="bg-gray-800 text-gray-400 text-xs px-2 py-0.5 rounded-full">
                          {byStatus(s).length}
                        </span>
                      </div>
                      <div className="space-y-3 min-h-[60px]">
                        {byStatus(s).length === 0 && !snapshot.isDraggingOver && (
                          <p className="text-gray-600 text-sm text-center py-6">No tasks</p>
                        )}
                        {byStatus(s).map((t, index) => (
                          <Draggable key={t.id} draggableId={t.id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <TaskCard task={t} onEdit={openEdit} onDelete={handleDelete} isDragging={snapshot.isDragging} />
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    </div>
                  )}
                </Droppable>
              ))}
            </div>
          </DragDropContext>
        )}
      </div>

      {modalOpen && (
        <TaskModal task={editing} onSave={handleSave} onClose={() => setModalOpen(false)} />
      )}
    </div>
  );
}