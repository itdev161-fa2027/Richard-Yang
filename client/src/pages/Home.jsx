import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { getPosts, searchPost } from "../services/api";
import { AuthContext } from "../context/authContext";
import "./Home.css";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);
  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        let data;

        if (activeSearch.trim()) {
          data = await searchPost(activeSearch);
        } else {
          data = await getPosts();
        }

        setPosts(data);
        setError(null);
      } catch (err) {
        setError(
          "Failed to load posts. Make sure the backend server is running.",
        );
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [activeSearch]);
  const handleSearch = () => {
    const searchTerm = searchInput.trim();

    if (!searchTerm) {
      return;
    }

    setActiveSearch(searchTerm);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleClearSearch = () => {
    setSearchInput("");
    setActiveSearch("");
  };

  if (loading) {
    return <div className="container loading">Loading posts...</div>;
  }

  if (error) {
    return <div className="container error">{error}</div>;
  }

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>
        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
        ) : (
          <p className="auth-message">
            <Link to="/login">Login</Link> or{" "}
            <Link to="/register">register</Link> to create posts.
          </p>
        )}
      </div>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search posts by title or content..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button onClick={handleSearch}>Search</button>

        {searchInput && <button onClick={handleClearSearch}>Clear</button>}
      </div>

      {posts.length === 0 ? (
        <div className="no-posts">
          <p>
            {activeSearch
              ? `No posts found for "${activeSearch}".`
              : "No posts yet. Check back later!"}
          </p>
        </div>
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
