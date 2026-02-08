import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { habitsAPI } from '../api/habits';
import { Button } from '../components/ui/Button';
import { ArrowLeft, Plus, Trash2, Edit } from 'lucide-react';

export const Habits = () => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const data = await habitsAPI.getHabits({ status: 'all' });
      setHabits(data.data);
    } catch (error) {
      console.error('Error loading habits:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this habit?')) return;
    
    try {
      await habitsAPI.deleteHabit(id);
      loadHabits();
    } catch (error) {
      alert('Error deleting habit',error);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <Button variant="secondary" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={20} className="mr-2 inline" />
            Back to Dashboard
          </Button>
          
          <Button onClick={() => navigate('/habits/new')}>
            <Plus size={20} className="mr-2 inline" />
            New Habit
          </Button>
        </div>

        <h1 className="text-3xl font-bold mb-8">All Habits</h1>

        {habits.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600 mb-4">No habits yet</p>
            <Button onClick={() => navigate('/habits/new')}>Create Your First Habit</Button>
          </div>
        ) : (
          <div className="grid gap-4">
            {habits.map((habit) => (
              <div
                key={habit._id}
                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="text-4xl">{habit.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold">{habit.title}</h3>
                      {habit.description && (
                        <p className="text-gray-600 mt-1">{habit.description}</p>
                      )}
                      <div className="mt-3 flex items-center space-x-4 text-sm text-gray-500">
                        <span className="bg-fire-100 text-fire-700 px-3 py-1 rounded-full">
                          {habit.category}
                        </span>
                        <span>🔥 {habit.streak?.current || 0} day streak</span>
                        <span>✓ {habit.totalCompletions || 0} completions</span>
                        <span
                          className={`px-3 py-1 rounded-full ${
                            habit.status === 'active'
                              ? 'bg-growth-100 text-growth-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {habit.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => navigate(`/habits/edit/${habit._id}`)}
                      className="p-2 text-gray-600 hover:text-fire-500 transition"
                    >
                      <Edit size={20} />
                    </button>
                    <button
                      onClick={() => handleDelete(habit._id)}
                      className="p-2 text-gray-600 hover:text-red-500 transition"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};