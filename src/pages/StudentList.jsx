import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function StudentList({ students, deleteStudent, editStudent }) {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <input
        type="text"
        placeholder="Search by name"
        className="form-control mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">
        {filteredStudents.map(student => (
          <div className="col-md-4" key={student.id}>
            <div className="card p-3 mb-3">
              <h5>{student.name}</h5>
              <p>{student.email}</p>
              <p><b>{student.course}</b></p>

              <button
                className="btn btn-warning me-2"
                onClick={() => {
                  editStudent(student)
                  navigate('/add')
                }}
              >
                Edit
              </button>

              <button
                className="btn btn-danger"
                onClick={() => deleteStudent(student.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StudentList
