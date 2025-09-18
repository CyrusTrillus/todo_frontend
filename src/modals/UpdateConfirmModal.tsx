import React from "react";
import { useTodoStore } from "../store/useTodoStore";

type UpdateConfirmModalProps = {
  isOpen: boolean;
  onClose: () => void;
  id: string | null;
  newTitle: string;
  newDescription: string;
  clearEdit: () => void;
};

const UpdateConfirmModal: React.FC<UpdateConfirmModalProps> = ({
  isOpen,
  onClose,
  id,
  newTitle,
  newDescription,
  clearEdit,
}) => {
  const { editTodo } = useTodoStore();

  if (!isOpen || id === null) return null;

  const handleConfirm = async () => {
    console.log("✅ Confirm button clicked"); // Debug log
    try {
      await editTodo(id, newTitle, newDescription);
      console.log("✅ Todo updated successfully");
      clearEdit();
      onClose();
    } catch (err) {
      console.error("❌ Failed to update todo", err);
    }
  };

  return (
    <div className="fixed inset-0  bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 className="text-xl font-bold mb-4">Edit Task</h2>
        <p className="mb-6">Do you want to save changes to this task?</p>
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

export default UpdateConfirmModal;
