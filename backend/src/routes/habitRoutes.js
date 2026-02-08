import express from 'express';
import { 
  getHabits, 
  getHabit, 
  createHabit, 
  updateHabit, 
  deleteHabit,
  checkInHabit,
  getHabitStats as getBasicHabitStats
} from '../controllers/habitController.js';
import { getHabitStats, getAllStats } from '../controllers/statsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/').get(getHabits).post(createHabit);
router.route('/stats/all').get(getAllStats);
router.route('/:id').get(getHabit).put(updateHabit).delete(deleteHabit);
router.post('/:id/checkin', checkInHabit);
router.get('/:id/stats', getHabitStats);

export default router;
