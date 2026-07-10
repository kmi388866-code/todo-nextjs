'use client';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        id={`todo-${todo.id}`}
      />
      <label htmlFor={`todo-${todo.id}`}>{todo.text}</label>
      <button
        className="todo-delete"
        onClick={() => onDelete(todo.id)}
        title="删除"
        aria-label={`删除「${todo.text}」`}
      >
        ✕
      </button>
    </div>
  );
}
