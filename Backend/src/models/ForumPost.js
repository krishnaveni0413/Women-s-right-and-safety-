import mongoose from 'mongoose'

const forumPostSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['domestic-violence', 'workplace', 'cyber-crime', 'general', 'legal'],
      required: true,
    },
    isAnonymous: {
      type: Boolean,
      default: true,
    },
    tags: [String],
    replies: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        content: String,
        isAnonymous: Boolean,
        createdAt: Date,
        helpfulCount: {
          type: Number,
          default: 0,
        },
      },
    ],
    viewCount: {
      type: Number,
      default: 0,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
)

export default mongoose.model('ForumPost', forumPostSchema)
