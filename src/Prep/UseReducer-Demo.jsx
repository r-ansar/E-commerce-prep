import React, { useState, useReducer } from 'react';

export default function TodoList() {
  const Initial = [
    // { id: 1, text: "Learn useReducer", completed: false },
    // { id: 2, text: "Do exercises", completed: false }
  ];

  const todoReducer = (state, action) => {
    switch (action.type) {
      case "add_todo": {
        return [...state,{ id: Date.now(), text: action.payload, completed: false }];
      }
      case "toggle_todo": {
        return state.map(i =>i.id === action.payload ? { ...i, completed: !i.completed } : i);
      }
      case "delete_todo": {
        return state.filter(i => i.id !== action.payload);
      }
      default:
        return state;
    }
  };

  const [todos, dispatch] = useReducer(todoReducer, Initial);
  const [todo, setTodo] = useState("");

  return (
    <div>
      <input type="text" value={todo} onChange={e => setTodo(e.target.value)}/>
      <button onClick={() => {
        if (todo.trim()) {
          dispatch({ type: "add_todo", payload: todo });
          setTodo("");
        }
      }}>Add Todo</button>
      {todos.length > 0 ? (
        todos.map(i => (
          <div key={i.id}>
            <p style={{ textDecoration: i.completed ? "line-through" : "none" }}>{i.text}</p>
            <button onClick={() => dispatch({ type: "toggle_todo", payload: i.id })}>Done</button>
            <button onClick={() => dispatch({ type: "delete_todo", payload: i.id })}>Delete</button>
          </div>
        ))
      ) : (
        <h1>No Todos yet</h1>
      )}
    </div>
  );
}
