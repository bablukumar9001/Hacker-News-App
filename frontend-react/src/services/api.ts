import { PaginatedResponse, Story } from '../types';

const BASE_URL = '/api';

export interface FetchStoriesParams {
  page?: number;
  limit?: number;
  search?: string;
}

export const storiesApi = {
  getNewestStories: async (params: FetchStoriesParams = {}): Promise<PaginatedResponse<Story>> => {
    const { page = 1, limit = 25, search = '' } = params;
    const query = new URLSearchParams({
      page: String(page),
      limit: String(limit),
      ...(search ? { search } : {}),
    });

    const response = await fetch(`${BASE_URL}/stories?${query}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch stories: ${response.statusText}`);
    }
    return response.json();
  },
};
