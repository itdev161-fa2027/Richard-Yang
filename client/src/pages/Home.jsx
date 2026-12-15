import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { getPosts, searchPost } from "../services/api";
import { AuthContext } from "../context/authContext";
import "./Home.css";

const categories = ["Technology", "Lifestyle", "Education", "Entertainment"];

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);
  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All"); //set "All" as default
                          //Added category

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        let data;

        if (activeSearch.trim()) {
          //search with both user's search and category
          data = await searchPost(activeSearch, selectedCategory);
        } else {
          // search by category
          data = await getPosts(selectedCategory);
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
  }, [activeSearch, selectedCategory]);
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

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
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


{/* Category Filter */}
      <div className="category-filter">
        <label htmlFor="category-filter">Filter by Category:</label>

        <select
          id="category-filter"
          value={selectedCategory}
          onChange={handleCategoryChange}
          disabled={loading}
        >
          <option value="All">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading posts...</div>
      ) : posts.length === 0 ? (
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
