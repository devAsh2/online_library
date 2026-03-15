import './style.css';

// Presentational component for a single book card used on
// the browse page and the home "popular books" section.
function Book(props) {
  // Normalize the image path so assets from public/ are resolved correctly.
  const src = props.bookDetails.image.replace(/^\.\//, "/");

  return (
    <div className="book-card">
      <img
        className="book-cover"
        src={src}
        alt={props.bookDetails.title}
        height={250}
        width={200}
      />
      <div>
        <h2 className="book-title">{props.bookDetails.title}</h2>
        <p className="book-author">{props.bookDetails.author}</p>
        <p className="book-info">{props.bookDetails.description}</p>
      </div>
    </div>
  );
}

export default Book;