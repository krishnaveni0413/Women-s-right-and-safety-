import express from 'express'
import ForumPost from '../models/ForumPost.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = express.Router()

// Create forum post
router.post('/posts', authenticate, async (req, res) => {
  try {
    const { title, content, category, isAnonymous, tags } = req.body

    const post = new ForumPost({
      userId: req.userId,
      title,
      content,
      category,
      isAnonymous,
      tags,
    })

    await post.save()

    res.status(201).json({
      message: 'Forum post created successfully',
      post,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all forum posts
router.get('/posts', async (req, res) => {
  try {
    const { category } = req.query
    const query = category ? { category } : {}

    const posts = await ForumPost.find(query)
      .sort({ createdAt: -1 })
      .populate('userId', 'name avatar')

    res.json(posts)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get single post
router.get('/posts/:id', async (req, res) => {
  try {
    const post = await ForumPost.findByIdAndUpdate(
      req.params.id,
      { $inc: { viewCount: 1 } },
      { new: true }
    ).populate('userId', 'name avatar')

    res.json(post)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add reply to post
router.post('/posts/:id/replies', authenticate, async (req, res) => {
  try {
    const { content, isAnonymous } = req.body

    const post = await ForumPost.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          replies: {
            userId: req.userId,
            content,
            isAnonymous,
            createdAt: new Date(),
          },
        },
      },
      { new: true }
    )

    res.json(post)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Delete post
router.delete('/posts/:id', authenticate, async (req, res) => {
  try {
    await ForumPost.findByIdAndDelete(req.params.id)
    res.json({ message: 'Post deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
