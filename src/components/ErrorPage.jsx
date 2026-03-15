import React from 'react';
import { useRouteError } from 'react-router-dom';
import { Link } from 'react-router-dom';

// Generic error boundary for routes declared in main.jsx.
// Displays a simple message and a link back to the home page.
function ErrorPage() {
  const err = useRouteError();
  return (
    <div>
      <Link to="/" style={{"display":"block","marginBottom":"30px"}}>Back to Home</Link>
      <p>{err?.data}</p>
    </div>
  );
}

export default ErrorPage;
