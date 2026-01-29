import mongoose from 'mongoose'

const sosAlertSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },
    address: String,
    message: String,
    status: {
      type: String,
      enum: ['active', 'resolved', 'cancelled'],
      default: 'active',
    },
    alertType: {
      type: String,
      enum: ['panic', 'scheduled', 'manual'],
      default: 'manual',
    },
    notifiedContacts: [
      {
        contactId: String,
        name: String,
        phone: String,
        notifiedAt: Date,
        status: String,
      },
    ],
    policeNotified: {
      type: Boolean,
      default: false,
    },
    policeNotifiedAt: Date,
    emergencyServicesNotified: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    resolvedAt: Date,
  },
  { timestamps: true }
)

// Create geospatial index for location-based queries
sosAlertSchema.index({ location: '2dsphere' })

export default mongoose.model('SOSAlert', sosAlertSchema)
