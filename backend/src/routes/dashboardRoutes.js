import express from 'express';
import { getDashboard, getOverallStats } from '../controllers/dashboardController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/today', getDashboard);
router.get('/stats', getOverallStats);

export default router;