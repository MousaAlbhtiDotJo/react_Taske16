import { useState, useEffect } from "react";

const ApiTodos = () => {
  const [serverTodos, setServerTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((res) => res.json())
      .then((data) => setServerTodos(data));
  }, []); 

  return (
    <div className="api-container">
      <h3>Initial Todos from Server:</h3>
      <ul>
        {serverTodos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default ApiTodos;