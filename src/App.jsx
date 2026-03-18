import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AddStudent from './pages/AddStudent.jsx'
import StudentList from './pages/StudentList.jsx'

function App() {
  const [students, setStudents] = useState([])
  const [editData, setEditData] = useState(null)

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('students'))
    if (data) setStudents(data)
  }, [])

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }])
  }

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id))
  }

  const editStudent = (student) => {
    setEditData(student)
  }

  const updateStudent = (updatedStudent) => {
    setStudents(students.map(s => s.id === updatedStudent.id ? updatedStudent : s))
    setEditData(null)
  }

  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Dashboard students={students} />} />
          <Route path="/add" element={<AddStudent addStudent={addStudent} updateStudent={updateStudent} editData={editData} />} />
          <Route path="/list" element={<StudentList students={students} deleteStudent={deleteStudent} editStudent={editStudent} />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App