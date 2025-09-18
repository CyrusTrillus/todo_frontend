import React from "react";
import { useTodoStore } from "../store/useTodoStore";

type DeleteConfirmModalProps = {
  isOpen: boolean;
  onClose: () => void;
  id: string | null;
};

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  id,
}) => {
  const { removeTodo } = useTodoStore();

  if (!isOpen || id === null) return null;

  const handleConfirm = () => {
    removeTodo(id);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-80">
        <h2 className="text-lg font-semibold mb-4">Delete Task</h2>
        <p className="mb-6">Are you sure you want to delete this task?</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
