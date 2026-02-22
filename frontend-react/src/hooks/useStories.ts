import { useState, useEffect, useCallback, useRef } from 'react';
import { Story, PaginatedResponse } from '../types';
import { storiesApi } from '../services/api';

interface UseStoriesReturn {
  stories: Story[];
  loading: boolean;
  error: string | null;
  total: number;
  totalPages: number;
  currentPage: number;
  setPage: (page: number) => void;
  search: string;
  setSearch: (search: string) => void;
  refresh: () => void;
}

export const useStories = (limit = 25): UseStoriesReturn => {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearchValue] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  // Ref holds the debounced search value used by the fetch effect
  const debouncedSearch = useRef('');
  const debounceTimer = useRef<ReturnType<typeof setTimeout>>();

  // Single unified fetch effect — triggered by page, refreshKey, or limit changes
  useEffect(() => {
    const controller = new AbortController();

    const doFetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const result: PaginatedResponse<Story> = await storiesApi.getNewestStories({
          page: currentPage,
          limit,
          search: debouncedSearch.current,
        });
        if (!controller.signal.aborted) {
          setStories(result.data);
          setTotal(result.total);
          setTotalPages(result.totalPages);
          setLoading(false);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Failed to fetch stories');
          setLoading(false);
        }
      }
    };

    doFetch();
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, refreshKey, limit]);

  // Debounce search changes — when the debounce fires, update the ref and trigger refetch
  const setSearch = useCallback((value: string) => {
    setSearchValue(value);
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      debouncedSearch.current = value;
      setCurrentPage(1);
      setRefreshKey((k) => k + 1);
    }, 400);
  }, []);

  const setPage = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const refresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  return {
    stories,
    loading,
    error,
    total,
    totalPages,
    currentPage,
    setPage,
    search,
    setSearch,
    refresh,
  };
};
