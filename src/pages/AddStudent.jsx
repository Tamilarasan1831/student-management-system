import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddStudent({ addStudent, updateStudent, editData }) {
  const [form, setForm] = useState({ name: '', email: '', course: '' })
  const navigate = useNavigate()

  useEffect(() => {
    if (editData) {
      setForm(editData)
    }
  }, [editData])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editData) {
      updateStudent(form)
    } else {
      addStudent(form)
    }

    setForm({ name: '', email: '', course: '' })
    navigate('/list')
  }

  return (
    <form onSubmit={handleSubmit} className="card p-3">
      <h4>{editData ? 'Edit Student' : 'Add Student'}</h4>

      <input
        type="text"
        name="name"
        placeholder="Name"
        className="form-control mb-2"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        className="form-control mb-2"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="course"
        placeholder="Course"
        className="form-control mb-2"
        value={form.course}
        onChange={handleChange}
        required
      />

      <button className="btn btn-primary">Submit</button>
    </form>
  )
}

export default AddStudent