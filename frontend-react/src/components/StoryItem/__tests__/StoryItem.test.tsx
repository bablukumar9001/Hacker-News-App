import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import StoryItem from '../StoryItem';
import { Story } from '../../../types';

const mockStory: Story = {
  id: 1,
  title: 'Test Story Title',
  url: 'https://example.com/article',
  by: 'testuser',
  score: 200,
  time: Math.floor(Date.now() / 1000) - 3600, // 1 hour ago
  descendants: 42,
  type: 'story',
};

describe('StoryItem', () => {
  it('renders the story title', () => {
    render(<StoryItem story={mockStory} rank={1} />);
    expect(screen.getByText('Test Story Title')).toBeInTheDocument();
  });

  it('renders the story rank', () => {
    render(<StoryItem story={mockStory} rank={7} />);
    expect(screen.getByText('7')).toBeInTheDocument();
  });

  it('renders a link to the story URL when url exists', () => {
    render(<StoryItem story={mockStory} rank={1} />);
    const titleLink = screen.getByText('Test Story Title').closest('a');
    expect(titleLink).toHaveAttribute('href', 'https://example.com/article');
  });

  it('links to HN comments page when url is missing', () => {
    const storyWithoutUrl: Story = { ...mockStory, url: undefined };
    render(<StoryItem story={storyWithoutUrl} rank={1} />);
    const titleLink = screen.getByText('Test Story Title').closest('a');
    expect(titleLink).toHaveAttribute('href', `https://news.ycombinator.com/item?id=${mockStory.id}`);
  });

  it('shows "self" badge for stories without URL', () => {
    const storyWithoutUrl: Story = { ...mockStory, url: undefined };
    render(<StoryItem story={storyWithoutUrl} rank={1} />);
    expect(screen.getByText('self')).toBeInTheDocument();
  });

  it('shows the domain for stories with URL', () => {
    render(<StoryItem story={mockStory} rank={1} />);
    expect(screen.getByText('(example.com)')).toBeInTheDocument();
  });

  it('renders score and author', () => {
    render(<StoryItem story={mockStory} rank={1} />);
    expect(screen.getByText(/200 pts/)).toBeInTheDocument();
    expect(screen.getByText('testuser')).toBeInTheDocument();
  });

  it('renders comment count', () => {
    render(<StoryItem story={mockStory} rank={1} />);
    expect(screen.getByText(/42 comments/)).toBeInTheDocument();
  });

  it('renders 0 comments when descendants is undefined', () => {
    const storyNoDescendants: Story = { ...mockStory, descendants: undefined };
    render(<StoryItem story={storyNoDescendants} rank={1} />);
    expect(screen.getByText(/0 comments/)).toBeInTheDocument();
  });
});
