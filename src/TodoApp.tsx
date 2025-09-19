import { useEffect, useState } from "react";
import { FaChevronDown, FaChevronUp, FaEdit, FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import AddConfirmModal from "./modals/AddConfirmModal";
import DeleteConfirmModal from "./modals/DeleteConfirmModal";
import UpdateConfirmModal from "./modals/UpdateConfirmModal";
import { useAuthStore } from "./store/useAuthStore";
import { useTodoStore } from "./store/useTodoStore";

function TodoApp() {
  const { todos, toggleTodo, fetchTodos } = useTodoStore();
  const { user, fetchProfile, logout } = useAuthStore();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  useEffect(() => {
    fetchTodos();
    fetchProfile();
  }, [fetchTodos, fetchProfile]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleAddRequest = () => {
    if (title.trim() === "") return;
    setShowAddModal(true);
  };

  const clearInputs = () => {
    setTitle("");
    setDescription("");
  };

  const handleEditStart = (id: string, taskTitle: string, taskDesc: string) => {
    setEditingId(id);
    setEditTitle(taskTitle);
    setEditDescription(taskDesc);
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  };

  const handleEditSaveRequest = () => {
    if (editTitle.trim() === "") return;
    setShowUpdateModal(true);
  };

  const clearEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  };

  const visibleTodos =
    editingId !== null ? todos.filter((todo) => todo._id === editingId) : todos;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(white_90%,#cbd5e1_90%)] bg-[length:100%_40px]">
      <div className="relative w-full max-w-md bg-white shadow-2xl rounded-xl p-6 flex border border-gray-600">
        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>

        <div className="flex flex-col justify-around pr-4 border-r-2 border-gray-300">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 rounded-full border-2 border-gray-600 bg-gray-200 shadow-inner my-1"
            />
          ))}
        </div>

        {/* To-do content */}
        <div className="flex-1 pl-4">
          {/* 👤 User greeting */}
          <h1 className="text-xl font-semibold text-gray-700 text-center mb-2">
            Welcome, {user?.username || "User"}!
          </h1>

          <h2 className="text-2xl font-bold text-center mb-4">To-do List</h2>

          {/* Add new task */}
          {editingId === null && (
            <div className="flex flex-col gap-2 mb-6">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Task title..."
                className="bg-gray-50 border border-gray-300 rounded-md px-3 py-2 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
              />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Task description..."
                className="bg-gray-50 border border-gray-300 rounded-md px-3 py-2 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
              />
              <button
                onClick={handleAddRequest}
                className="self-start mt-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-green-500 transition font-semibold"
              >
                Add Task
              </button>
            </div>
          )}

          {/* Todo list */}
          <ul className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
            {visibleTodos.map((todo) => {
              const isExpanded = expandedId === todo._id;
              return (
                <li
                  key={todo._id}
                  className="flex flex-col gap-2 bg-gray-200 px-3 py-2 rounded-lg shadow-sm border border-gray-300"
                >
                  {editingId === todo._id ? (
                    <>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="bg-gray-50 border border-gray-300 rounded-md px-2 py-1 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
                        autoFocus
                      />
                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="bg-gray-50 border border-gray-300 rounded-md px-2 py-1 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
                      />
                      <div className="flex justify-end gap-2 mt-3">
                        <button
                          onClick={handleEditCancel}
                          className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 transition"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleEditSaveRequest}
                          className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600 transition"
                        >
                          Save Changes
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={todo.done}
                        onChange={() => toggleTodo(todo._id)}
                        className="mr-3 cursor-pointer accent-green-500"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3
                            className={`font-semibold text-lg ${
                              todo.done ? "line-through text-gray-700" : ""
                            }`}
                          >
                            {todo.title}
                          </h3>
                          {todo.description && (
                            <button
                              onClick={() =>
                                setExpandedId(isExpanded ? null : todo._id)
                              }
                              className="text-gray-500 hover:text-gray-700 ml-2"
                            >
                              {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                            </button>
                          )}
                        </div>
                        {isExpanded && todo.description && (
                          <p className="mt-1 text-sm text-gray-900 break-all whitespace-pre-wrap">
                            {todo.description}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2 ml-2">
                        <button
                          onClick={() =>
                            handleEditStart(
                              todo._id,
                              todo.title,
                              todo.description
                            )
                          }
                          className="text-blue-500 hover:text-blue-700"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => setDeleteId(todo._id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <FaTrashAlt />
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Modals */}
      <AddConfirmModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title={title}
        description={description}
        clearInputs={clearInputs}
      />
      <UpdateConfirmModal
        isOpen={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        id={editingId}
        newTitle={editTitle}
        newDescription={editDescription}
        clearEdit={clearEdit}
      />
      <DeleteConfirmModal
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        id={deleteId}
      />
    </div>
  );
}

export default TodoApp;
