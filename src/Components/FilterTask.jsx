import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../JS/action";
import { Form } from "react-bootstrap";

function FilterTask() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.filter);

  return (
    <Form.Select
      className="filter-select"
      value={filter}
      onChange={(e) => dispatch(setFilter(e.target.value))}
    >
      <option value="ALL">All</option>
      <option value="DONE">Done</option>
      <option value="NOT_DONE">Not Done</option>
    </Form.Select>
  );
}

export default FilterTask;
