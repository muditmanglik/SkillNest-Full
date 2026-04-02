const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  instructor: {
    type: String,
    required: [true, 'Instructor name is required'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Design', 'Development', 'Business'],
  },
  duration: {
    type: String,
    required: [true, 'Duration is required'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0,
  },
  banner: {
    type: String,
    default: 'https://placehold.co/1200x400/e0e7ff/4f46e5?text=Course+Banner',
  },
  lessons: [
    {
      title: { type: String, required: true },
      duration: { type: String, required: true },
    }
  ],
  requirements: [String],
  whatYouWillLearn: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Course', courseSchema);
