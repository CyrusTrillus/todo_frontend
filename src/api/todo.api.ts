import axios from "../axios/axios";

export type Todo = {
  _id: string;
  title: string;
  description: string;
  done: boolean;
};

export const fetchTodosApi = async (): Promise<Todo[]> => {
  const res = await axios.get<Todo[]>("/todos/fetchtodo");
  return res.data;
};

export const addTodoApi = async (title: string, description: string) => {
  const res = await axios.post<Todo>("/todos/addtodo", { title, description });
  return res.data;
};

export const toggleTodoApi = async (id: string) => {
  const res = await axios.put<Todo>(`/todos/${id}/toggle`);
  return res.data;
};

export const editTodoApi = async (
  id: string,
  title: string,
  description: string
) => {
  const res = await axios.put<Todo>(`/todos/${id}/edittodo`, {
    title,
    description,
  });
  return res.data;
};

export const removeTodoApi = async (id: string) => {
  await axios.delete(`/todos/${id}/deletetodo`);
  return id;
};
