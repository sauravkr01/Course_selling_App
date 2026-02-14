const express = require("express");
const mongoose = require("mongoose");
const userMiddleware = require("../middleware/user");
const { User, Course } = require("../db");
const router = express.Router();

router.post('/signup', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ msg: 'Username and password required' });
    }
    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(400).json({ msg: 'User already exists' });
    }
    await User.create({ username, password });
    res.json({ message: 'User created successfully' });
  } catch (err) {
    console.error('User signup error:', err);
    res.status(500).json({ msg: 'Signup failed' });
  }
});

router.get('/courses', async (req, res) => {
    const courses = await Course.find({});
    res.json({ courses });
});

router.post('/courses/:courseId', userMiddleware, async (req, res) => {
  try {
    const { courseId } = req.params;
    const username = req.headers.username;
    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({ msg: 'Invalid course ID' });
    }
    const courseExists = await Course.findById(courseId);
    if (!courseExists) {
      return res.status(404).json({ msg: 'Course not found' });
    }
    await User.updateOne(
      { username },
      { $addToSet: { purchasedCourses: courseId } }
    );
    res.json({ message: 'Purchase complete!' });
  } catch (err) {
    console.error('Purchase error:', err);
    res.status(500).json({ msg: 'Purchase failed' });
  }
});

router.get('/purchasedCourses', userMiddleware, async (req, res) => {
    const user = await User.findOne({ username: req.headers.username });
    const courses = await Course.find({ _id: { $in: user.purchasedCourses } });
    res.json({ courses });
});

module.exports = router;
