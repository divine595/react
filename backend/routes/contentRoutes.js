import express from 'express';
import { createContent, getAllContents, getContentById, updateContent, deleteContent } from '../controllers/contentController.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authMiddleware, createContent);
router.get('/', getAllContents);
router.get('/:id', getContentById);
router.put('/:id', authMiddleware, updateContent);
router.delete('/:id', authMiddleware, adminMiddleware, deleteContent);

export default router;
