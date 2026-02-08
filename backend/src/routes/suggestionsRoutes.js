import express from 'express';
import { getUserSuggestions, applysuggestion } from '../controllers/suggestionsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getUserSuggestions);
router.post('/apply', applysuggestion);

export default router;
