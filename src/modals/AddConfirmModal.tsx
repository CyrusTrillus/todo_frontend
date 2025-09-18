import React from "react";
import { useTodoStore } from "../store/useTodoStore";

type AddConfirmModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  clearInputs: () => void;
};

const AddConfirmModal: React.FC<AddConfirmModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  clearInputs,
}) => {
  const { addTodo } = useTodoStore();

  if (!isOpen) return null;

  const handleConfirm = () => {
    addTodo(title, description);
    clearInputs();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 className="text-xl font-bold mb-4">Add Task</h2>
        <p className="mb-6">Do you want to add this task?</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600 transition"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddConfirmModal;
