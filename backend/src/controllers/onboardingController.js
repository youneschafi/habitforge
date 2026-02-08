import { habitTemplates, getTemplate } from '../data/templates.js';
import Habit from '../models/Habit.js';

export const getCategories = async (req, res) => {
  const categories = [
    { id: 'fitness', name: 'Fitness & Exercise', icon: '🏃', description: 'Build strength, endurance, or just move more' },
    { id: 'learning', name: 'Learning & Growth', icon: '📚', description: 'Read, study, or learn new skills' },
    { id: 'mindfulness', name: 'Mental Health', icon: '🧘', description: 'Meditate, journal, or practice mindfulness' },
    { id: 'productivity', name: 'Productivity', icon: '💼', description: 'Work smarter, focus better' },
    { id: 'breaking', name: 'Break Bad Habits', icon: '🚭', description: 'Quit smoking, drinking, or other habits' }
  ];

  res.json({ success: true, data: categories });
};

export const getTemplates = async (req, res) => {
  const { category, level } = req.query;
  
  const templates = habitTemplates[category]?.[level] || [];
  
  res.json({ success: true, data: templates });
};

export const createFromTemplate = async (req, res) => {
  try {
    const { category, level, templateId, customizations } = req.body;
    
    const template = getTemplate(category, level, templateId);
    
    if (!template) {
      return res.status(404).json({ success: false, message: 'Template not found' });
    }

    const firstWeek = template.plan[0];
    
    const habit = await Habit.create({
      user: req.user._id,
      title: customizations?.title || template.title,
      description: template.description,
      icon: template.icon,
      category: category === 'breaking' ? 'other' : category,
      habitType: template.habitType || 'build',
      frequency: 'daily',
      reminderTime: customizations?.reminderTime || '07:00',
      startingDifficulty: level,
      currentLevel: level,
      difficulty: firstWeek.difficulty,
      scalingPlan: template.plan,
      currentWeek: 1,
      weeklyTarget: firstWeek.target,
      currentBehavior: firstWeek.behavior,
      replacementActivities: template.replacements || []
    });

    res.status(201).json({ success: true, data: habit });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};