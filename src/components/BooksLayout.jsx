import React from 'react';
import { Outlet } from 'react-router-dom';

// Simple layout wrapper used for /books routes.
// Allows BooksPage to be reused for index and category paths.
function BooksLayout() {
  return <Outlet />;
}

export default BooksLayout;

