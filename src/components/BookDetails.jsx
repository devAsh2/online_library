import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem } from '../utils/cartSlice';

export default function BookDetails() {
  const params = useParams();
  const books = useSelector((store) => store.books.list);
  const book = books.find((b) => String(b.id) === params.id);
  const dispatch = useDispatch();

  const items = useSelector((store) => store.cart.items);

  function handleAddBook(item) {
    dispatch(addItem(item));
  }
  function handleRemoveBook() {
    dispatch(removeItem());
  }

  if (!book) {
    return (
      <div>
        <Link to="/books" style={{ display: "block", marginBottom: "30px" }}>
          Back to browse
        </Link>
        <p>Book not found.</p>
      </div>
    );
  }

  return (
    <div>
      <Link to="/books" style={{ display: "block", marginBottom: "30px" }}>
        Back to browse
      </Link>
      <h1>Book Details</h1>
      <h2>{book.title}</h2>
      <div>
        <img
          src={book.image.replace(/^\.\//, "/")}
          alt="book-image"
          width="200"
          height="300"
        />
        <p>{book.description}</p>
      </div>
      <h2>{book.author}</h2>
      <h3>{"Rating: "}{book.rating}</h3>
      <h3>Number of Items:{items.length}</h3>
      <button onClick={() => handleAddBook(book)}>Add to cart</button>
      <button onClick={handleRemoveBook}>Remove</button>
    </div>
  );
}