import React, { useState, useEffect } from 'react';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', course: '', email: '' });

  useEffect(() => {
    fetch('')
      .then(res => res.json())
      .then(data => setStudents(data))
      .catch(err => console.error('Error fetching students:', err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(newStudent => {
        setStudents([...students, newStudent]);
        setForm({ name: '', age: '', course: '', email: '' });
      });
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Management</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder='Name'
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder='Age'
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <input
          placeholder='Course'
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
        />
        <input
          placeholder='Email'
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button type="submit">Add Student</button>
      </form>
      <ul>
        {students.map(s => (
          <li key={s._id}>{s.name} - {s.age} - {s.course} - {s.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;