import { useState, useEffect } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/employees");
        const data = await response.json();
        setEmployees(data);
      } catch (error) {
        console.error("Error fetching employees:", error.message);
      }
    };

    fetchEmployees();
  }, []);

  const handleDelete = async (employeeId) => {
  try {
    const response = await fetch(`http://localhost:8080/api/employee/${employeeId}`, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error("Failed to delete employee");
    }

    console.log(`Employee with id - ${employeeId} deleted successfully`);
    setEmployees((prev) => prev.filter(emp => emp.id !== employeeId));

  } catch (error) {
    console.error("Error deleting employee:", error.message);
  }
};
const handleUpdate = async (employeeId) => {
  try {
    const response = await fetch(`http://localhost:8080/api/employee/${employeeId}`, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error("Failed to delete employee");
    }

    console.log(`Employee with id - ${employeeId} deleted successfully`);

    setEmployees((prev) => prev.filter(emp => emp.id !== employeeId));

  } catch (error) {
    console.error("Error deleting employee:", error.message);
  }
};

  return (
    <>
      <Container className="mt-5">
        <Row>
          <Col>
            <h1 className="text-center">Employees</h1>

            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td>{emp.department}</td>
                    <td>
                      <Button variant="outline-secondary"onClick={()=>handleUpdate(emp.id)}>Update</Button>{" "}
                      <Button variant="outline-danger" onClick={()=>handleDelete(emp.id)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </Table>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Dashboard;