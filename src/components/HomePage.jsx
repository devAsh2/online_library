import React from 'react';
import "./style.css";
import { Link } from 'react-router-dom';
import { Books } from '../utils/mockData';
import Book from './Book';

// HomePage serves as the landing screen with a hero message,
// a static list of categories, and a "Popular Books" preview
// that links into the full browse experience.
function HomePage() {
  // Pick a few popular books (top 4 by rating)
  const popularBooks = [...Books]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <div>
      <main>
        {/** Hero section */}
        <div className='hero-section'>
          <h1>Welcome to the Book Haven</h1>
          <p>Discover your next read!</p>
        </div>

        {/** List of Categories */}
        <div className='categories'>
          <h1>Book Categories</h1>
          <ul>
            <li>Fiction</li>
            <li>Non-Fiction</li>
            <li>Sci-Fi</li>
            <li>Fantasy</li>
            <li>Biography</li>
          </ul>
        </div>

        {/** Popular books section */}
        <section className="popular-section">
          <h1 className="popular-title">Popular Books</h1>
          <div className="book-cards">
            {popularBooks.map((book) => (
              <Link to={`/book/${book.id}`} key={book.id}>
                <Book bookDetails={book} />
              </Link>
            ))}
          </div>
          <div className="popular-view-more">
            <Link to="/books">View more books</Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
