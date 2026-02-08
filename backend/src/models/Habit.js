import mongoose from 'mongoose';

const habitSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  category: {
    type: String,
    required: true,
    enum: ['fitness', 'health', 'learning', 'productivity', 'mindfulness', 'finance', 'social', 'other'],
    default: 'other'
  },
  icon: {
    type: String,
    default: '⭐'
  },
  
  // Difficulty & Progression
  startingDifficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  currentLevel: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  scalingPlan: [{
  week: Number,
  behavior: String,
  target: Number,
  maxDaily: Number,
  difficulty: Number
}],
currentWeek: {
type: Number,
default: 1
},
weeklyTarget: Number,
currentBehavior: String,
replacementActivities: [String],
adaptiveSettings: {
autoScale: { type: Boolean, default: true },
difficultyThreshold: { type: Number, default: 3 },
lastAdjustment: Date
},
  // Scheduling
  frequency: {
    type: String,
    enum: ['daily', 'weekly', 'custom'],
    default: 'daily'
  },
  specificDays: [{
    type: Number,
    min: 0,
    max: 6
  }],
  timesPerWeek: {
    type: Number,
    min: 1,
    max: 7
  },
  reminderTime: {
    type: String,
    default: '07:00'
  },
  
  // Progress
  streak: {
    current: { type: Number, default: 0 },
    longest: { type: Number, default: 0 },
    lastCompletedDate: Date
  },
  totalCompletions: {
    type: Number,
    default: 0
  },
  
  // Type
  habitType: {
    type: String,
    enum: ['build', 'break'],
    default: 'build'
  },
  
  // For breaking habits
  inverseTracking: {
    type: Boolean,
    default: false
  },
  triggerNotes: String,
  replacementActivity: String,
  
  // Status
  status: {
    type: String,
    enum: ['active', 'paused', 'archived'],
    default: 'active'
  },
  
  // Gamification
  difficulty: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  },
  xpValue: {
    type: Number,
    default: 20
  }
  
}, { 
  timestamps: true 
});

// Compound indexes for better query performance
habitSchema.index({ user: 1, status: 1 });
habitSchema.index({ user: 1, category: 1 });

export default mongoose.model('Habit', habitSchema);