import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {RouterProvider,createBrowserRouter} from "react-router-dom"
import HomePage from './components/HomePage.jsx';
import BooksPage from './components/BooksPage.jsx'
import BookDetails from './components/BookDetails.jsx'
import ErrorPage from './components/ErrorPage.jsx'
import AddBook from './components/addBook.jsx'
import BooksLayout from './components/BooksLayout.jsx'

// Define the top-level route configuration for the application.
// App acts as the root layout, and child routes render into its <Outlet />.
const appRouter = createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      // Home / landing page
      {
        path:"/",
        element:<HomePage/>
      },
      // Browse books with nested routes for category filtering
      {
        path:"/books",
        element:<BooksLayout/>,
        children:[
          // /books -> show all books
          {
            index:true,
            element:<BooksPage/>
          },
          // /books/:category -> filter by genre/category
          {
            path:":category",
            element:<BooksPage/>
          }
        ]
      },
      // Add new book via form
      {
        path:"/addBook",
        element:<AddBook/>
      },
      // Individual book details page
      {
        path:"/book/:id",
        element:<BookDetails/>
      }
    ],
    // Fallback UI when a route does not match or router errors occur
    errorElement:<ErrorPage/>
  }
])

// Mount the React app and attach the router to the DOM.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter}/>
  </StrictMode>,
)
