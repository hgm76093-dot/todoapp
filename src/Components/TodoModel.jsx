import { useDispatch } from "react-redux";
import { toggleTask } from "../JS/action";
import { Button } from "react-bootstrap";
import EditTask from "./EditTask";
import DeleteTask from "./DeleteTask";

function TodoModel({ task }) {
  const dispatch = useDispatch();

  return (
    <div className={`task-item ${task.isDone ? "completed" : ""}`}>
      <div className="task-info">
        <small className="text-muted">
          {task.isDone ? "Completed" : "Pending"}
        </small>

        <h5 className={task.isDone ? "task-done" : ""}>{task.description}</h5>
      </div>

      <div className="task-actions">
        <Button
          variant={task.isDone ? "secondary" : "primary"}
          size="sm"
          onClick={() => dispatch(toggleTask(task.id))}
        >
          {task.isDone ? "Undone" : "Done"}
        </Button>

        <EditTask task={task} />

        <DeleteTask id={task.id} />
      </div>
    </div>
  );
}

export default TodoModel;
