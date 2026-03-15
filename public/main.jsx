import { StrictMode,lazy,Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx';
import Contact from './components/Contact.jsx'
import Error from './components/Error.jsx'
import {RouterProvider,createBrowserRouter} from "react-router-dom"
import BookList from './components/BookList.jsx';
import {Books} from './utils/mockData'
import BookDetails from './components/BookDetails.jsx';
import Demo from './components/Demo.jsx';
import Memo from './components/Memo.jsx';

//lazy loading -- example lazy load about component
const About = lazy(()=>import("./components/About.jsx"))
//Router configuration
const appRouter = createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      {
        path:"/",
        element:<BookList books={Books}/>,
      },
      {
        path:"/book/:id",
        element:<BookDetails/>
      },
      {
        path:"/about",
        element:<Suspense fallback={<div>Loading...</div>}>
          <About/>
        </Suspense>
      },
      {
        path:"/contact",
        element:<Contact/>
      },
      {
        path:"/demo",
        element:<Demo/>
      },
      {
        path:"/memo",
        element:<Memo/>
      }
    ],
    errorElement: <Error/>
  },
  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter}/>
  </StrictMode>,
)
