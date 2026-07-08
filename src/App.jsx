import { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    role: "",
    grosssalary: "",
    pf: "",
    insurance: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const calculateInHandSalary = (gross, pf, insurance) => {
    const g = parseFloat(gross) || 0;
    const p = parseFloat(pf) || 0;
    const i = parseFloat(insurance) || 0;
    return (g - p - i).toFixed(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.id || !form.name || !form.role) {
      alert("Please fill Id, Name and Role");
      return;
    }

    const inHandSalary = calculateInHandSalary(
      form.grosssalary,
      form.pf,
      form.insurance
    );

    const newEmployee = {
      ...form,
      inHandSalary,
    };

    setEmployees([...employees, newEmployee]);

    setForm({
      id: "",
      name: "",
      role: "",
      grosssalary: "",
      pf: "",
      insurance: "",
    });
  };

  const handleDelete = (index) => {
    const updated = employees.filter((_, i) => i !== index);
    setEmployees(updated);
  };

  return (
    <div className="container">
      <h1>Employee Management</h1>

      <form className="employee-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            name="id"
            placeholder="Employee ID"
            value={form.id}
            onChange={handleChange}
          />
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="text"
            name="role"
            placeholder="Role"
            value={form.role}
            onChange={handleChange}
          />
        </div>
        <div className="form-row">
          <input
            type="number"
            name="grosssalary"
            placeholder="Gross Salary"
            value={form.grosssalary}
            onChange={handleChange}
          />
          <input
            type="number"
            name="pf"
            placeholder="PF"
            value={form.pf}
            onChange={handleChange}
          />
          <input
            type="number"
            name="insurance"
            placeholder="Insurance"
            value={form.insurance}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Add Employee</button>
      </form>

      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Gross Salary</th>
            <th>PF</th>
            <th>Insurance</th>
            <th>In Hand Salary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="8" className="empty-row">
                No employees added yet
              </td>
            </tr>
          ) : (
            employees.map((emp, index) => (
              <tr key={index}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.grosssalary}</td>
                <td>{emp.pf}</td>
                <td>{emp.insurance}</td>
                <td>{emp.inHandSalary}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
