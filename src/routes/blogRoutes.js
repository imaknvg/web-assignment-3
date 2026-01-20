const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');

// CREATE
router.post('/blogs', async (req, res) => {
  try {
    const { title, body, author } = req.body;

    if (!title || !body) {
      return res.status(400).json({ message: 'Title and body are required' });
    }

    const blog = await Blog.create({ title, body, author });
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ ALL
router.get('/blogs', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
// GET by ID
router.get('/blogs/:id', async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json(blog);
  } catch (error) {
    next(error);
  }
});

// UPDATE blog by ID
router.put('/blogs/:id', async (req, res) => {
  try {
    const { title, body, author } = req.body;

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { title, body, author },
      {
        new: true,        // вернуть обновлённый документ
        runValidators: true // проверить schema
      }
    );

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json(blog);
  } catch (error) {
    res.status(400).json({ message: 'Invalid blog ID or data' });
  }
});
// DELETE blog by ID
router.delete('/blogs/:id', async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: 'Invalid blog ID' });
  }
});
