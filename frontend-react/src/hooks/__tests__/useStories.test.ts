import { renderHook, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useStories } from '../useStories';
import * as api from '../../services/api';
import { PaginatedResponse, Story } from '../../types';

vi.mock('../../services/api');

const mockStory = (id: number): Story => ({
  id,
  title: `Story ${id}`,
  url: `https://example.com/${id}`,
  by: 'user',
  score: 50,
  time: 1700000000,
  type: 'story',
  descendants: 5,
});

const mockResponse = (stories: Story[]): PaginatedResponse<Story> => ({
  data: stories,
  total: stories.length,
  page: 1,
  limit: 25,
  totalPages: 1,
});

describe('useStories', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('fetches stories on mount', async () => {
    const stories = [mockStory(1), mockStory(2)];
    vi.spyOn(api.storiesApi, 'getNewestStories').mockResolvedValue(mockResponse(stories));

    const { result } = renderHook(() => useStories(25));

    await act(async () => {
      vi.runAllTimers();
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.stories).toHaveLength(2);
    });
  });

  it('sets error state on API failure', async () => {
    vi.spyOn(api.storiesApi, 'getNewestStories').mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useStories(25));

    await act(async () => {
      vi.runAllTimers();
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBe('Network error');
    });
  });

  it('updates search and resets page to 1', async () => {
    vi.spyOn(api.storiesApi, 'getNewestStories').mockResolvedValue(mockResponse([]));

    const { result } = renderHook(() => useStories(25));

    act(() => {
      result.current.setSearch('angular');
    });

    await act(async () => {
      vi.runAllTimers();
    });

    await waitFor(() => {
      expect(api.storiesApi.getNewestStories).toHaveBeenCalledWith(
        expect.objectContaining({ search: 'angular', page: 1 })
      );
    });
  });

  it('changes page when setPage is called', async () => {
    vi.spyOn(api.storiesApi, 'getNewestStories').mockResolvedValue({
      ...mockResponse([]),
      totalPages: 5,
    });

    const { result } = renderHook(() => useStories(25));

    await act(async () => {
      vi.runAllTimers();
    });

    act(() => {
      result.current.setPage(3);
    });

    await waitFor(() => {
      expect(api.storiesApi.getNewestStories).toHaveBeenCalledWith(
        expect.objectContaining({ page: 3 })
      );
    });
  });
});
