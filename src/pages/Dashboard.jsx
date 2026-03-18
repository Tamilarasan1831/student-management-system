import React from 'react'

function Dashboard({ students }) {
  const courses = [...new Set(students.map(s => s.course))]

  return (
    <div className="row">
      <div className="col-md-6">
        <div className="card p-3 text-center">
          <h5>Total Students</h5>
          <h2>{students.length}</h2>
        </div>
      </div>
      <div className="col-md-6">
        <div className="card p-3 text-center">
          <h5>Total Courses</h5>
          <h2>{courses.length}</h2>
        </div>
      </div>
    </div>
  )
}

export default Dashboard