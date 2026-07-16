import { useState, useEffect, useCallback, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Check, Circle, Info } from 'lucide-react';
import { Todo } from './types';
import { fetchTodos, addTodo, toggleTodo, deleteTodo } from './api';

export function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newText, setNewText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTodos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchTodos();
      setTodos(data);
      setError('');
    } catch {
      setError('Could not load todos.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTodos(); }, [loadTodos]);

  const pending = todos.filter(t => !t.completed);
  const completed = todos.filter(t => t.completed);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    const trimmed = newText.trim();
    if (!trimmed) return;
    try {
      const entry = await addTodo(trimmed);
      setTodos(prev => [...prev, entry]);
      setNewText('');
    } catch {
      setError('Failed to add todo.');
    }
  }

  async function handleToggle(id: string) {
    try {
      const updated = await toggleTodo(id);
      setTodos(prev => prev.map(t => t.id === id ? updated : t));
    } catch {
      setError('Failed to update todo.');
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch {
      setError('Failed to delete todo.');
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
            <p className="text-sm text-gray-500 mt-1">
              {todos.length} total &middot; {pending.length} pending &middot; {completed.length} done
            </p>
          </div>
          <Link
            to="/model-overview"
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            title="Model Overview"
          >
            <Info size={20} />
          </Link>
        </div>

        {/* Add form */}
        <form onSubmit={handleAdd} className="flex gap-2 mb-8">
          <input
            type="text"
            value={newText}
            onChange={e => setNewText(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow text-sm"
          />
          <button
            type="submit"
            disabled={!newText.trim()}
            className="px-5 py-3 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5 shrink-0"
          >
            <Plus size={18} />
            Add
          </button>
        </form>

        {/* Error banner */}
        {error && (
          <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError('')} className="text-red-400 hover:text-red-600 ml-2">&times;</button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-12 text-gray-400 text-sm">Loading tasks&hellip;</div>
        )}

        {/* Pending section */}
        {!loading && (
          <section className="mb-8">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Pending ({pending.length})
            </h2>
            {pending.length === 0 ? (
              <div className="text-center py-8 bg-white rounded-xl border border-dashed border-gray-200">
                <p className="text-gray-400 text-sm">No pending tasks. Add one above!</p>
              </div>
            ) : (
              <ul className="space-y-1.5">
                {pending.map(todo => (
                  <TodoRow key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Completed section */}
        {!loading && (
          <section>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Completed ({completed.length})
            </h2>
            {completed.length === 0 ? (
              <div className="text-center py-8 bg-white rounded-xl border border-dashed border-gray-200">
                <p className="text-gray-400 text-sm">No completed tasks yet.</p>
              </div>
            ) : (
              <ul className="space-y-1.5">
                {completed.map(todo => (
                  <TodoRow key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Footer */}
        <div className="mt-12 text-center">
          <Link to="/model-overview" className="text-xs text-gray-400 hover:text-gray-500 transition-colors">
            Model Overview
          </Link>
        </div>
      </div>
    </div>
  );
}

function TodoRow({ todo, onToggle, onDelete }: {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <li className={`todo-enter flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-gray-100 hover:border-gray-200 transition-colors group ${
      todo.completed ? 'opacity-60' : ''
    }`}>
      <button
        onClick={() => onToggle(todo.id)}
        className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
          todo.completed
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 hover:border-blue-400 text-transparent hover:text-blue-300'
        }`}
        title={todo.completed ? 'Mark pending' : 'Mark complete'}
      >
        {todo.completed ? <Check size={12} strokeWidth={3} /> : <Circle size={12} />}
      </button>
      <span className={`flex-1 text-sm ${
        todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
      }`}>
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="shrink-0 p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
        title="Delete task"
      >
        <Trash2 size={16} />
      </button>
    </li>
  );
}
