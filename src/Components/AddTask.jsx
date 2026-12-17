import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../JS/action";
import { Form, Button } from "react-bootstrap";

function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();

    if (description.trim() === "") return;

    dispatch(addTask(description.trim()));
    setDescription("");
  };

  return (
    <Form onSubmit={handleAdd} className="d-flex gap-2">
      <Form.Control
        type="text"
        placeholder="Add a new task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <Button type="submit" variant="dark">
        Add Task
      </Button>
    </Form>
  );
}

export default AddTask;
