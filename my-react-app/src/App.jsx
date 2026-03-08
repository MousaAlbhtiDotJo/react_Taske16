import TodoApp from "./components/TodoApp";
import ApiTodos from "./components/ApiTodos";
import "./App.css"; 

function App() {
  return (
    <div className="app-wrapper">
      <h1>to do list</h1>
      
      <TodoApp />
      
      <hr style={{ margin: "30px 0" }} />
      
      <ApiTodos />
    </div>
  );
}

export default App;