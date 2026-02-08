import Habit from '../models/Habit.js';
import CheckIn from '../models/CheckIn.js';

export const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const habits = await Habit.find({
      user: userId,
      status: 'active'
    }).sort('-createdAt');

    const todayCheckIns = await CheckIn.find({
      user: userId,
      date: { $gte: today, $lt: tomorrow }
    });

    const checkedInHabitIds = new Set(todayCheckIns.map(c => c.habit.toString()));

    const habitsWithStatus = habits.map(habit => ({
      ...habit.toObject(),
      checkedInToday: checkedInHabitIds.has(habit._id.toString()),
      todayCheckIn: todayCheckIns.find(c => c.habit.toString() === habit._id.toString())
    }));

    const totalHabits = habits.length;
    const completedToday = todayCheckIns.filter(c => c.completed).length;

    res.json({
      success: true,
      data: {
        habits: habitsWithStatus,
        stats: {
          totalHabits,
          completedToday,
          pendingToday: totalHabits - todayCheckIns.length
        },
        user: {
          name: req.user.name,
          stats: req.user.stats
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getOverallStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const categoryStats = await Habit.aggregate([
      { $match: { user: userId, status: 'active' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recentCheckIns = await CheckIn.find({
      user: userId,
      date: { $gte: thirtyDaysAgo }
    });

    const totalCheckIns = recentCheckIns.length;
    const completedCheckIns = recentCheckIns.filter(c => c.completed).length;
    const completionRate = totalCheckIns > 0 ? (completedCheckIns / totalCheckIns * 100).toFixed(1) : 0;

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const dailyCheckIns = await CheckIn.aggregate([
      {
        $match: {
          user: userId,
          date: { $gte: sevenDaysAgo },
          completed: true
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$date' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      success: true,
      data: {
        categoryBreakdown: categoryStats.map(c => ({
          category: c._id,
          count: c.count
        })),
        completionRate: parseFloat(completionRate),
        last30Days: {
          total: totalCheckIns,
          completed: completedCheckIns
        },
        last7Days: dailyCheckIns.map(d => ({
          date: d._id,
          count: d.count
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