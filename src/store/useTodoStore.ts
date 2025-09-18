import { create } from "zustand";
import {
  addTodoApi,
  editTodoApi,
  fetchTodosApi,
  removeTodoApi,
  toggleTodoApi,
} from "../api/todo.api";

import type { Todo } from "../api/todo.api";

type StoreType = {
  todos: Todo[];
  fetchTodos: () => Promise<void>;
  addTodo: (title: string, description: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  removeTodo: (id: string) => Promise<void>;
  editTodo: (
    id: string,
    newTitle: string,
    newDescription: string
  ) => Promise<void>;
};

export const useTodoStore = create<StoreType>((set) => ({
  todos: [],

  fetchTodos: async () => {
    const todos = await fetchTodosApi();
    set({ todos });
  },

  addTodo: async (title, description) => {
    const todo = await addTodoApi(title, description);
    set((state) => ({ todos: [...state.todos, todo] }));
    alert("Todo added successfully!");
  },

  toggleTodo: async (id) => {
    const updated = await toggleTodoApi(id);
    set((state) => ({
      todos: state.todos.map((t) => (t._id === id ? updated : t)),
    }));
  },

  removeTodo: async (id) => {
    await removeTodoApi(id);
    set((state) => ({
      todos: state.todos.filter((t) => t._id !== id),
    }));
    alert("Todo removed successfully!");
  },

  editTodo: async (id, newTitle, newDescription) => {
    const updated = await editTodoApi(id, newTitle, newDescription);
    set((state) => ({
      todos: state.todos.map((t) => (t._id === id ? updated : t)),
    }));
    alert("Todo updated successfully!");
  },
}));
