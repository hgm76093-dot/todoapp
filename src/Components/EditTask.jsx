import { useState } from "react";
import { useDispatch } from "react-redux";
import { editTask } from "../JS/action";
import { Button, Form, Modal } from "react-bootstrap";

function EditTask({ task }) {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [description, setDescription] = useState(task.description);

  const handleSave = () => {
    if (description.trim() === "") return;

    dispatch(editTask(task.id, description.trim()));
    setShow(false);
  };

  return (
    <>
      <Button
        variant="outline-secondary"
        size="sm"
        onClick={() => {
          setDescription(task.description);
          setShow(true);
        }}
      >
        Edit
      </Button>

      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Control
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Cancel
          </Button>

          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default EditTask;
