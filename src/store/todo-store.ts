import AsyncStorage from "@react-native-async-storage/async-storage";
import { Todo } from "../types";

const STORAGE_KEY = "todos";

export async function loadTodos(): Promise<Todo[]> {
   const todos = await AsyncStorage.getItem(STORAGE_KEY);
   if (!todos) return [];
   return JSON.parse(todos);
}

export async function addTodo(todo: Todo) {
   const existing = await loadTodos();
   await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([todo, ...existing]));
}

export async function removeTodo(id: string) {
   const existing = await loadTodos();
   const updated = existing.filter((todo) => todo.id !== id);
   await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export async function toggleTodo(id: string) {
   const existing = await loadTodos();
   const updated = existing.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo));
   await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
