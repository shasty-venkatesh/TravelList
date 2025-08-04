import mongoose from 'mongoose';

const ChecklistSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    index: true
  },
  email: {
    type: String,
    required: true
  },
  checklistData: {
    documents: [String],
    travelAids: [String],
    appliances: [String],
    clothes: [String],
    toiletries: [String],
    health: [String]
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
ChecklistSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Create a compound index for username and email
ChecklistSchema.index({ username: 1, email: 1 });

export default mongoose.models.Checklist || mongoose.model('Checklist', ChecklistSchema); 