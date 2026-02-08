export const habitTemplates = {
  fitness: {
    beginner: [
      {
        id: 'walk-beginner',
        title: 'Start Walking',
        description: 'Build the habit of daily movement',
        icon: '🚶',
        plan: [
          { week: 1, behavior: '10 min walk', target: 3, difficulty: 1 },
          { week: 2, behavior: '10 min walk', target: 4, difficulty: 1 },
          { week: 3, behavior: '15 min walk', target: 4, difficulty: 2 },
          { week: 5, behavior: '20 min walk', target: 5, difficulty: 2 },
          { week: 7, behavior: '20 min walk/jog', target: 5, difficulty: 3 }
        ]
      },
      {
        id: 'pushups-beginner',
        title: 'Build Strength',
        description: 'Start with modified pushups',
        icon: '💪',
        plan: [
          { week: 1, behavior: '5 wall pushups', target: 3, difficulty: 1 },
          { week: 2, behavior: '10 wall pushups', target: 4, difficulty: 1 },
          { week: 3, behavior: '5 knee pushups', target: 4, difficulty: 2 },
          { week: 5, behavior: '10 knee pushups', target: 4, difficulty: 2 },
          { week: 7, behavior: '5 regular pushups', target: 3, difficulty: 3 }
        ]
      }
    ],
    intermediate: [
      {
        id: 'run-intermediate',
        title: 'Build Running Habit',
        description: 'Go from walking to running',
        icon: '🏃',
        plan: [
          { week: 1, behavior: '20 min run/walk', target: 3, difficulty: 2 },
          { week: 2, behavior: '25 min run/walk', target: 3, difficulty: 2 },
          { week: 4, behavior: '30 min mostly running', target: 3, difficulty: 3 },
          { week: 6, behavior: '30 min running', target: 4, difficulty: 3 }
        ]
      }
    ],
    advanced: [
      {
        id: 'workout-advanced',
        title: 'Consistent Training',
        description: 'Maintain your fitness routine',
        icon: '🏋️',
        plan: [
          { week: 1, behavior: '45 min workout', target: 4, difficulty: 3 }
        ]
      }
    ]
  },
  
  learning: {
    beginner: [
      {
        id: 'read-beginner',
        title: 'Start Reading',
        description: 'Build a daily reading habit',
        icon: '📚',
        plan: [
          { week: 1, behavior: '5 min reading', target: 5, difficulty: 1 },
          { week: 2, behavior: '10 min reading', target: 5, difficulty: 1 },
          { week: 4, behavior: '15 min reading', target: 6, difficulty: 2 },
          { week: 8, behavior: '20 min reading', target: 6, difficulty: 2 }
        ]
      }
    ],
    intermediate: [
      {
        id: 'read-intermediate',
        title: 'Read Consistently',
        description: 'Finish 1 book per month',
        icon: '📖',
        plan: [
          { week: 1, behavior: '20 min reading', target: 6, difficulty: 2 },
          { week: 4, behavior: '30 min reading', target: 6, difficulty: 2 }
        ]
      }
    ]
  },

  mindfulness: {
    beginner: [
      {
        id: 'meditate-beginner',
        title: 'Start Meditating',
        description: 'Build a meditation practice',
        icon: '🧘',
        plan: [
          { week: 1, behavior: '2 min meditation', target: 4, difficulty: 1 },
          { week: 2, behavior: '5 min meditation', target: 5, difficulty: 1 },
          { week: 4, behavior: '10 min meditation', target: 6, difficulty: 2 }
        ]
      }
    ]
  },

  breaking: {
    smoking: [
      {
        id: 'quit-smoking-heavy',
        title: 'Quit Smoking (Heavy Smoker)',
        description: 'Gradual reduction approach',
        icon: '🚭',
        habitType: 'break',
        plan: [
          { week: 1, behavior: 'Track current amount', maxDaily: 20, difficulty: 1 },
          { week: 2, behavior: 'Reduce by 25%', maxDaily: 15, difficulty: 2 },
          { week: 3, behavior: 'Reduce by 50%', maxDaily: 10, difficulty: 2 },
          { week: 5, behavior: 'Reduce to 5/day', maxDaily: 5, difficulty: 3 },
          { week: 7, behavior: 'Quit completely', maxDaily: 0, difficulty: 4 }
        ],
        replacements: [
          'Take a 5-minute walk',
          'Drink a glass of water',
          'Do 10 deep breaths',
          'Chew gum',
          'Call a friend'
        ]
      }
    ]
  }
};

export const getTemplatesByCategory = (category, level) => {
  return habitTemplates[category]?.[level] || [];
};

export const getTemplate = (category, level, id) => {
  const templates = getTemplatesByCategory(category, level);
  return templates.find(t => t.id === id);
};