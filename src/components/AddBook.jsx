import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { addBook } from '../utils/booksSlice';
import './style.css';

// AddBook renders a validated form that creates a new book
// in the Redux books slice and then redirects the user to /books.
function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const books = useSelector((store) => store.books.list);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [rating, setRating] = useState('');
  const [available, setAvailable] = useState(true);
  const [errors, setErrors] = useState({});

  // Build the list of genres from existing books to keep the
  // dropdown in sync with current categories.
  const genres = Array.from(new Set(books.map((b) => b.genre)));

  // Perform client-side validation for all fields before submit.
  function validate() {
    const newErrors = {};

    if (!title.trim() || title.trim().length < 3) {
      newErrors.title = 'Title is required (min 3 characters).';
    }
    if (!author.trim() || author.trim().length < 3) {
      newErrors.author = 'Author is required (min 3 characters).';
    }
    if (!genre) {
      newErrors.genre = 'Genre is required.';
    }
    const priceNumber = parseFloat(price);
    if (isNaN(priceNumber) || priceNumber <= 0) {
      newErrors.price = 'Price must be a number greater than 0.';
    }
    if (!description.trim() || description.trim().length < 10) {
      newErrors.description = 'Description is required (min 10 characters).';
    }
    if (!image.trim()) {
      newErrors.image = 'Image path is required.';
    }
    const ratingNumber = parseFloat(rating);
    if (isNaN(ratingNumber) || ratingNumber < 1 || ratingNumber > 5) {
      newErrors.rating = 'Rating is required and must be between 1 and 5.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // Handle the form submit, validate, then dispatch the new book
  // into the Redux store and redirect to the browse page.
  function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const maxId = books.reduce((max, b) => Math.max(max, b.id), 0);
    const newBook = {
      id: maxId + 1,
      title: title.trim(),
      author: author.trim(),
      genre,
      price: parseFloat(price),
      description: description.trim(),
      image: image.trim(),
      rating: parseFloat(rating),
      available,
    };

    dispatch(addBook(newBook));
    navigate('/books');
  }

  return (
    <div className="add-book-page">
      <form className="add-book-form" onSubmit={handleSubmit}>
        <h2>Add a New Book</h2>

        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && <p className="error-text">{errors.title}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            id="author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          {errors.author && <p className="error-text">{errors.author}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="genre">Genre</label>
          <select
            id="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="">Select a genre</option>
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {errors.genre && <p className="error-text">{errors.genre}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="price">Price</label>
          <input
            id="price"
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          {errors.price && <p className="error-text">{errors.price}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          {errors.description && (
            <p className="error-text">{errors.description}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="image">Image path / URL</label>
          <input
            id="image"
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          {errors.image && <p className="error-text">{errors.image}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating (1–5)</label>
          <input
            id="rating"
            type="number"
            step="0.1"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />
          {errors.rating && <p className="error-text">{errors.rating}</p>}
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
            />
            Available
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            Add Book
          </button>
          <Link to="/books" className="secondary-btn">
            Back to Browse
          </Link>
        </div>
      </form>
    </div>
  );
}

export default AddBook;
