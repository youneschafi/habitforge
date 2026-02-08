import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { onboardingAPI } from '../api/onboarding';
import { Button } from '../components/ui/Button';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [categories, setCategories] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [selection, setSelection] = useState({
    category: null,
    level: null,
    template: null,
    reminderTime: '07:00'
  });
  const navigate = useNavigate();

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (selection.category && selection.level) {
      loadTemplates();
    }
  }, [selection.category, selection.level]);

  const loadCategories = async () => {
    const data = await onboardingAPI.getCategories();
    setCategories(data.data);
  };

  const loadTemplates = async () => {
    const data = await onboardingAPI.getTemplates(selection.category, selection.level);
    setTemplates(data.data);
  };

  const handleCreateHabit = async () => {
    try {
      await onboardingAPI.createFromTemplate({
        category: selection.category,
        level: selection.level,
        templateId: selection.template.id,
        customizations: {
          reminderTime: selection.reminderTime
        }
      });
      navigate('/dashboard');
    } catch {
      alert('Error creating habit');
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">What do you want to work on?</h2>
        <p className="text-gray-600">Choose a category to get started</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setSelection({ ...selection, category: cat.id });
              setStep(2);
            }}
            className="p-6 border-2 rounded-lg text-left hover:border-fire-500 hover:bg-fire-50 transition"
          >
            <div className="text-4xl mb-3">{cat.icon}</div>
            <h3 className="font-bold text-lg mb-1">{cat.name}</h3>
            <p className="text-sm text-gray-600">{cat.description}</p>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <button onClick={() => setStep(1)} className="text-gray-600 hover:text-gray-900 flex items-center">
        <ArrowLeft size={20} className="mr-2" /> Back
      </button>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">What's your level?</h2>
        <p className="text-gray-600">Be honest - this helps us create the right plan for you</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {['beginner', 'intermediate', 'advanced'].map((level) => (
          <button
            key={level}
            onClick={() => {
              setSelection({ ...selection, level });
              setStep(3);
            }}
            className="p-6 border-2 rounded-lg hover:border-fire-500 hover:bg-fire-50 transition"
          >
            <h3 className="font-bold text-lg mb-2 capitalize">{level}</h3>
            <p className="text-sm text-gray-600">
              {level === 'beginner' && 'Just starting out'}
              {level === 'intermediate' && 'Some experience'}
              {level === 'advanced' && 'Already doing this regularly'}
            </p>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <button onClick={() => setStep(2)} className="text-gray-600 hover:text-gray-900 flex items-center">
        <ArrowLeft size={20} className="mr-2" /> Back
      </button>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Choose your plan</h2>
        <p className="text-gray-600">We'll start you at the right level and help you progress</p>
      </div>

      <div className="space-y-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => {
              setSelection({ ...selection, template });
              setStep(4);
            }}
            className="w-full p-6 border-2 rounded-lg text-left hover:border-fire-500 hover:bg-fire-50 transition"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="text-4xl">{template.icon}</div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{template.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                  <div className="text-sm text-gray-500">
                    <div className="font-semibold mb-1">Starting plan:</div>
                    <div>{template.plan[0].behavior} - {template.plan[0].target}x per week</div>
                  </div>
                </div>
              </div>
              <ArrowRight className="text-gray-400" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <button onClick={() => setStep(3)} className="text-gray-600 hover:text-gray-900 flex items-center">
        <ArrowLeft size={20} className="mr-2" /> Back
      </button>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Final touches</h2>
        <p className="text-gray-600">When should we remind you?</p>
      </div>

      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
        <div className="mb-6">
          <h3 className="font-bold text-xl mb-2">{selection.template?.title}</h3>
          <p className="text-gray-600">{selection.template?.description}</p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">Reminder Time</label>
          <input
            type="time"
            value={selection.reminderTime}
            onChange={(e) => setSelection({ ...selection, reminderTime: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>

        <Button onClick={handleCreateHabit} fullWidth>
          Create My Habit Plan
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}
      </div>
    </div>
  );
};