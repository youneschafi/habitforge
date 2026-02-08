import Habit from '../models/Habit.js';
import CheckIn from '../models/CheckIn.js';
import User from '../models/User.js';

export const getHabits = async (req, res) => {
  try {
    const { status, category, search, sort, page = 1, limit = 20 } = req.query;

    const query = { user: req.user._id };

    if (status && status !== 'all') {
      query.status = status;
    }

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOption = {};
    if (sort === 'streak') {
      sortOption = { 'streak.current': -1 };
    } else if (sort === 'completions') {
      sortOption = { totalCompletions: -1 };
    } else {
      sortOption = { createdAt: -1 };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const habits = await Habit.find(query)
      .sort(sortOption)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Habit.countDocuments(query);

    res.json({
      success: true,
      data: habits,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getHabit = async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: 'Habit not found'
      });
    }

    res.json({
      success: true,
      data: habit
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const createHabit = async (req, res) => {
  try {
    req.body.user = req.user._id;

    const habit = await Habit.create(req.body);

    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 
        'stats.totalHabits': 1,
        'stats.activeHabits': 1
      }
    });

    res.status(201).json({
      success: true,
      data: habit
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

export const updateHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: 'Habit not found'
      });
    }

    res.json({
      success: true,
      data: habit
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

export const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: 'Habit not found'
      });
    }

    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 
        'stats.totalHabits': -1,
        'stats.activeHabits': habit.status === 'active' ? -1 : 0
      }
    });

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const checkInHabit = async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: 'Habit not found'
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const existingCheckIn = await CheckIn.findOne({
      habit: habit._id,
      user: req.user._id,
      date: { $gte: today, $lt: tomorrow }
    });

    if (existingCheckIn) {
      return res.status(400).json({
        success: false,
        message: 'Already checked in today'
      });
    }

    const checkIn = await CheckIn.create({
      habit: habit._id,
      user: req.user._id,
      date: new Date(),
      completed: req.body.completed !== false,
      mood: req.body.mood || 'okay',
      notes: req.body.notes,
      timeCompleted: new Date(),
      xpEarned: habit.xpValue,
      urgesResisted: req.body.urgesResisted || 0,
      instances: req.body.instances || 0,
      skipped: req.body.skipped || false,
      skipReason: req.body.skipReason
    });

    if (req.body.completed !== false) {
      const lastCompleted = habit.streak?.lastCompletedDate;
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      if (!lastCompleted || new Date(lastCompleted) < yesterday) {
        habit.streak.current = 1;
      } else {
        habit.streak.current += 1;
      }

      if (habit.streak.current > habit.streak.longest) {
        habit.streak.longest = habit.streak.current;
      }

      habit.streak.lastCompletedDate = new Date();
      habit.totalCompletions += 1;

      await habit.save();

      await User.findByIdAndUpdate(req.user._id, {
        $inc: { 'stats.completedToday': 1 },
        $set: { 
          'stats.currentStreak': habit.streak.current,
          'stats.longestStreak': Math.max(
            req.user.stats?.longestStreak || 0,
            habit.streak.current
          )
        }
      });
    }

    res.json({
      success: true,
      data: checkIn
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

export const getHabitStats = async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: 'Habit not found'
      });
    }

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const checkIns = await CheckIn.find({
      habit: habit._id,
      date: { $gte: thirtyDaysAgo }
    }).sort('date');

    const completedCheckIns = checkIns.filter(c => c.completed).length;
    const totalCheckIns = checkIns.length;
    const completionRate = totalCheckIns > 0 
      ? ((completedCheckIns / totalCheckIns) * 100).toFixed(1)
      : 0;

    res.json({
      success: true,
      data: {
        habit: {
          title: habit.title,
          streak: habit.streak,
          totalCompletions: habit.totalCompletions
        },
        last30Days: {
          totalCheckIns,
          completed: completedCheckIns,
          completionRate: parseFloat(completionRate)
        },
        checkIns: checkIns.map(c => ({
          date: c.date,
          completed: c.completed,
          mood: c.mood
        }))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
