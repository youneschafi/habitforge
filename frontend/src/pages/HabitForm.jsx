import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { habitsAPI } from '../api/habits';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ArrowLeft } from 'lucide-react';

const categories = [
  { value: 'fitness', label: '🏃 Fitness', icon: '🏃' },
  { value: 'health', label: '🥗 Health', icon: '🥗' },
  { value: 'learning', label: '📚 Learning', icon: '📚' },
  { value: 'productivity', label: '💼 Productivity', icon: '💼' },
  { value: 'mindfulness', label: '🧘 Mindfulness', icon: '🧘' },
  { value: 'finance', label: '💰 Finance', icon: '💰' },
  { value: 'social', label: '👥 Social', icon: '👥' },
  { value: 'other', label: '⭐ Other', icon: '⭐' }
];

export const HabitForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'fitness',
    icon: '🏃',
    frequency: 'daily',
    reminderTime: '07:00',
    habitType: 'build',
    startingDifficulty: 'beginner'
  });

  useEffect(() => {
    if (id) {
      const loadHabit = async () => {
        try {
          const data = await habitsAPI.getHabit(id);
          setFormData(data.data);
        } catch (error) {
          alert('Error loading habit', error);
          navigate('/habits');
        }
      };
      loadHabit();
    }
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (id) {
        await habitsAPI.updateHabit(id, formData);
      } else {
        await habitsAPI.createHabit(formData);
      }
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving habit');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (name === 'category') {
      const cat = categories.find(c => c.value === value);
      if (cat) {
        setFormData({ ...formData, category: value, icon: cat.icon });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Button variant="secondary" onClick={() => navigate('/habits')} className="mb-6">
          <ArrowLeft size={20} className="mr-2 inline" />
          Back
        </Button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-6">
            {id ? 'Edit Habit' : 'Create New Habit'}
          </h1>

          <form onSubmit={handleSubmit}>
            <Input
              label="Habit Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Morning Run, Read 10 Pages"
              required
            />

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fire-500"
                rows="3"
                placeholder="Add details about your habit..."
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fire-500"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Frequency
              </label>
              <select
                name="frequency"
                value={formData.frequency}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fire-500"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="custom">Custom</option>
              </select>
            </div>

            <Input
              label="Reminder Time"
              type="time"
              name="reminderTime"
              value={formData.reminderTime}
              onChange={handleChange}
            />

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Starting Level
              </label>
              <select
                name="startingDifficulty"
                value={formData.startingDifficulty}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fire-500"
              >
                <option value="beginner">Beginner - Just starting out</option>
                <option value="intermediate">Intermediate - Some experience</option>
                <option value="advanced">Advanced - Already doing this</option>
              </select>
            </div>

            <div className="flex space-x-4 mt-8">
              <Button type="submit" loading={loading} fullWidth>
                {loading ? 'Saving...' : id ? 'Update Habit' : 'Create Habit'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/habits')}
                fullWidth
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};