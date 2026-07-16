import { Todo } from './types';

const USE_LOCAL = import.meta.env.VITE_USE_LOCAL_STORE === 'true';
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';
const KEY = 'todos';

async function loadLocal(): Promise<Todo[]> {
  const stored = localStorage.getItem(KEY);
  if (stored) return JSON.parse(stored);
  const seed = await fetch('/seed.json').then(r => r.json()).catch(() => []);
  const initial: Todo[] = Array.isArray(seed) ? seed : [];
  localStorage.setItem(KEY, JSON.stringify(initial));
  return initial;
}

function saveLocal(todos: Todo[]): void {
  localStorage.setItem(KEY, JSON.stringify(todos));
}

export async function fetchTodos(): Promise<Todo[]> {
  if (USE_LOCAL) return loadLocal();
  const res = await fetch(`${API_BASE}/api/todos`);
  if (!res.ok) throw new Error('Failed to fetch todos');
  return res.json();
}

export async function addTodo(text: string): Promise<Todo> {
  if (USE_LOCAL) {
    const all = await loadLocal();
    const entry: Todo = { id: crypto.randomUUID(), text, completed: false, createdAt: new Date().toISOString() };
    saveLocal([...all, entry]);
    return entry;
  }
  const res = await fetch(`${API_BASE}/api/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error('Failed to add todo');
  return res.json();
}

export async function toggleTodo(id: string): Promise<Todo> {
  if (USE_LOCAL) {
    const all = await loadLocal();
    const updated = all.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveLocal(updated);
    return updated.find(t => t.id === id)!;
  }
  const res = await fetch(`${API_BASE}/api/todos/${id}/toggle`, { method: 'PATCH' });
  if (!res.ok) throw new Error('Failed to toggle todo');
  return res.json();
}

export async function deleteTodo(id: string): Promise<void> {
  if (USE_LOCAL) {
    const all = await loadLocal();
    saveLocal(all.filter(t => t.id !== id));
    return;
  }
  const res = await fetch(`${API_BASE}/api/todos/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete todo');
}
