import 'reflect-metadata';
import axios from 'axios';
import { HackerNewsService } from '../src/services/hackernews.service';
import { CacheService } from '../src/services/cache.service';
import { Story } from '../src/models/story.model';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

const mockStory = (overrides: Partial<Story> = {}): Story => ({
  id: 1,
  title: 'Test Story',
  url: 'https://example.com',
  by: 'testuser',
  score: 100,
  time: 1700000000,
  type: 'story',
  descendants: 10,
  ...overrides,
});

describe('HackerNewsService', () => {
  let service: HackerNewsService;
  let cacheService: CacheService;

  beforeEach(() => {
    jest.clearAllMocks();
    cacheService = new CacheService();
    cacheService.flush();

    mockedAxios.create = jest.fn().mockReturnValue({
      get: jest.fn(),
    });

    service = new HackerNewsService(cacheService);
  });

  describe('getNewestStoryIds', () => {
    it('should fetch story IDs from API when not cached', async () => {
      const mockIds = [1, 2, 3, 4, 5];
      const mockGet = jest.fn().mockResolvedValue({ data: mockIds });
      (mockedAxios.create as jest.Mock).mockReturnValue({ get: mockGet });

      service = new HackerNewsService(cacheService);
      const result = await service.getNewestStoryIds();

      expect(result).toEqual(mockIds);
      expect(mockGet).toHaveBeenCalledWith('/newstories.json');
    });

    it('should return cached story IDs without calling API', async () => {
      const mockIds = [10, 20, 30];
      cacheService.set('newest_story_ids', mockIds);

      const mockGet = jest.fn();
      (mockedAxios.create as jest.Mock).mockReturnValue({ get: mockGet });
      service = new HackerNewsService(cacheService);

      const result = await service.getNewestStoryIds();
      expect(result).toEqual(mockIds);
      expect(mockGet).not.toHaveBeenCalled();
    });
  });

  describe('getStoryById', () => {
    it('should fetch a story by ID', async () => {
      const story = mockStory({ id: 42 });
      const mockGet = jest.fn().mockResolvedValue({ data: story });
      (mockedAxios.create as jest.Mock).mockReturnValue({ get: mockGet });

      service = new HackerNewsService(cacheService);
      const result = await service.getStoryById(42);

      expect(result).toEqual(story);
      expect(mockGet).toHaveBeenCalledWith('/item/42.json');
    });

    it('should return cached story without API call', async () => {
      const story = mockStory({ id: 99 });
      cacheService.set('story_99', story);

      const mockGet = jest.fn();
      (mockedAxios.create as jest.Mock).mockReturnValue({ get: mockGet });
      service = new HackerNewsService(cacheService);

      const result = await service.getStoryById(99);
      expect(result).toEqual(story);
      expect(mockGet).not.toHaveBeenCalled();
    });

    it('should return null if story data is null', async () => {
      const mockGet = jest.fn().mockResolvedValue({ data: null });
      (mockedAxios.create as jest.Mock).mockReturnValue({ get: mockGet });
      service = new HackerNewsService(cacheService);

      const result = await service.getStoryById(0);
      expect(result).toBeNull();
    });
  });

  describe('getNewestStories', () => {
    it('should paginate results correctly', async () => {
      const ids = Array.from({ length: 50 }, (_, i) => i + 1);
      const stories = ids.map((id) => mockStory({ id }));

      const mockGet = jest.fn().mockImplementation((url: string) => {
        if (url === '/newstories.json') return Promise.resolve({ data: ids });
        const id = parseInt(url.split('/item/')[1].replace('.json', ''));
        return Promise.resolve({ data: stories.find((s) => s.id === id) || null });
      });
      (mockedAxios.create as jest.Mock).mockReturnValue({ get: mockGet });
      service = new HackerNewsService(cacheService);

      const result = await service.getNewestStories({ page: 1, limit: 25 });
      expect(result.data.length).toBeLessThanOrEqual(25);
      expect(result.page).toBe(1);
      expect(result.limit).toBe(25);
    });

    it('should filter stories by search term', async () => {
      const ids = [1, 2, 3];
      const stories: Story[] = [
        mockStory({ id: 1, title: 'Angular Tutorial' }),
        mockStory({ id: 2, title: 'React Hooks Guide' }),
        mockStory({ id: 3, title: 'Angular vs React' }),
      ];

      const mockGet = jest.fn().mockImplementation((url: string) => {
        if (url === '/newstories.json') return Promise.resolve({ data: ids });
        const id = parseInt(url.split('/item/')[1].replace('.json', ''));
        return Promise.resolve({ data: stories.find((s) => s.id === id) || null });
      });
      (mockedAxios.create as jest.Mock).mockReturnValue({ get: mockGet });
      service = new HackerNewsService(cacheService);

      const result = await service.getNewestStories({ page: 1, limit: 25, search: 'Angular' });
      expect(result.data.every((s) => s.title.toLowerCase().includes('angular'))).toBe(true);
    });

    it('should handle stories without URLs gracefully', async () => {
      const ids = [1, 2];
      const stories: Story[] = [
        mockStory({ id: 1, title: 'Ask HN: Story without URL', url: undefined }),
        mockStory({ id: 2, title: 'Normal Story', url: 'https://example.com' }),
      ];

      const mockGet = jest.fn().mockImplementation((url: string) => {
        if (url === '/newstories.json') return Promise.resolve({ data: ids });
        const id = parseInt(url.split('/item/')[1].replace('.json', ''));
        return Promise.resolve({ data: stories.find((s) => s.id === id) || null });
      });
      (mockedAxios.create as jest.Mock).mockReturnValue({ get: mockGet });
      service = new HackerNewsService(cacheService);

      const result = await service.getNewestStories({ page: 1, limit: 25 });
      expect(result.data.length).toBe(2);
      expect(result.data.some((s) => !s.url)).toBe(true);
    });
  });
});
