import { useState, useCallback, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { postsService } from '../services/api';
import { useFetch, useMutation } from '../hooks/useFetch';
import { useAuth } from '../hooks/useAuth';

function PostCard({ post, onEdit, onDelete, currentUser, deleting }) {
  const isOwner = currentUser?.id === post.userId;
  const date = new Date(post.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <article className="post-card">
      <div className="post-card__meta">
        <span className="post-card__author">{post.author}</span>
        <span className="post-card__date">{date}</span>
      </div>
      <h3 className="post-card__title">{post.title}</h3>
      <p className="post-card__body">{post.body}</p>
      {isOwner && (
        <div className="post-card__actions">
          <button className="btn btn--sm btn--ghost" onClick={() => onEdit(post)}>Edit</button>
          <button className="btn btn--sm btn--danger" onClick={() => onDelete(post.id)} disabled={deleting}>
            {deleting ? '...' : 'Delete'}
          </button>
        </div>
      )}
    </article>
  );
}

function PostModal({ post, onClose, onSuccess }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { title: post?.title || '', body: post?.body || '' }
  });
  const { mutate, loading, error } = useMutation(
    post ? (data) => postsService.update(post.id, data).then(r => r.data)
           : (data) => postsService.create(data).then(r => r.data)
  );

  const onSubmit = async (data) => {
    await mutate(data);
    onSuccess();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal__header">
          <h2>{post ? 'Edit Post' : 'New Post'}</h2>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="field">
            <label>Title</label>
            <input
              {...register('title', { required: 'Title is required', minLength: { value: 3, message: 'Min 3 chars' } })}
              placeholder="Post title"
            />
            {errors.title && <span className="field-error">{errors.title.message}</span>}
          </div>
          <div className="field">
            <label>Body</label>
            <textarea
              {...register('body', { required: 'Body is required', minLength: { value: 10, message: 'Min 10 chars' } })}
              placeholder="Write your post content..."
              rows={5}
            />
            {errors.body && <span className="field-error">{errors.body.message}</span>}
          </div>
          {error && <div className="alert alert--error">{error}</div>}
          <div className="modal__footer">
            <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? <span className="spinner" /> : (post ? 'Update' : 'Create')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function PostsList() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [editingPost, setEditingPost] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const searchTimeout = useRef(null);

  const fetchPosts = useCallback(
    () => postsService.getAll({ search: debouncedSearch }).then(r => r.data),
    [debouncedSearch]
  );

  const { data, loading, error, refetch } = useFetch(fetchPosts, [debouncedSearch]);

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearch(val);
    clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => setDebouncedSearch(val), 400);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this post?')) return;
    setDeletingId(id);
    try {
      await postsService.delete(id);
      refetch();
    } catch (err) {
      alert(err.response?.data?.error || 'Delete failed');
    } finally {
      setDeletingId(null);
    }
  };

  const openCreate = () => { setEditingPost(null); setShowModal(true); };
  const openEdit = (post) => { setEditingPost(post); setShowModal(true); };

  return (
    <section className="posts-section">
      <div className="posts-toolbar">
        <div className="search-box">
          <span className="search-icon">⌕</span>
          <input
            value={search}
            onChange={handleSearch}
            placeholder="Search posts..."
            className="search-input"
          />
        </div>
        {user && (
          <button className="btn btn--primary" onClick={openCreate}>
            + New Post
          </button>
        )}
      </div>

      {loading && (
        <div className="loading-grid">
          {[1,2,3].map(i => <div key={i} className="post-card post-card--skeleton" />)}
        </div>
      )}

      {error && (
        <div className="alert alert--error">
          <strong>Failed to load posts:</strong> {error}
          <button className="btn btn--sm btn--ghost" onClick={refetch} style={{marginLeft: '1rem'}}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="posts-stats">
            {data?.total ?? 0} post{data?.total !== 1 ? 's' : ''}{debouncedSearch && ` matching "${debouncedSearch}"`}
          </div>
          <div className="posts-grid">
            {data?.posts?.length === 0 ? (
              <div className="empty-state">
                <p>No posts found</p>
                {user && <button className="btn btn--primary" onClick={openCreate}>Create the first one</button>}
              </div>
            ) : (
              data?.posts?.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUser={user}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                  deleting={deletingId === post.id}
                />
              ))
            )}
          </div>
        </>
      )}

      {showModal && (
        <PostModal
          post={editingPost}
          onClose={() => setShowModal(false)}
          onSuccess={refetch}
        />
      )}
    </section>
  );
}
