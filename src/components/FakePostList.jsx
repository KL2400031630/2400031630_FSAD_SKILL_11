import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FakePostList = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterUserId, setFilterUserId] = useState('');
  const [uniqueUserIds, setUniqueUserIds] = useState([]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://dummyjson.com/posts');

      if (response.data && response.data.posts) {
        setPosts(response.data.posts);
        
        // Extract unique user IDs for filter dropdown
        const userIds = [...new Set(response.data.posts.map(post => post.userId))];
        setUniqueUserIds(userIds.sort((a, b) => a - b));
        
        setError(null);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch posts from API');
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Filter posts based on selected userId
  useEffect(() => {
    if (filterUserId === '') {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter(
        post => post.userId === parseInt(filterUserId)
      );
      setFilteredPosts(filtered);
    }
  }, [filterUserId, posts]);

  return (
    <div className="component-container">
      <h2>Posts from DummyJSON API</h2>
      <p className="component-description">
        Fetching post data from https://dummyjson.com/posts using Axios
      </p>

      <div className="controls">
        <div className="filter-group">
          <label htmlFor="userFilter">Filter by User ID: </label>
          <select
            id="userFilter"
            value={filterUserId}
            onChange={(e) => setFilterUserId(e.target.value)}
            className="filter-select"
          >
            <option value="">All Users</option>
            {uniqueUserIds.map((userId) => (
              <option key={userId} value={userId}>
                User {userId}
              </option>
            ))}
          </select>
        </div>

        <button onClick={fetchPosts} className="refresh-button" disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </div>

      {loading && <div className="loading">Loading posts...</div>}
      {error && <div className="error">Error: {error}</div>}

      {filteredPosts.length > 0 && (
        <div className="posts-container">
          <p className="posts-count">
            Showing {filteredPosts.length} post(s)
            {filterUserId && ` from User ${filterUserId}`}
          </p>
          <div className="posts-grid">
            {filteredPosts.map((post) => (
              <div key={post.id} className="post-card">
                <div className="post-header">
                  <h3>{post.title}</h3>
                  <span className="post-id">ID: {post.id}</span>
                </div>
                <p className="post-body">{post.body}</p>
                <div className="post-footer">
                  <span className="user-id">User ID: {post.userId}</span>
                  <span className="post-tags">
                    Tags: {post.tags?.join(', ') || 'N/A'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && filteredPosts.length === 0 && !error && (
        <p className="no-data">No posts found</p>
      )}
    </div>
  );
};

export default FakePostList;
