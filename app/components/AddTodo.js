'use client';

import { useState } from 'react';

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText('');
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="写一个待办事项..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={200}
        autoFocus
      />
      <button className="btn btn-add" type="submit" disabled={!text.trim()}>
        + 添加
      </button>
    </form>
  );
}
