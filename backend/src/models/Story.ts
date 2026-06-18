import mongoose from 'mongoose'

const storySchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  image: String,
  video: String,
  caption: String,
  views: [{
    userId: mongoose.Schema.Types.ObjectId,
    viewedAt: Date,
  }],
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 24 * 60 * 60 * 1000),
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

storySchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export const Story = mongoose.model('Story', storySchema)