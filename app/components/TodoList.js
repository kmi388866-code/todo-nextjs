'use client';

import { useState, useEffect } from 'react';
import AddTodo from './AddTodo';
import TodoItem from './TodoItem';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 初始化：从 localStorage 恢复数据
  useEffect(() => {
    try {
      const stored = localStorage.getItem('todos');
      if (stored) {
        setTodos(JSON.parse(stored));
      }
    } catch {
      // localStorage 不可用时静默跳过
    }
    setIsLoaded(true);
  }, []);

  // 数据变更时持久化到 localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch {
      // 写失败时静默跳过
    }
  }, [todos, isLoaded]);

  function addTodo(text) {
    setTodos((prev) => [
      {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        text,
        completed: false,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = todos.length - completedCount;

  if (!isLoaded) {
    return <div className="todo-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-light)' }}>加载中...</div>;
  }

  return (
    <div className="todo-card">
      <AddTodo onAdd={addTodo} />

      {todos.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <p>还没有待办事项</p>
          <p className="empty-hint">在上面输入文字，开始添加吧</p>
        </div>
      )}

      {todos.length > 0 && (
        <>
          <div>
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))}
          </div>

          <div className="todo-stats">
            <span>
              共 {todos.length} 项，{activeCount} 项待完成
            </span>
            {completedCount > 0 && (
              <button className="btn-clear" onClick={clearCompleted}>
                清除已完成 ({completedCount})
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
