import { useState } from 'react';
import type { Todo } from '../lib/types';
import { useStored } from '../lib/storage';

export default function TodoList() {
  const [todos, setTodos] = useStored<Todo[]>('todos', []);
  const [text, setText] = useState('');

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setTodos((l) => [...l, { id: crypto.randomUUID(), text: t, done: false }]);
    setText('');
  };
  const left = todos.filter((t) => !t.done).length;

  return (
    <section className="card h-full" aria-label="To-do list">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-semibold">To-do</h2>
        <span className="muted text-sm">{left} left</span>
      </div>
      <form onSubmit={add} className="mt-3 flex gap-2">
        <input className="input flex-1" value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a task…" aria-label="New task" maxLength={200} />
        <button className="btn" type="submit">Add</button>
      </form>
      <ul className="mt-3 space-y-1 max-h-64 overflow-auto">
        {todos.map((t) => (
          <li key={t.id} className="flex items-center gap-2 group">
            <input type="checkbox" checked={t.done} id={`t-${t.id}`}
              onChange={() => setTodos((l) => l.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} />
            <label htmlFor={`t-${t.id}`} className={`flex-1 ${t.done ? 'line-through muted' : ''}`}>{t.text}</label>
            <button className="btn !py-0 !px-2 opacity-0 group-hover:opacity-100 focus:opacity-100" aria-label={`Delete ${t.text}`}
              onClick={() => setTodos((l) => l.filter((x) => x.id !== t.id))}>✕</button>
          </li>
        ))}
        {todos.length === 0 && <li className="muted text-sm">Nothing yet — add your first task.</li>}
      </ul>
      {todos.some((t) => t.done) && (
        <button className="btn mt-3" onClick={() => setTodos((l) => l.filter((x) => !x.done))}>Clear completed</button>
      )}
    </section>
  );
}
