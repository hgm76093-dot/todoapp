import { useSelector } from "react-redux";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import Navigation from "./Components/Navigation";
import AddTask from "./Components/AddTask";
import FilterTask from "./Components/FilterTask";
import TodoList from "./Components/TodoList";

function App() {
  const tasks = useSelector((state) => state.tasks);

  const completedTasks = tasks.filter((task) => task.isDone).length;

  return (
    <>
      <Navigation />

      <Container className="app-container">
        <Card className="todo-card shadow-sm">
          <Card.Body>
            <Row className="align-items-center mb-4">
              <Col>
                <AddTask />
              </Col>

              <Col xs="auto">
                <FilterTask />
              </Col>
            </Row>

            <h3 className="text-center mb-4">
              Score: {completedTasks} / {tasks.length}
            </h3>

            <TodoList />
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}

export default App;
