import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import PostsList from '../components/PostsList';
import * as useAuthHook from '../hooks/useAuth';
import * as useFetchHook from '../hooks/useFetch';

// Mock child components if needed, or allow deep render
vi.mock('../services/api', () => ({
  postsService: {
    delete: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  }
}));

describe('PostsList Component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders loading skeletons when loading is true', () => {
    vi.spyOn(useAuthHook, 'useAuth').mockReturnValue({ user: null });
    vi.spyOn(useFetchHook, 'useFetch').mockReturnValue({
      data: null,
      loading: true,
      error: null,
      refetch: vi.fn(),
    });

    // We also need to mock useMutation which is inside PostsList -> PostModal, but PostModal only renders if showModal is true.
    vi.spyOn(useFetchHook, 'useMutation').mockReturnValue({
      mutate: vi.fn(),
      loading: false,
      error: null
    });

    const { container } = render(<PostsList />);
    // Check if skeletons are rendered
    expect(container.getElementsByClassName('post-card--skeleton').length).toBeGreaterThan(0);
  });

  it('renders error state and retry button', () => {
    vi.spyOn(useAuthHook, 'useAuth').mockReturnValue({ user: null });
    const refetchMock = vi.fn();
    vi.spyOn(useFetchHook, 'useFetch').mockReturnValue({
      data: null,
      loading: false,
      error: 'Network Error',
      refetch: refetchMock,
    });
    vi.spyOn(useFetchHook, 'useMutation').mockReturnValue({ mutate: vi.fn(), loading: false, error: null });

    render(<PostsList />);
    
    expect(screen.getByText('Failed to load posts:')).toBeInTheDocument();
    expect(screen.getByText('Network Error')).toBeInTheDocument();
    
    const retryBtn = screen.getByText('Retry');
    fireEvent.click(retryBtn);
    expect(refetchMock).toHaveBeenCalled();
  });

  it('renders posts when data is available', () => {
    vi.spyOn(useAuthHook, 'useAuth').mockReturnValue({ user: { id: 'u1', name: 'Alice' } });
    vi.spyOn(useFetchHook, 'useFetch').mockReturnValue({
      data: {
        total: 1,
        posts: [
          { id: '1', title: 'Test Post', body: 'Test body', author: 'Alice', userId: 'u1', createdAt: new Date().toISOString() }
        ]
      },
      loading: false,
      error: null,
      refetch: vi.fn(),
    });
    vi.spyOn(useFetchHook, 'useMutation').mockReturnValue({ mutate: vi.fn(), loading: false, error: null });

    render(<PostsList />);
    
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('Test body')).toBeInTheDocument();
  });
});
