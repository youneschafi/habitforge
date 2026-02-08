import mongoose from 'mongoose';

const checkInSchema = new mongoose.Schema({
  habit: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Habit',
    required: true,
    index: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  date: {
    type: Date,
    required: true,
    index: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  
  // Context
  timeCompleted: String,
  mood: {
    type: String,
    enum: ['easy', 'okay', 'hard', '']
  },
  notes: String,
  
  // For breaking habits
  urgesResisted: {
    type: Number,
    default: 0
  },
  instances: {
    type: Number,
    default: 0
  },
  
  // Gamification
  xpEarned: {
    type: Number,
    default: 0
  },
  
  // Skip info
  skipped: {
    type: Boolean,
    default: false
  },
  skipReason: String
  
}, { 
  timestamps: true 
});

// Compound indexes for efficient queries
checkInSchema.index({ habit: 1, date: -1 });
checkInSchema.index({ user: 1, date: -1 });

export default mongoose.model('CheckIn', checkInSchema);