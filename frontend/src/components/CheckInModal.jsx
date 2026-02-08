import { useState } from 'react';
import { Button } from './ui/Button';
import { X, Smile, Meh, Frown } from 'lucide-react';

export const CheckInModal = ({ habit, onClose, onCheckIn }) => {
  const [mood, setMood] = useState('okay');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await onCheckIn(habit._id, { 
        completed: true, 
        mood, 
        notes: notes.trim() || undefined 
      });
      onClose();
    } catch (error) {
      alert('Error checking in');
    } finally {
      setLoading(false);
    }
  };

  const moods = [
    { value: 'easy', label: 'Easy', icon: Smile, color: 'text-growth-500', bg: 'bg-growth-100' },
    { value: 'okay', label: 'Okay', icon: Meh, color: 'text-blue-500', bg: 'bg-blue-100' },
    { value: 'hard', label: 'Hard', icon: Frown, color: 'text-fire-500', bg: 'bg-fire-100' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Check In</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{habit.icon}</span>
            <div>
              <h3 className="font-semibold text-lg">{habit.title}</h3>
              {habit.currentBehavior && (
                <p className="text-sm text-gray-600">{habit.currentBehavior}</p>
              )}
            </div>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold mb-3">How was it?</label>
          <div className="grid grid-cols-3 gap-3">
            {moods.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.value}
                  onClick={() => setMood(m.value)}
                  className={`p-4 border-2 rounded-lg transition ${
                    mood === m.value
                      ? `border-current ${m.color} ${m.bg}`
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon 
                    className={`mx-auto mb-2 ${mood === m.value ? m.color : 'text-gray-400'}`} 
                    size={32} 
                  />
                  <div className={`text-sm font-semibold ${mood === m.value ? m.color : 'text-gray-600'}`}>
                    {m.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">
            Notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="How did it go? Any insights?"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-fire-500"
            rows="3"
          />
        </div>

        <div className="flex gap-3">
          <Button onClick={handleSubmit} loading={loading} fullWidth>
            {loading ? 'Checking in...' : 'Complete Check-in'}
          </Button>
          <Button onClick={onClose} variant="secondary" fullWidth>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};
