import React from 'react';
import {Link} from "react-router-dom"

// Header shows the main navigation links that are visible
// on every page (home, browse books, and add book form).
function Header() {
  return (
    <div>
      <header>
        <nav className='nav-items'>
            <ul className='list-items'>
                <Link to="/">
                    <li>Home</li>
                </Link>
                <Link to="/books">
                    <li>Browse Books</li>
                </Link>
                <Link to="/addBook">
                    <li>Add Books</li>
                </Link>
            </ul>
        </nav>
      </header>
    </div>
  );
}

export default Header;
