import { useEffect, useState } from 'react'

const nameRegex = /^[A-Za-z ]*$/
const emailRegex = /^[^\s@]+@gmail\.com$/

export default function StudentForm({ studentToEdit, onSave, onCancel }) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (studentToEdit) {
      setName(studentToEdit.name)
      setAge(String(studentToEdit.age))
      setEmail(studentToEdit.email)
      setErrors({})
    } else {
      setName('')
      setAge('')
      setEmail('')
      setErrors({})
    }
  }, [studentToEdit])

  const validate = () => {
    const nextErrors = {}

    if (!name.trim()) {
      nextErrors.name = 'Name is required.'
    } else if (!nameRegex.test(name)) {
      nextErrors.name = 'Name may contain letters and spaces only.'
    }

    if (!age.trim()) {
      nextErrors.age = 'Age is required.'
    } else if (!/^[0-9]+$/.test(age)) {
      nextErrors.age = 'Age must be numeric.'
    }

    if (!email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!emailRegex.test(email)) {
      nextErrors.email = 'Email must be a valid @gmail.com address.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    onSave({
      name: name.trim(),
      age: Number(age.trim()),
      email: email.trim().toLowerCase(),
    })

    if (!studentToEdit) {
      setName('')
      setAge('')
      setEmail('')
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="student-name">Name</label>
        <input
          id="student-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter student name"
        />
        {errors.name && <p className="field-error">{errors.name}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="student-age">Age</label>
        <input
          id="student-age"
          type="text"
          inputMode="numeric"
          value={age}
          onChange={(event) => setAge(event.target.value)}
          placeholder="Enter age"
        />
        {errors.age && <p className="field-error">{errors.age}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="student-email">Email</label>
        <input
          id="student-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="example@gmail.com"
        />
        {errors.email && <p className="field-error">{errors.email}</p>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn primary">
          {studentToEdit ? 'Update Student' : 'Add Student'}
        </button>
        {studentToEdit && (
          <button type="button" className="btn secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
