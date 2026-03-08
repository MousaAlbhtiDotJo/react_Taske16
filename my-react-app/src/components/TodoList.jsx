import TodoItem from "./TodoItem";

const TodoList = ({ todos }) => {
  if (todos.length === 0) {
    return <p style={{ color: "gray" }}>No todos available. Add some!</p>;
  }

  return (
    <ul>
      {todos.map((todo, index) => (
        <TodoItem key={index} text={todo} />
      ))}
    </ul>
  );
};

export default TodoList;