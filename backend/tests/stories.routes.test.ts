import 'reflect-metadata';
import request from 'supertest';
import { container } from 'tsyringe';
import app from '../src/app';
import { HackerNewsService } from '../src/services/hackernews.service';
import { Story, PaginatedResponse } from '../src/models/story.model';

const mockStory = (overrides: Partial<Story> = {}): Story => ({
  id: 1,
  title: 'Test Story',
  url: 'https://example.com',
  by: 'testuser',
  score: 100,
  time: 1700000000,
  type: 'story',
  descendants: 5,
  ...overrides,
});

const mockPaginatedResponse = (stories: Story[]): PaginatedResponse<Story> => ({
  data: stories,
  total: stories.length,
  page: 1,
  limit: 25,
  totalPages: 1,
});

describe('Stories API', () => {
  let mockHackerNewsService: jest.Mocked<HackerNewsService>;

  beforeEach(() => {
    mockHackerNewsService = {
      getNewestStories: jest.fn(),
      getStoryById: jest.fn(),
      getNewestStoryIds: jest.fn(),
      getStoriesBatch: jest.fn(),
    } as unknown as jest.Mocked<HackerNewsService>;

    container.registerInstance(HackerNewsService, mockHackerNewsService);
  });

  afterEach(() => {
    container.clearInstances();
  });

  describe('GET /health', () => {
    it('should return 200 with status ok', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
    });
  });

  describe('GET /api/stories', () => {
    it('should return paginated stories', async () => {
      const stories = [mockStory({ id: 1 }), mockStory({ id: 2 })];
      mockHackerNewsService.getNewestStories.mockResolvedValue(mockPaginatedResponse(stories));

      const res = await request(app).get('/api/stories');
      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(2);
      expect(res.body.page).toBe(1);
    });

    it('should pass page and limit query params', async () => {
      mockHackerNewsService.getNewestStories.mockResolvedValue(mockPaginatedResponse([]));

      await request(app).get('/api/stories?page=2&limit=10');
      expect(mockHackerNewsService.getNewestStories).toHaveBeenCalledWith(
        expect.objectContaining({ page: 2, limit: 10 })
      );
    });

    it('should pass search query param', async () => {
      mockHackerNewsService.getNewestStories.mockResolvedValue(mockPaginatedResponse([]));

      await request(app).get('/api/stories?search=angular');
      expect(mockHackerNewsService.getNewestStories).toHaveBeenCalledWith(
        expect.objectContaining({ search: 'angular' })
      );
    });

    it('should return 500 on service error', async () => {
      mockHackerNewsService.getNewestStories.mockRejectedValue(new Error('API failure'));

      const res = await request(app).get('/api/stories');
      expect(res.status).toBe(500);
      expect(res.body.error).toBeDefined();
    });

    it('should cap limit at 100', async () => {
      mockHackerNewsService.getNewestStories.mockResolvedValue(mockPaginatedResponse([]));

      await request(app).get('/api/stories?limit=999');
      expect(mockHackerNewsService.getNewestStories).toHaveBeenCalledWith(
        expect.objectContaining({ limit: 100 })
      );
    });
  });

  describe('GET /api/stories/:id', () => {
    it('should return a story by id', async () => {
      const story = mockStory({ id: 42 });
      mockHackerNewsService.getStoryById.mockResolvedValue(story);

      const res = await request(app).get('/api/stories/42');
      expect(res.status).toBe(200);
      expect(res.body.id).toBe(42);
    });

    it('should return 404 if story not found', async () => {
      mockHackerNewsService.getStoryById.mockResolvedValue(null);

      const res = await request(app).get('/api/stories/99999');
      expect(res.status).toBe(404);
    });

    it('should return 400 for invalid ID', async () => {
      const res = await request(app).get('/api/stories/invalid');
      expect(res.status).toBe(400);
    });
  });
});
