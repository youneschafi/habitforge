import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { dashboardAPI } from '../api/dashboard';
import { habitsAPI } from '../api/habits';
import { Button } from '../components/ui/Button';
import { SuggestionsBanner } from '../components/SuggestionsBanner';
import { CheckInModal } from '../components/CheckInModal';
import { Flame, Plus, LogOut, CheckCircle, Circle, Sparkles, TrendingUp } from 'lucide-react';

export const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checkInModal, setCheckInModal] = useState(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await dashboardAPI.getToday();
      setDashboard(data.data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckInClick = (habit) => {
    setCheckInModal(habit);
  };

  const handleCheckIn = async (habitId, checkInData) => {
    // eslint-disable-next-line no-useless-catch
    try {
      await habitsAPI.checkIn(habitId, checkInData);
      loadDashboard();
    } catch (error) {
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Flame className="text-fire-500" size={32} />
              <h1 className="text-2xl font-bold text-gray-900">HabitForge</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Hi, {user?.name}!</span>
              <Button variant="secondary" onClick={logout}>
                <LogOut size={20} className="mr-2 inline" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl font-bold text-fire-500">
              {dashboard?.stats?.totalHabits || 0}
            </div>
            <div className="text-gray-600">Total Habits</div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl font-bold text-growth-500">
              {dashboard?.stats?.completedToday || 0}
            </div>
            <div className="text-gray-600">Completed Today</div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl font-bold text-blue-500">
              {dashboard?.user?.stats?.currentStreak || 0} 🔥
            </div>
            <div className="text-gray-600">Current Streak</div>
          </div>
        </div>

        {dashboard?.suggestions?.length > 0 && (
          <SuggestionsBanner
            suggestions={dashboard.suggestions}
            onApply={loadDashboard}
          />
        )}

        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Today's Habits</h2>
              <Button onClick={() => navigate('/onboarding')}>
                <Sparkles size={20} className="mr-2 inline" />
                New Habit
              </Button>
            </div>
          </div>

          <div className="p-6">
            {dashboard?.habits?.length === 0 ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-fire-100 rounded-full mb-4">
                  <Sparkles className="text-fire-500" size={40} />
                </div>
                <p className="text-gray-600 mb-2 text-lg">No habits yet</p>
                <p className="text-gray-500 mb-6">Let's create your first habit with a personalized plan</p>
                <Button onClick={() => navigate('/onboarding')}>
                  <Sparkles size={20} className="mr-2 inline" />
                  Create Your First Habit
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {dashboard?.habits?.map((habit) => (
                  <div
                    key={habit._id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">{habit.icon}</div>
                      <div>
                        <h3 className="font-semibold text-lg">{habit.title}</h3>
                        {habit.currentBehavior && (
                          <p className="text-sm text-gray-500">{habit.currentBehavior}</p>
                        )}
                        <p className="text-sm text-gray-600">
                          🔥 {habit.streak?.current || 0} day streak
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      {habit.checkedInToday ? (
                        <div className="flex items-center text-growth-500">
                          <CheckCircle size={32} />
                          <span className="ml-2 font-semibold">Done!</span>
                        </div>
                      ) : (
                        <Button
                          onClick={() => handleCheckInClick(habit)}
                          variant="outline"
                        >
                          <Circle size={20} className="mr-2 inline" />
                          Check In
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/habits')}
            className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition text-left"
          >
            <h3 className="font-semibold text-lg mb-2">View All Habits</h3>
            <p className="text-gray-600">Manage, edit, or archive your habits</p>
          </button>
          
          <button
            onClick={() => navigate('/stats')}
            className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition text-left"
          >
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="text-fire-500" size={24} />
              <h3 className="font-semibold text-lg">View Statistics</h3>
            </div>
            <p className="text-gray-600">See your progress and insights</p>
          </button>
        </div>
      </main>

      {checkInModal && (
        <CheckInModal
          habit={checkInModal}
          onClose={() => setCheckInModal(null)}
          onCheckIn={handleCheckIn}
        />
      )}
    </div>
  );
};
