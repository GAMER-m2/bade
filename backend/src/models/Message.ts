import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  recipient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: String,
  image: String,
  video: String,
  expiresAt: Date,
  viewed: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

messageSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export const Message = mongoose.model('Message', messageSchema)