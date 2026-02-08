import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { statsAPI } from '../api/stats';
import { Button } from '../components/ui/Button';
import { ArrowLeft, TrendingUp, Award, Target, Calendar } from 'lucide-react';

export const Stats = () => {
  const [stats, setStats] = useState(null);
  const [timeframe, setTimeframe] = useState(30);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadStats();
  }, [timeframe]);

  const loadStats = async () => {
    setLoading(true);
    try {
      const data = await statsAPI.getAllStats(timeframe);
      setStats(data.data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading stats...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <Button variant="secondary" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={20} className="mr-2 inline" />
            Back
          </Button>

          <div className="flex gap-2">
            {[7, 30, 90].map((days) => (
              <button
                key={days}
                onClick={() => setTimeframe(days)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  timeframe === days
                    ? 'bg-fire-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {days} days
              </button>
            ))}
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-8">Your Progress</h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3 mb-3">
              <Target className="text-fire-500" size={24} />
              <h3 className="font-semibold">Total Check-ins</h3>
            </div>
            <div className="text-4xl font-bold text-fire-500">
              {stats?.totalCheckIns || 0}
            </div>
            <p className="text-sm text-gray-600 mt-2">
              in the last {timeframe} days
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3 mb-3">
              <TrendingUp className="text-growth-500" size={24} />
              <h3 className="font-semibold">Completion Rate</h3>
            </div>
            <div className="text-4xl font-bold text-growth-500">
              {stats?.averageCompletion || 0}%
            </div>
            <p className="text-sm text-gray-600 mt-2">
              across all habits
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3 mb-3">
              <Award className="text-blue-500" size={24} />
              <h3 className="font-semibold">Top Habit</h3>
            </div>
            {stats?.topHabit ? (
              <>
                <div className="text-2xl font-bold text-blue-500">
                  {stats.topHabit.habitIcon} {stats.topHabit.habitTitle}
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  {stats.topHabit.metrics.completionRate}% completion
                </p>
              </>
            ) : (
              <p className="text-gray-500">No data yet</p>
            )}
          </div>
        </div>

        {stats?.habitStats?.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold mb-6">Habit Breakdown</h2>
            <div className="space-y-6">
              {stats.habitStats.map((habit) => (
                <div key={habit.habitId} className="border-b pb-6 last:border-b-0 last:pb-0">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold flex items-center gap-2">
                        <span className="text-2xl">{habit.habitIcon}</span>
                        {habit.habitTitle}
                      </h3>
                      {habit.currentBehavior && (
                        <p className="text-sm text-gray-600 mt-1">{habit.currentBehavior}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-fire-500">
                        {habit.metrics.completionRate}%
                      </div>
                      <p className="text-sm text-gray-600">completion</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {Object.entries(habit.metrics).map(([key, value]) => {
                      if (key === 'totalCheckIns' || key === 'completionRate') return null;
                      
                      return (
                        <div key={key} className="bg-gray-50 rounded-lg p-3">
                          <div className="text-2xl font-bold text-gray-900">{value}</div>
                          <div className="text-xs text-gray-600 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {habit.insights?.length > 0 && (
                    <div className="bg-fire-50 rounded-lg p-4">
                      <h4 className="font-semibold mb-2 text-fire-900">Insights:</h4>
                      <ul className="space-y-1">
                        {habit.insights.map((insight, idx) => (
                          <li key={idx} className="text-sm text-fire-800">
                            • {insight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {Object.keys(stats?.categoryBreakdown || {}).length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-6">Category Distribution</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(stats.categoryBreakdown).map(([category, data]) => (
                <div key={category} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-semibold capitalize">{category}</h3>
                    <p className="text-sm text-gray-600">{data.count} habits</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-fire-500">{data.checkIns}</div>
                    <p className="text-xs text-gray-600">check-ins</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!stats?.habitStats?.length && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <Calendar className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600 mb-4">No data yet for this timeframe</p>
            <p className="text-sm text-gray-500">
              Start checking in on your habits to see your progress here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
