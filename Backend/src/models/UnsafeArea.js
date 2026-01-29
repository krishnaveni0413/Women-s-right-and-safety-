import mongoose from 'mongoose'

const unsafeAreaSchema = new mongoose.Schema(
  {
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
    address: String,
    description: String,
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    incidentType: {
      type: String,
      enum: ['harassment', 'assault', 'theft', 'other'],
      required: true,
    },
    severity: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    reportCount: {
      type: Number,
      default: 1,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['reported', 'under-review', 'verified', 'resolved'],
      default: 'reported',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
)

unsafeAreaSchema.index({ location: '2dsphere' })

export default mongoose.model('UnsafeArea', unsafeAreaSchema)
