import { useState } from "react";
import "./App.css";

const App = () => {
  const departments = ["Development", "Design", "HR", "Marketing"];
  const emptyForm = {
    name: "",
    age: "",
    department: "Development",
    salary: "",
    photo: "",
  };

  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Om Sawant",
      age: 23,
      department: "Development",
      salary: 35000,
      photo: "https://picsum.photos/id/1005/200/200",
    },
    {
      id: 2,
      name: "Omkar Madane",
      age: 27,
      department: "Design",
      salary: 42000,
      photo: "https://picsum.photos/id/1011/200/200",
    },
  ]);

  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openAddForm = () => {
    setEditId(null);
    setFormData(emptyForm);
    setShowForm(!showForm);
  };

  const startEdit = (emp) => {
    setEditId(emp.id);
    setFormData({
      name: emp.name,
      age: emp.age,
      department: emp.department,
      salary: emp.salary,
      photo: emp.photo,
    });
    setShowForm(true);
  };

  const saveEmployee = () => {
    if (formData.name.trim() === "" || !formData.age || !formData.salary)
      return;

    const employeeData = {
      name: formData.name.trim(),
      age: Number(formData.age),
      department: formData.department,
      salary: Number(formData.salary),
      photo: formData.photo.trim() || "https://picsum.photos/id/1025/200/200",
    };

    if (editId !== null) {
      const updated = employees.map((emp) =>
        emp.id === editId ? { ...employeeData, id: editId } : emp,
      );
      setEmployees(updated);
    } else {
      setEmployees([{ id: Date.now(), ...employeeData }, ...employees]);
    }

    setFormData(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  const visibleEmployees = employees.filter((emp) => {
    const matchesName = emp.name.toLowerCase().includes(search.toLowerCase());
    const matchesDept =
      selectedDept === "All" || emp.department === selectedDept;
    return matchesName && matchesDept;
  });

  return (
    <div className="app-container">
      <div className="header">
        <div>
          <h1>Employee Directory</h1>
          <p className="count-text">Total Employees: {employees.length}</p>
        </div>
        <button className="btn-primary" onClick={openAddForm}>
          {showForm && editId === null ? "Close Form" : "+ Add Employee"}
        </button>
      </div>

      {showForm && (
        <div className="employee-form">
          <h2>{editId !== null ? "Edit Employee" : "Add Employee"}</h2>
          <div className="form-grid">
            <input
              name="name"
              placeholder="Name (e.g., Om Sawant)"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              name="age"
              type="number"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
            />
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <input
              name="salary"
              type="number"
              placeholder="Salary (₹)"
              value={formData.salary}
              onChange={handleChange}
            />
            <input
              className="full-width"
              name="photo"
              type="url"
              placeholder="Photo URL (optional)"
              value={formData.photo}
              onChange={handleChange}
            />
          </div>
          <div className="form-actions">
            <button className="btn-success" onClick={saveEmployee}>
              {editId !== null ? "Update" : "Save"}
            </button>
            <button
              className="btn-secondary"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="controls">
        <input
          className="search-input"
          type="text"
          placeholder="Search employee by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="dept-select"
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
        >
          <option value="All">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <div className="employee-grid">
        {visibleEmployees.map((emp) => (
          <div className="employee-card" key={emp.id}>
            <div className="card-top">
              <img src={emp.photo} alt={emp.name} className="emp-photo" />
              <div>
                <h3>{emp.name}</h3>
                <span className="dept-badge">{emp.department}</span>
              </div>
            </div>
            <div className="card-details">
              <p>
                <span>Age:</span> {emp.age}
              </p>
              <p>
                <span>Salary:</span> ₹{emp.salary.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="card-actions">
              <button className="btn-edit" onClick={() => startEdit(emp)}>
                Edit
              </button>
              <button
                className="btn-danger"
                onClick={() => deleteEmployee(emp.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
