'use client';
import { addTodo as addTodoRT, toggleTodo as toggleTodoRT, removeTodo as removeTodoRT } from '../store/todoSlice';
import { HomeHandler } from '@/lib/HomeHandler';

export default function Home() {
  const { text , reduxTodos , ctxDispatch , ctxTodos , handleAdd,setText } = HomeHandler();

  return (
    <main style={{ padding: 20 }}>
      <h1>TODO App (Redux & Context)</h1>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={handleAdd}>Add</button>

      <section style={{ marginTop: 20 }}>
        <h2>Redux Todos</h2>
        <ul>
          {reduxTodos.map(todo => (
            <li key={todo.id}>
              <span
                onClick={() => reduxDispatch(toggleTodoRT(todo.id))}
                style={{
                  textDecoration: todo.completed ? 'line-through' : undefined,
                  cursor: 'pointer',
                }}
              >
                {todo.text}
              </span>
              <button onClick={() => reduxDispatch(removeTodoRT(todo.id))}>
                ×
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginTop: 20 }}>
        <h2>Context Todos</h2>
        <ul>
          {ctxTodos.map(todo => (
            <li key={todo.id}>
              <span
                onClick={() => ctxDispatch({ type: 'TOGGLE', id: todo.id })}
                style={{
                  textDecoration: todo.completed ? 'line-through' : undefined,
                  cursor: 'pointer',
                }}
              >
                {todo.text}
              </span>
              <button onClick={() => ctxDispatch({ type: 'REMOVE', id: todo.id })}>
                ×
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
