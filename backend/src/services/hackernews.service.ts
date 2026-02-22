import { injectable, inject } from 'tsyringe';
import axios, { AxiosInstance } from 'axios';
import { Story, PaginatedResponse, StoriesQueryParams } from '../models/story.model';
import { CacheService } from './cache.service';
import { config } from '../config';

const CACHE_KEYS = {
  STORY_IDS: 'newest_story_ids',
  STORY_PREFIX: 'story_',
};

@injectable()
export class HackerNewsService {
  private readonly httpClient: AxiosInstance;

  constructor(@inject(CacheService) private readonly cacheService: CacheService) {
    this.httpClient = axios.create({
      baseURL: config.hnApiBaseUrl,
      timeout: 10000,
    });
  }

  async getNewestStoryIds(): Promise<number[]> {
    const cached = this.cacheService.get<number[]>(CACHE_KEYS.STORY_IDS);
    if (cached) {
      return cached;
    }

    const { data } = await this.httpClient.get<number[]>('/newstories.json');
    this.cacheService.set(CACHE_KEYS.STORY_IDS, data);
    return data;
  }

  async getStoryById(id: number): Promise<Story | null> {
    const cacheKey = `${CACHE_KEYS.STORY_PREFIX}${id}`;
    const cached = this.cacheService.get<Story>(cacheKey);
    if (cached) {
      return cached;
    }

    const { data } = await this.httpClient.get<Story>(`/item/${id}.json`);
    if (!data) return null;

    this.cacheService.set(cacheKey, data);
    return data;
  }

  async getStoriesBatch(ids: number[]): Promise<Story[]> {
    const stories = await Promise.allSettled(
      ids.map((id) => this.getStoryById(id))
    );

    return stories
      .filter(
        (result): result is PromiseFulfilledResult<Story> =>
          result.status === 'fulfilled' && result.value !== null
      )
      .map((result) => result.value);
  }

  async getNewestStories(params: StoriesQueryParams): Promise<PaginatedResponse<Story>> {
    const { page = 1, limit = 25, search = '' } = params;

    const allIds = await this.getNewestStoryIds();

    // Always fetch a large pool so we can compute accurate total & totalPages.
    // 500 is a good balance: fast enough, covers many pages.
    const POOL_SIZE = 500;
    const idsToFetch = allIds.slice(0, Math.min(allIds.length, POOL_SIZE));

    const stories = await this.getStoriesBatch(idsToFetch);

    // Keep only valid stories
    let filteredStories = stories.filter((s) => s && s.title && s.type === 'story');

    // Apply search filter
    if (search.trim()) {
      const lowerSearch = search.toLowerCase();
      filteredStories = filteredStories.filter(
        (s) =>
          s.title.toLowerCase().includes(lowerSearch) ||
          (s.by && s.by.toLowerCase().includes(lowerSearch))
      );
    }

    const total = filteredStories.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const paginatedStories = filteredStories.slice(startIndex, startIndex + limit);

    return {
      data: paginatedStories,
      total,
      page,
      limit,
      totalPages,
    };
  }
}
