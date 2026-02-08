import { useState } from 'react';
import { suggestionsAPI } from '../api/suggestions';
import { Button } from './ui/Button';
import { TrendingUp, TrendingDown, X, Lightbulb } from 'lucide-react';

export const SuggestionsBanner = ({ suggestions, onApply }) => {
  const [dismissed, setDismissed] = useState(new Set());
  const [loading, setLoading] = useState(null);

  const handleApply = async (habitId, adjustment) => {
    setLoading(habitId);
    try {
      await suggestionsAPI.applySuggestion(habitId, adjustment);
      onApply();
    } catch {
      alert('Error applying suggestion');
    } finally {
      setLoading(null);
    }
  };

  const handleDismiss = (habitId) => {
    setDismissed(new Set([...dismissed, habitId]));
  };

  const visibleSuggestions = suggestions.filter(s => !dismissed.has(s.habitId));

  if (visibleSuggestions.length === 0) return null;

  return (
    <div className="space-y-3 mb-6">
      {visibleSuggestions.map((suggestion) => (
        <div
          key={suggestion.habitId}
          className={`p-4 rounded-lg border-2 ${
            suggestion.suggestion === 'level_up'
              ? 'bg-growth-50 border-growth-200'
              : 'bg-fire-50 border-fire-200'
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3 flex-1">
              <div className={`mt-1 ${
                suggestion.suggestion === 'level_up' ? 'text-growth-600' : 'text-fire-600'
              }`}>
                {suggestion.suggestion === 'level_up' ? (
                  <TrendingUp size={24} />
                ) : (
                  <Lightbulb size={24} />
                )}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">
                  {suggestion.habit.icon} {suggestion.habit.title}
                </h4>
                {suggestion.suggestion === 'level_up' ? (
                  <p className="text-sm text-gray-700 mb-3">
                    You're crushing this! You've maintained {suggestion.data.completionRate}% completion.
                    Ready to level up?
                  </p>
                ) : (
                  <p className="text-sm text-gray-700 mb-3">
                    This seems challenging ({suggestion.reason}). No problem - let's adjust to something
                    more manageable.
                  </p>
                )}
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleApply(suggestion.habitId, suggestion.suggestion)}
                    loading={loading === suggestion.habitId}
                    variant={suggestion.suggestion === 'level_up' ? 'primary' : 'secondary'}
                    className="text-sm py-2 px-4"
                  >
                    {loading === suggestion.habitId ? (
                      'Applying...'
                    ) : suggestion.suggestion === 'level_up' ? (
                      <>
                        <TrendingUp size={16} className="mr-1 inline" />
                        Level Up
                      </>
                    ) : (
                      <>
                        <TrendingDown size={16} className="mr-1 inline" />
                        Make Easier
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={() => handleDismiss(suggestion.habitId)}
                    variant="outline"
                    className="text-sm py-2 px-4"
                  >
                    Keep Current
                  </Button>
                </div>
              </div>
            </div>
            <button
              onClick={() => handleDismiss(suggestion.habitId)}
              className="text-gray-400 hover:text-gray-600 ml-2"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};