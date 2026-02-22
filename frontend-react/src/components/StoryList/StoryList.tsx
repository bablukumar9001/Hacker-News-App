import React from 'react';
import { Story } from '../../types';
import StoryItem from '../StoryItem/StoryItem';

interface StoryListProps {
  stories: Story[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  limit: number;
}

const SkeletonItem: React.FC = () => (
  <div className="flex gap-3 px-4 py-3.5 border-b border-gray-100 animate-pulse">
    <div className="w-7 h-4 bg-gray-200 rounded mt-0.5 shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="h-4 bg-gray-200 rounded w-3/4" />
      <div className="h-3 bg-gray-200 rounded w-2/5" />
    </div>
  </div>
);

const StoryList: React.FC<StoryListProps> = ({
  stories,
  loading,
  error,
  currentPage,
  limit,
}) => {
  const startRank = (currentPage - 1) * limit + 1;

  if (error) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm text-center py-16 px-6">
        <p className="text-4xl mb-3">⚠️</p>
        <p className="text-base font-semibold text-gray-800 mb-1">{error}</p>
        <p className="text-sm text-gray-400">Please check your connection and try again.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {Array.from({ length: 10 }, (_, i) => <SkeletonItem key={i} />)}
      </div>
    );
  }

  if (stories.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm text-center py-16 px-6">
        <p className="text-4xl mb-3">🔍</p>
        <p className="text-base font-semibold text-gray-800 mb-1">No stories found</p>
        <p className="text-sm text-gray-400">Try adjusting your search term.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden" role="list" aria-label="Hacker News stories">
      {stories.map((story, index) => (
        <StoryItem key={story.id} story={story} rank={startRank + index} />
      ))}
    </div>
  );
};

export default StoryList;
