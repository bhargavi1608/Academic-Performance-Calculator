import React, { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "./StudentService";
import "./App.css";  // Import the CSS

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    subject1: 0,
    subject2: 0,
    subject3: 0,
    subject4: 0,
    subject5: 0,
  });

  // Load students when page opens
  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    const data = await getStudents();
    setStudents(data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await addStudent(form);
    setForm({ name: "", subject1: 0, subject2: 0, subject3: 0, subject4: 0, subject5: 0 });
    fetchStudents();
  }

  async function handleDelete(id) {
    await deleteStudent(id);
    fetchStudents();
  }

  return (
    <div className="container">
      <h1>Academic Performance Calculator</h1>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Subject 1"
          value={form.subject1}
          onChange={(e) => setForm({ ...form, subject1: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Subject 2"
          value={form.subject2}
          onChange={(e) => setForm({ ...form, subject2: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Subject 3"
          value={form.subject3}
          onChange={(e) => setForm({ ...form, subject3: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Subject 4"
          value={form.subject4}
          onChange={(e) => setForm({ ...form, subject4: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Subject 5"
          value={form.subject5}
          onChange={(e) => setForm({ ...form, subject5: e.target.value })}
          required
        />
        <button type="submit">Add Student</button>
      </form>

      {/* Student Table */}
      <h2>All Students</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Percentage</th>
            <th>Grade</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.percentage}</td>
              <td>{s.grade}</td>
              <td>
                <button className="delete-btn" onClick={() => handleDelete(s.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
