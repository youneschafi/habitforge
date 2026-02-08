import CheckIn from '../models/CheckIn.js';
import Habit from '../models/Habit.js';

const categoryMetrics = {
  fitness: {
    units: ['minutes', 'calories', 'workouts'],
    calculations: {
      minutes: (checkins) => checkins.length * 30,
      calories: (checkins) => checkins.length * 200,
      workouts: (checkins) => checkins.length
    }
  },
  learning: {
    units: ['minutes', 'pages', 'sessions'],
    calculations: {
      minutes: (checkins) => checkins.length * 20,
      pages: (checkins) => checkins.length * 15,
      sessions: (checkins) => checkins.length
    }
  },
  mindfulness: {
    units: ['minutes', 'sessions', 'breaths'],
    calculations: {
      minutes: (checkins) => checkins.length * 10,
      sessions: (checkins) => checkins.length,
      breaths: (checkins) => checkins.length * 100
    }
  },
  productivity: {
    units: ['hours', 'tasks', 'sessions'],
    calculations: {
      hours: (checkins) => (checkins.length * 45) / 60,
      tasks: (checkins) => checkins.length * 3,
      sessions: (checkins) => checkins.length
    }
  },
  health: {
    units: ['meals', 'water', 'vitamins'],
    calculations: {
      meals: (checkins) => checkins.length,
      water: (checkins) => checkins.length * 8,
      vitamins: (checkins) => checkins.length
    }
  }
};

const breakingHabitMetrics = {
  smoking: {
    costPerUnit: 0.50,
    healthImpact: 0.1,
    units: 'cigarettes'
  },
  drinking: {
    costPerUnit: 5,
    healthImpact: 0.15,
    units: 'drinks'
  },
  'social-media': {
    costPerUnit: 0,
    timeValue: 1,
    units: 'hours'
  }
};

export const calculateHabitValue = async (habitId, timeframe = 30) => {
  const habit = await Habit.findById(habitId);
  if (!habit) return null;

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - timeframe);

  const checkins = await CheckIn.find({
    habit: habitId,
    date: { $gte: startDate },
    completed: true
  });

  const metrics = {};

  if (habit.habitType === 'break') {
    const totalDays = checkins.length;
    const avgReduction = checkins.reduce((sum, c) => {
      return sum + (c.instances || 0);
    }, 0) / Math.max(checkins.length, 1);

    metrics.daysWithout = totalDays;
    metrics.instancesAvoided = checkins.reduce((sum, c) => {
      return sum + (c.urgesResisted || 0);
    }, 0);
    
    if (habit.category === 'other' && habit.title.toLowerCase().includes('smok')) {
      const cigarettesNotSmoked = metrics.instancesAvoided * 20;
      metrics.moneySaved = Math.round(cigarettesNotSmoked * 0.50);
      metrics.healthGain = Math.round(totalDays * 0.1);
      metrics.cigarettesNotSmoked = cigarettesNotSmoked;
    }
  } else {
    const categoryConfig = categoryMetrics[habit.category] || categoryMetrics.fitness;
    
    for (const [key, calculator] of Object.entries(categoryConfig.calculations)) {
      metrics[key] = Math.round(calculator(checkins));
    }
  }

  metrics.totalCheckIns = checkins.length;
  metrics.completionRate = Math.round((checkins.length / timeframe) * 100);

  return {
    habitId: habit._id,
    habitTitle: habit.title,
    habitIcon: habit.icon,
    habitType: habit.habitType,
    category: habit.category,
    timeframe,
    metrics,
    insights: generateInsights(habit, metrics, timeframe)
  };
};

const generateInsights = (habit, metrics, timeframe) => {
  const insights = [];

  if (habit.habitType === 'build') {
    if (habit.category === 'learning' && metrics.pages) {
      const booksRead = Math.floor(metrics.pages / 250);
      if (booksRead >= 1) {
        insights.push(`That's ${booksRead} book${booksRead > 1 ? 's' : ''} completed!`);
      } else {
        const percentOfBook = Math.round((metrics.pages / 250) * 100);
        insights.push(`You're ${percentOfBook}% through an average book`);
      }
    }

    if (habit.category === 'fitness' && metrics.minutes) {
      const hours = Math.floor(metrics.minutes / 60);
      if (hours >= 1) {
        insights.push(`${hours} hours of movement this month`);
      }
      if (metrics.calories) {
        insights.push(`~${metrics.calories} calories burned`);
      }
    }

    if (habit.category === 'mindfulness' && metrics.minutes) {
      insights.push(`${metrics.minutes} minutes of peace and focus`);
    }
  } else {
    if (metrics.moneySaved) {
      insights.push(`$${metrics.moneySaved} saved`);
    }
    if (metrics.healthGain) {
      insights.push(`${metrics.healthGain}% health improvement estimated`);
    }
    if (metrics.daysWithout) {
      insights.push(`${metrics.daysWithout} days of progress`);
    }
  }

  const rate = metrics.completionRate;
  if (rate >= 90) {
    insights.push('Outstanding consistency!');
  } else if (rate >= 75) {
    insights.push('Great progress!');
  } else if (rate >= 50) {
    insights.push('Good effort, keep building!');
  }

  return insights;
};

export const getUserOverallStats = async (userId, timeframe = 30) => {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - timeframe);

  const habits = await Habit.find({ user: userId, status: 'active' });
  const habitStats = [];

  for (const habit of habits) {
    const stats = await calculateHabitValue(habit._id, timeframe);
    if (stats) {
      habitStats.push(stats);
    }
  }

  const totalCheckIns = habitStats.reduce((sum, h) => sum + h.metrics.totalCheckIns, 0);
  const avgCompletion = habitStats.length > 0
    ? habitStats.reduce((sum, h) => sum + h.metrics.completionRate, 0) / habitStats.length
    : 0;

  const categoryBreakdown = {};
  habitStats.forEach(stat => {
    if (!categoryBreakdown[stat.category]) {
      categoryBreakdown[stat.category] = {
        count: 0,
        checkIns: 0
      };
    }
    categoryBreakdown[stat.category].count++;
    categoryBreakdown[stat.category].checkIns += stat.metrics.totalCheckIns;
  });

  return {
    timeframe,
    totalCheckIns,
    averageCompletion: Math.round(avgCompletion),
    habitStats,
    categoryBreakdown,
    topHabit: habitStats.sort((a, b) => 
      b.metrics.completionRate - a.metrics.completionRate
    )[0]
  };
};

export const getStreakMilestones = (currentStreak) => {
  const milestones = [
    { days: 3, title: 'Getting Started', icon: '🌱', achieved: currentStreak >= 3 },
    { days: 7, title: 'One Week Warrior', icon: '⭐', achieved: currentStreak >= 7 },
    { days: 14, title: 'Two Week Champion', icon: '🏆', achieved: currentStreak >= 14 },
    { days: 30, title: 'Month Master', icon: '👑', achieved: currentStreak >= 30 },
    { days: 60, title: 'Consistency King', icon: '💎', achieved: currentStreak >= 60 },
    { days: 100, title: 'Century Club', icon: '🔥', achieved: currentStreak >= 100 }
  ];

  const nextMilestone = milestones.find(m => !m.achieved);
  const achievedMilestones = milestones.filter(m => m.achieved);

  return {
    current: currentStreak,
    next: nextMilestone,
    achieved: achievedMilestones,
    progress: nextMilestone 
      ? Math.round((currentStreak / nextMilestone.days) * 100)
      : 100
  };
};
