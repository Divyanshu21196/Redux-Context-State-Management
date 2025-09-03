'use client';
import React, { createContext, useContext, useReducer } from 'react';

const TodoContext = createContext({ todos: [], dispatch: () => {} });

function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now().toString(), text: action.text, completed: false }];
    case 'TOGGLE':
      return state.map(t =>
        t.id === action.id ? { ...t, completed: !t.completed } : t
      );
    case 'REMOVE':
      return state.filter(t => t.id !== action.id);
    default:
      return state;
  }
}

export function ContextProvider({ children }) {
  const [todos, dispatch] = useReducer(todoReducer, []);
  return (
    <TodoContext.Provider value={{ todos, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodoContext() {
  return useContext(TodoContext);
}
