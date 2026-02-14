const express = require("express");
const adminMiddleware = require("../middleware/admin");
const { Admin, Course } = require("../db");
const router = express.Router();

router.post('/signup', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ msg: 'Username and password required' });
    }
    const existing = await Admin.findOne({ username });
    if (existing) {
      return res.status(400).json({ msg: 'Admin already exists' });
    }
    await Admin.create({ username, password });
    res.json({ message: 'Admin created successfully' });
  } catch (err) {
    console.error('Admin signup error:', err);
    res.status(500).json({ msg: 'Signup failed' });
  }
});

router.post('/courses', adminMiddleware, async (req, res) => {
    const newCourse = await Course.create(req.body);
    res.json({ message: 'Course created successfully', courseId: newCourse._id });
});

router.get('/courses', adminMiddleware, async (req, res) => {
    const courses = await Course.find({});
    res.json({ courses });
});

module.exports = router;
