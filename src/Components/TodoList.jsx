import { useSelector } from "react-redux";
import TodoModel from "./TodoModel";

function TodoList() {
  const { tasks, filter } = useSelector((state) => state);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "DONE") return task.isDone;
    if (filter === "NOT_DONE") return !task.isDone;
    return true;
  });

  return (
    <div className="todo-list">
      {filteredTasks.length === 0 ? (
        <p className="text-center text-muted mt-4">No tasks found.</p>
      ) : (
        filteredTasks.map((task) => <TodoModel key={task.id} task={task} />)
      )}
    </div>
  );
}

export default TodoList;
