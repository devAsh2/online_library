## Online Library System (React + Vite)

An online library web application built with **React**, **Vite**, and **Redux Toolkit**.  
Users can browse books, filter by category, search by title/author, view detailed information, and add new books to the library using a validated form.

---

### Github Link : [Visit GitHub](https://github.com/devAsh2/online_library)

### 1. Getting started

#### **Prerequisites**

- **Node.js** (recommended LTS version)
- **npm** (comes with Node)

#### **Install dependencies**

From the `online_library` folder:

```bash
npm install
```

#### **Run the development server**

```bash
npm run dev
```

Then open the URL printed in the terminal (usually `http://localhost:5173`) in your browser.

#### **Build for production**

```bash
npm run build
```

#### **Preview production build**

```bash
npm run preview
```

---

### 2. Project overview

This project simulates an online library where users can:

- **Browse a list of books** as cards.
- **Filter books by category/genre** using dynamic routes like `/books/:category`.
- **Search for books** by title or author (search executes on button click).
- **View book details** on a dedicated page, including cover, description, author, and rating.
- **Add new books** through a form with validation; newly added books are stored in Redux and displayed at the top of the Browse Books list.
- **Navigate with routing**: Home, Browse Books, Add Book, and Book Details.

---

### 3. Tech stack

- **React** – UI components and application logic.
- **Vite** – fast dev server and build tool.
- **React Router DOM** – client-side routing (`createBrowserRouter`, nested routes, dynamic params).
- **Redux Toolkit** – state management for:
  - `books` list (library catalog)
  - `cart` items (for add-to-cart behavior in details page)
- **CSS** – custom styles in `style.css` and other CSS files.

---

### 4. Project structure (key files)

```text
online_library/
  public/
    (book cover images and static assets)

  src/
    main.jsx              # Entry point, sets up RouterProvider and routes
    App.jsx               # Main layout with header, footer, and <Outlet />

    components/
      Header.jsx          # Top navigation (Home, Browse Books, Add Books)
      Footer.jsx          # Footer displayed at bottom
      HomePage.jsx        # Landing page with hero, categories, and popular books
      BooksLayout.jsx     # Layout wrapper for nested /books routes (renders <Outlet />)
      BooksPage.jsx       # Browse & filter books, search, and category links
      Book.jsx            # Single book card component
      BookDetails.jsx     # Detailed view for a specific book (/book/:id)
      addBook.jsx         # Add-book form with validation and redirect
      ErrorPage.jsx       # Fallback error/404 page

    utils/
      mockData.js         # Initial static list of books (used to seed Redux)
      appStore.js         # Redux store configuration
      cartSlice.js        # Redux slice for cart state
      booksSlice.js       # Redux slice for books list (addBook, initial list)

    components/style.css  # Shared styles for cards, layout, form, etc.
    index.css             # Global styles imported by main.jsx
```

---

### 5. Routing and component flow

Routing is configured in `src/main.jsx` using `createBrowserRouter`:

- **`/`**
  - Renders `App` as the layout (includes `Header`, `Footer`, and `<Outlet />`).
  - **Child routes:**
    - `/` → `HomePage`
    - `/books` → `BooksLayout` → index child `BooksPage` (all books)
    - `/books/:category` → `BooksLayout` → `BooksPage` filtered by genre (e.g. `/books/Science%20Fiction`)
    - `/addBook` → `AddBook` form
    - `/book/:id` → `BookDetails` for the selected book
    - `errorElement` → `ErrorPage` for unmatched routes or router errors

**Flow examples:**

- **Browse books**
  - User clicks **Browse Books** in the header → navigates to `/books`.
  - `BooksPage` reads book data from Redux (`store.books.list`) and shows them as cards (`Book` component).
  - User can:
    - Click a **category** link (`/books/:category`) to see only books from that genre.
    - Enter text and click **Search** to filter by title/author within the current category.

- **View book details**
  - From `/books` or `/books/:category`, user clicks on a book card.
  - Route changes to `/book/:id`.
  - `BookDetails` reads the specific book from Redux using the URL param `id` and shows detailed info.

- **Add a new book**
  - User clicks **Add Books** in the header → navigates to `/addBook`.
  - `AddBook` displays a centered form card with fields:
    - Title, Author, Genre (dropdown of existing genres), Price, Description, Image path/URL, Rating, Available checkbox.
  - On submit:
    - Client-side validation ensures:
      - Title & Author: required, min 3 characters.
      - Genre: required.
      - Price: number > 0.
      - Description: required, min length (10+ chars).
      - Image: non-empty string.
      - Rating: number between 1 and 5 (can be decimal).
    - If valid, dispatches `addBook` from `booksSlice` to insert the new book at the **beginning** of the books list.
    - Redirects to `/books`, where the newly added book appears as the first card and is available in relevant categories/filters.

---

### 6. Redux state management

- **Store** (`src/utils/appStore.js`)
  - Configures Redux Toolkit `configureStore` with:
    - `cart` slice (from `cartSlice.js`)
    - `books` slice (from `booksSlice.js`)
  - `App.jsx` wraps the app in `<Provider store={appStore}>` so components can use `useSelector` and `useDispatch`.

- **`booksSlice`**
  - Initial state `list` seeded from `mockData.js`.
  - `addBook` reducer:
    - Accepts a book object and **unshifts** it into the list so it shows first.

- **`cartSlice`**
  - Manages an `items` array for books added from the Book Details page.
  - `addItem`, `removeItem`, and `clearCart` reducers demonstrate basic cart behavior.

---

### 7. Notes

- Book cover images referenced in `mockData.js` (e.g. `"./beneathCrimson.jpg"`) are resolved to `/beneathCrimson.jpg` at render time so that assets can live in the `public/` folder.
- The project is structured for clarity and is suitable as a learning project or assignment demonstrating:
  - React component composition
  - Client-side routing (including nested and dynamic routes)
  - Redux Toolkit state management
  - Form handling and validation
  - Basic UI styling with CSS

