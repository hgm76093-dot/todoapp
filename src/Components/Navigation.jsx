import { Navbar, Container } from "react-bootstrap";

function Navigation() {
  return (
    <Navbar bg="dark" variant="dark" className="mb-4">
      <Container>
        <Navbar.Brand>
          <strong>My ToDo App</strong>
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
}

export default Navigation;
