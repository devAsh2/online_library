import React, { useEffect, useMemo, useState } from 'react';
import Book from './Book';
import './style.css';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

// BooksPage is responsible for listing books with:
// - optional category filtering driven by the URL (/books/:category)
// - optional search filtering by title or author
function BooksPage() {
  const { category } = useParams();
  const books = useSelector((store) => store.books.list);
  const [searchText, setSearchText] = useState('');
  const [filteredBooks, setFilteredBooks] = useState(books);

  // Derive the list of unique genres for the filter chips
  const categories = useMemo(
    () => Array.from(new Set(books.map((book) => book.genre))),
    [books]
  );

  // Whenever the category changes (or the book list updates),
  // recompute the base filtered list using only the category.
  // Search is applied only when the user clicks the Search button.
  useEffect(() => {
    let result = books;

    if (category) {
      const normalizedCategory = decodeURIComponent(category).toLowerCase();
      result = result.filter(
        (book) => book.genre.toLowerCase() === normalizedCategory
      );
    }

    setFilteredBooks(result);
  }, [category, books]);

  // Apply search on top of the current category selection when
  // the user explicitly clicks the Search button.
  function handleSearch() {
    const query = searchText.trim().toLowerCase();

    // Start from category-filtered list so both filters combine
    let result = books;
    if (category) {
      const normalizedCategory = decodeURIComponent(category).toLowerCase();
      result = result.filter(
        (book) => book.genre.toLowerCase() === normalizedCategory
      );
    }

    if (query) {
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query)
      );
    }

    setFilteredBooks(result);
  }

  return (
    <div className="book-list">
      <h1 className="book-list-title">Book List</h1>

      <div className="search-space">
        <input
          className="input-bar"
          type="text"
          placeholder="Enter books here"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button className="search-btn" onClick={handleSearch}>Search</button>
      </div>

      <div className="category-filters">
        <span>Filter by category:</span>
        <Link to="/books">All</Link>
        {categories.map((cat) => (
          <Link key={cat} to={`/books/${encodeURIComponent(cat)}`}>
            {cat}
          </Link>
        ))}
      </div>

      <div className="book-cards">
        {filteredBooks.map((book) => (
          <Link to={`/book/${book.id}`} key={book.id}>
            <Book bookDetails={book} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default BooksPage;
