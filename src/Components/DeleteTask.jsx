import { useDispatch } from "react-redux";
import { deleteTask } from "../JS/action";
import Button from "react-bootstrap/Button";

function DeleteTask({ id }) {
  const dispatch = useDispatch();

  return (
    <Button variant="danger" size="sm" onClick={() => dispatch(deleteTask(id))}>
      Delete
    </Button>
  );
}

export default DeleteTask;
