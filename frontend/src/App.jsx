
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Register from './pages/Register';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Sidebar from './components/Sidebar';
import RightSidebar from './components/RightSidebar';
import Home from './pages/Home';
import Blogs from './pages/Blogs';
import ArticleDetails from './pages/ArticleDetails';
import Explore from './pages/Explore';
import Media from './pages/Media';
import About from './pages/About';
import Donate from './pages/Donate';
import CreateBlog from './pages/CreateBlog';
import FloatingDonate from './components/FloatingDonate';
import Contribute from './pages/Contribute';
import Bookmarks from './pages/Bookmarks';
import { BookmarkProvider } from './context/BookmarkContext';
import NotFound from './pages/NotFound';

import './css/App.css';

function Placeholder({ title }) {
  return (
    <main className="placeholder-page">
      <h1>{title}</h1>
      <p>This section is currently under development.</p>
    </main>
  );
}

function AppLayout() {
  const location = useLocation();

  const isAuthPage = [
    '/login',
    '/register',
    '/forgot-password',
  ].includes(location.pathname);

  return (
    <div className={isAuthPage ? 'auth-layout' : 'app-layout'}>

      {!isAuthPage && <Sidebar />}

      <div className={isAuthPage ? 'auth-main-layout' : 'main-layout'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<ArticleDetails />} />
          <Route path="/write-blog" element={<CreateBlog />} />
          <Route path="/media" element={<Media />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/about" element={<About />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/contribute" element={<Contribute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {!isAuthPage && <RightSidebar />}

      {!isAuthPage && <FloatingDonate />}

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
            <BookmarkProvider>
        <AppLayout />
      </BookmarkProvider>
    </BrowserRouter>
  );
}

export default App;
