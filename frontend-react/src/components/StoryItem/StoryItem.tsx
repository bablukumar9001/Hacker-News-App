import React from 'react';
import { Story } from '../../types';

interface StoryItemProps {
  story: Story;
  rank: number;
}

const formatTime = (timestamp: number): string => {
  const seconds = Math.floor(Date.now() / 1000 - timestamp);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

const getHostname = (url: string): string => {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return '';
  }
};

const StoryItem: React.FC<StoryItemProps> = ({ story, rank }) => {
  const hnCommentsUrl = `https://news.ycombinator.com/item?id=${story.id}`;

  return (
    <article className="flex gap-3 px-4 py-3.5 bg-white border-b border-gray-100 last:border-b-0 hover:bg-orange-50/30 transition-colors">
      <span className="flex-shrink-0 w-7 text-right text-gray-400 text-sm font-medium pt-0.5">
        {rank}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-baseline gap-1.5 mb-1">
          <a
            href={story.url || hnCommentsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-semibold text-gray-900 hover:text-orange-500 visited:text-gray-500 transition-colors leading-snug break-words"
          >
            {story.title}
          </a>
          {story.url ? (
            <span className="text-xs text-gray-400 shrink-0">({getHostname(story.url)})</span>
          ) : (
            <span className="text-[11px] text-white bg-orange-500 rounded px-1.5 py-0.5 shrink-0">
              self
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
          <span className="text-orange-500 font-semibold">▲ {story.score} pts</span>
          <span>
            by <strong className="text-gray-600 font-medium">{story.by}</strong>
          </span>
          <span>{formatTime(story.time)}</span>
          <a
            href={hnCommentsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-orange-500 transition-colors"
          >
            💬 {story.descendants ?? 0} comments
          </a>
        </div>
      </div>
    </article>
  );
};

export default StoryItem;
