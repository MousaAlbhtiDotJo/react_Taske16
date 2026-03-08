import { useState } from "react";
import TodoList from "./TodoList";

const TodoApp = () => {
  const [todos, setTodos] = useState(["code", "write"]);
  
  const [inputValue, setInputValue] = useState("");

  const handleAddTodo = () => {
    if (inputValue.trim() === "") return; 
    
    setTodos([...todos, inputValue]);
    setInputValue(""); 
  };

  return (
    <div className="todo-container">
      <h2>My Tasks ({todos.length})</h2>
      
      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a new task..."
        />
        <button onClick={handleAddTodo}>Add Todo</button>
      </div>

      <TodoList todos={todos} />
    </div>
  );
};

export default TodoApp;