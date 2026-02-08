import { calculateHabitValue, getUserOverallStats, getStreakMilestones } from '../services/statsService.js';
import Habit from '../models/Habit.js';

export const getHabitStats = async (req, res) => {
  try {
    const { id } = req.params;
    const { timeframe } = req.query;
    
    const habit = await Habit.findOne({ _id: id, user: req.user._id });
    if (!habit) {
      return res.status(404).json({
        success: false,
        message: 'Habit not found'
      });
    }

    const stats = await calculateHabitValue(id, parseInt(timeframe) || 30);
    const milestones = getStreakMilestones(habit.streak?.current || 0);

    res.json({
      success: true,
      data: {
        ...stats,
        milestones
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getAllStats = async (req, res) => {
  try {
    const { timeframe } = req.query;
    
    const stats = await getUserOverallStats(req.user._id, parseInt(timeframe) || 30);
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
