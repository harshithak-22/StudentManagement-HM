import { useEffect, useMemo, useState } from 'react'
import './App.css'
import StudentForm from './components/StudentForm.jsx'
import StudentTable from './components/StudentTable.jsx'
import { getStudents, createStudent, updateStudent, deleteStudent } from './api/studentApi.js'

function App() {
  const [students, setStudents] = useState([])
  const [studentToEdit, setStudentToEdit] = useState(null)
  const [activePage, setActivePage] = useState('home')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const nextId = useMemo(
    () => students.reduce((maxId, student) => Math.max(maxId, student.id), 0) + 1,
    [students],
  )

  const loadStudents = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await getStudents()
      setStudents(response)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStudents()
  }, [])

  const handleSave = async (studentData) => {
    setLoading(true)
    setError('')

    try {
      if (studentToEdit) {
        await updateStudent(studentToEdit.id, studentData)
        setStudentToEdit(null)
      } else {
        await createStudent(studentData)
      }

      await loadStudents()
      setActivePage('studentList')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (student) => {
    setStudentToEdit(student)
    setActivePage('studentList')
  }

  const handleDelete = async (id) => {
    setLoading(true)
    setError('')

    try {
      await deleteStudent(id)
      if (studentToEdit?.id === id) {
        setStudentToEdit(null)
      }
      await loadStudents()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCancelEdit = () => {
    setStudentToEdit(null)
  }

  const stats = [
    { label: 'Total Students', value: students.length, icon: '👩‍🎓' },
    { label: 'Avg Age', value: students.length ? (students.reduce((sum, s) => sum + s.age, 0) / students.length).toFixed(1) : '0.0', icon: '📊' },
    { label: 'Verified Gmail', value: students.length, icon: '📧' },
  ]

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <div className="brand">Student Management System</div>
          <p className="brand-subtitle">Education is the ultimate catalyst for personal and societal growth, empowering minds and shaping the future</p>
        </div>

        <nav className="site-nav">
          <button
            type="button"
            className={activePage === 'home' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('home')}
          >
            <span className="nav-icon">🏠</span> Home
          </button>
          <button
            type="button"
            className={activePage === 'studentList' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('studentList')}
          >
            <span className="nav-icon">📚</span> Student List
          </button>
        </nav>
      </header>

      <main className="page-content">
        {error && <div className="status-banner error">{error}</div>}
        {loading && <div className="status-banner loading">Loading student data…</div>}

        {activePage === 'home' ? (
          <section className="hero-panel home-page animate-fade">
            <div className="hero-copy">
              <span className="eyebrow">Education</span>
              <h1>"Intelligence plus character—that is the goal of true education." — Martin Luther King Jr.</h1>
              <p className="hero-description">
               "Children must be taught how to think, not what to think." — Margaret Mead
              </p>
              <div className="hero-actions">
                <button className="btn primary" type="button" onClick={() => setActivePage('studentList')}>
                  Explore Students
                </button>
                <button className="btn secondary" type="button" onClick={() => setActivePage('studentList')}>
                  Manage Records
                </button>
              </div>
            </div>
            <div className="stats-grid">
              {stats.map((card) => (
                <article key={card.label} className="stat-card animated-card">
                  <div className="stat-icon">{card.icon}</div>
                  <span className="stat-value">{card.value}</span>
                  <p className="stat-label">{card.label}</p>
                </article>
              ))}
            </div>
            <div className="hero-glow hero-glow-left" />
            <div className="hero-glow hero-glow-right" />
          </section>
        ) : (
          <section className="content-grid student-list-page animate-fade">
            <div className="panel panel-form">
              <div className="panel-heading">
                <div>
                  <h2>{studentToEdit ? 'Edit Student' : 'Add Student'}</h2>
                  <p>Use the form to add or update your student roster.</p>
                </div>
                <span className="panel-pill">Quick Entry</span>
              </div>
              <StudentForm
                studentToEdit={studentToEdit}
                onSave={handleSave}
                onCancel={handleCancelEdit}
              />
            </div>

            <div className="panel panel-table">
              <div className="table-header">
                <div>
                  <h2>Student List</h2>
                  <p>Review and manage every student record with ease.</p>
                </div>
                <span className="table-badge">{students.length} records</span>
              </div>
              <StudentTable students={students} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
