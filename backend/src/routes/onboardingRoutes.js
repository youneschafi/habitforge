import express from 'express';
import { getCategories, getTemplates, createFromTemplate } from '../controllers/onboardingController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/categories', getCategories);
router.get('/templates', getTemplates);
router.post('/create', createFromTemplate);

export default router;