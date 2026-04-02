const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// @route  GET /api/courses
// @access Public
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    console.error('Get courses error:', err.message);
    res.status(500).json({ message: 'Server error fetching courses' });
  }
});

// @route  GET /api/courses/:id
// @access Public
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  } catch (err) {
    console.error('Get course error:', err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.status(500).json({ message: 'Server error fetching course' });
  }
});

// @route  POST /api/courses
// @access Admin only
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, description, instructor, category, duration, price, banner, lessons, requirements, whatYouWillLearn } = req.body;

    if (!title || !description || !instructor || !category || !duration || price === undefined) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    const course = await Course.create({
      title,
      description,
      instructor,
      category,
      duration,
      price,
      banner,
      lessons,
      requirements,
      whatYouWillLearn
    });

    res.status(201).json(course);
  } catch (err) {
    console.error('Create course error:', err.message);
    res.status(500).json({ message: 'Server error creating course' });
  }
});

// @route  PUT /api/courses/:id
// @access Admin only
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const { title, description, instructor, category, duration, price, banner, lessons, requirements, whatYouWillLearn } = req.body;

    course.title = title ?? course.title;
    course.description = description ?? course.description;
    course.instructor = instructor ?? course.instructor;
    course.category = category ?? course.category;
    course.duration = duration ?? course.duration;
    course.price = price ?? course.price;
    course.banner = banner ?? course.banner;
    course.lessons = lessons ?? course.lessons;
    course.requirements = requirements ?? course.requirements;
    course.whatYouWillLearn = whatYouWillLearn ?? course.whatYouWillLearn;

    const updatedCourse = await course.save();
    res.json(updatedCourse);
  } catch (err) {
    console.error('Update course error:', err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.status(500).json({ message: 'Server error updating course' });
  }
});

// @route  DELETE /api/courses/:id
// @access Admin only
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    await course.deleteOne();
    res.json({ message: 'Course deleted successfully' });
  } catch (err) {
    console.error('Delete course error:', err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.status(500).json({ message: 'Server error deleting course' });
  }
});

module.exports = router;
