import { injectable, inject } from 'tsyringe';
import { Request, Response } from 'express';
import { HackerNewsService } from '../services/hackernews.service';

@injectable()
export class StoriesController {
  constructor(
    @inject(HackerNewsService) private readonly hackerNewsService: HackerNewsService
  ) {}

  getNewestStories = async (req: Request, res: Response): Promise<void> => {
    try {
      const page = Math.max(1, parseInt(req.query.page as string) || 1);
      const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || 25));
      const search = (req.query.search as string) || '';

      const result = await this.hackerNewsService.getNewestStories({ page, limit, search });
      res.json(result);
    } catch (error) {
      console.error('Error fetching stories:', error);
      res.status(500).json({ error: 'Failed to fetch stories. Please try again.' });
    }
  };

  getStoryById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid story ID' });
        return;
      }

      const story = await this.hackerNewsService.getStoryById(id);
      if (!story) {
        res.status(404).json({ error: 'Story not found' });
        return;
      }

      res.json(story);
    } catch (error) {
      console.error('Error fetching story:', error);
      res.status(500).json({ error: 'Failed to fetch story. Please try again.' });
    }
  };
}
