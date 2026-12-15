import { useState } from "react";
import "./PostForm.css";

const categories = ["Technology", "Lifestyle", "Education", "Entertainment"];

const PostForm = ({ mode, initialData, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    body: initialData?.body || "",
    category: initialData?.category || "",
  });
  const [errors, setErrors] = useState({});
  const { title, body, category } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Title is Required";
    } else if (body.trim().length < 10) {
      newErrors.body = "Body must be at least 10 Characters";
    }
    //Checks if category is selected
    if (!category) {
      newErrors.category = "Please select a category";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    await onSubmit(title.trim(), body.trim(), category);
  };

  return (
    <div className="post-form">
      <h2>{mode === "create" ? "Create New Post" : "Edit Post"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={title}
            onChange={onChange}
            placeholder="Enter post title"
            className={errors.title ? "input-error" : ""}
            disabled={loading}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="body">Body</label>
          <textarea
            id="body"
            name="body"
            value={body}
            onChange={onChange}
            placeholder="Write your post content here..."
            rows="12"
            className={errors.body ? "input-error" : ""}
            disabled={loading}
          />
          {errors.body && <span className="field-error">{errors.body}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="category">Category</label>

          <select
            id="category"
            name="category"
            value={category}
            onChange={onChange}
            className={errors.category ? "input-error" : ""}
            disabled={loading}
          >
            <option value="">Select a category</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {errors.category && (
            <span className="field-error">{errors.category}</span>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-button" disabled={loading}>
            {loading
              ? mode === "create"
                ? "Creating..."
                : "Saving..."
              : mode === "create"
                ? "Create Post"
                : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="cancel-button"
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
