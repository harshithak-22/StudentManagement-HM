const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const Student = require('./models/Student.js')

dotenv.config()

const app = express()
const port = process.env.PORT || 4000
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentdb'

app.use(express.json())
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))

mongoose
  .connect(mongoUri)
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => {
    console.error('MongoDB connection error:', error)
    process.exit(1)
  })

function formatValidationError(error) {
  if (error.name === 'ValidationError') {
    return Object.values(error.errors).map((err) => err.message).join('; ')
  }
  return error.message || 'Database validation failed.'
}

app.get('/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 })
    res.json(students)
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch students.' })
  }
})

app.post('/students', async (req, res) => {
  try {
    const { name, age, email } = req.body
    const student = new Student({ name, age, email })
    const savedStudent = await student.save()
    res.status(201).json(savedStudent)
  } catch (error) {
    const message = formatValidationError(error)
    res.status(400).json({ error: message })
  }
})

app.put('/students/:id', async (req, res) => {
  const { id } = req.params

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: 'Invalid student ID.' })
  }

  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      {
        name: req.body.name,
        age: req.body.age,
        email: req.body.email,
      },
      { new: true, runValidators: true }
    )

    if (!updatedStudent) {
      return res.status(404).json({ error: 'Student not found.' })
    }

    res.json(updatedStudent)
  } catch (error) {
    const message = formatValidationError(error)
    res.status(400).json({ error: message })
  }
})

app.delete('/students/:id', async (req, res) => {
  const { id } = req.params

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: 'Invalid student ID.' })
  }

  try {
    const deletedStudent = await Student.findByIdAndDelete(id)

    if (!deletedStudent) {
      return res.status(404).json({ error: 'Student not found.' })
    }

    res.json({ message: 'Student deleted.', student: deletedStudent })
  } catch (error) {
    res.status(500).json({ error: 'Unable to delete student.' })
  }
})

app.use((req, res) => {
  res.status(404).json({ error: 'Not found.' })
})

app.listen(port, () => {
  console.log(`Backend API server is running on http://localhost:${port}`)
})
