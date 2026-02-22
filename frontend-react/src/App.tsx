import React from 'react';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import StoryList from './components/StoryList/StoryList';
import Pagination from './components/Pagination/Pagination';
import { useStories } from './hooks/useStories';

const LIMIT = 25;

const App: React.FC = () => {
  const {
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
  } = useStories(LIMIT);

  return (
    <div className="min-h-screen bg-[#f6f6ef]">
      <Header />
      <main className="px-4 py-6 pb-16">
        <div className="max-w-4xl mx-auto">

          {/* Toolbar */}
          <div className="flex gap-3 mb-5">
            <div className="flex-1">
              <SearchBar value={search} onChange={setSearch} />
            </div>
            <button
              onClick={refresh}
              disabled={loading}
              aria-label="Refresh stories"
              className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 font-medium shadow-sm hover:border-orange-400 hover:text-orange-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span className={loading ? 'animate-spin inline-block' : ''}>↺</span>
              Refresh
            </button>
          </div>

          <StoryList
            stories={stories}
            loading={loading}
            error={error}
            currentPage={currentPage}
            limit={LIMIT}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
            total={total}
            limit={LIMIT}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
