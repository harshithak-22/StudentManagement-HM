const mongoose = require('mongoose')

const nameRegex = /^[A-Za-z ]+$/
const emailRegex = /^[^\s@]+@gmail\.com$/

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long.'],
      validate: {
        validator: (value) => nameRegex.test(value),
        message: 'Name may contain letters and spaces only.',
      },
    },
    age: {
      type: Number,
      required: [true, 'Age is required.'],
      min: [1, 'Age must be at least 1.'],
      max: [120, 'Age must be a valid number.'],
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      trim: true,
      lowercase: true,
      validate: {
        validator: (value) => emailRegex.test(value),
        message: 'Email must be a valid @gmail.com address.',
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform(doc, ret) {
        ret.id = ret._id
        delete ret._id
      },
    },
    toObject: { virtuals: true },
  },
)

module.exports = mongoose.model('Student', studentSchema)
