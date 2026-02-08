import { getSuggestionsForUser, applyDifficultyAdjustment } from '../services/habitAnalysis.js';

export const getUserSuggestions = async (req, res) => {
  try {
    const suggestions = await getSuggestionsForUser(req.user._id);
    
    res.json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const applysuggestion = async (req, res) => {
  try {
    const { habitId, adjustment } = req.body;
    
    const updatedHabit = await applyDifficultyAdjustment(habitId, adjustment);
    
    if (!updatedHabit) {
      return res.status(400).json({
        success: false,
        message: 'Could not apply adjustment'
      });
    }

    res.json({
      success: true,
      data: updatedHabit
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
