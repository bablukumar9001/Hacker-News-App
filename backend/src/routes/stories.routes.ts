import { Router } from 'express';
import { container } from 'tsyringe';
import { StoriesController } from '../controllers/stories.controller';

const router = Router();
const storiesController = container.resolve(StoriesController);

/**
 * GET /api/stories
 * Query params: page, limit, search
 */
router.get('/', storiesController.getNewestStories);

/**
 * GET /api/stories/:id
 */
router.get('/:id', storiesController.getStoryById);

export default router;
