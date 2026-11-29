
import { FiBookmark, FiCompass } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { useBookmarks } from '../context/BookmarkContext';
import '../css/Bookmarks.css';

function Bookmarks() {
  const { bookmarks } = useBookmarks();

  return (
    <main className="bookmarks-page">
      <header className="bookmarks-header">
        <div>
          <span className="bookmarks-eyebrow">YOUR PERSONAL COLLECTION</span>
          <h1>Bookmarks</h1>
          <p>Stories and conversations you've saved for later.</p>
        </div>

        <div className="bookmarks-header-icon">
          <FiBookmark />
        </div>
      </header>

      <section className="bookmarks-content">
        <div className="bookmarks-section-heading">
          <div>
            <h2>Saved posts</h2>
            <p>
              {bookmarks.length}{' '}
              {bookmarks.length === 1 ? 'post' : 'posts'} saved
            </p>
          </div>
        </div>

        {bookmarks.length > 0 ? (
          <div className="bookmarks-list">
            {bookmarks.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="bookmarks-empty">
            <div className="bookmarks-empty-icon">
              <FiBookmark />
            </div>

            <h3>No bookmarks yet</h3>

            <p>
              When you find a story or conversation worth keeping,
              bookmark it and it will appear here.
            </p>

            <Link to="/explore" className="bookmarks-explore-button">
              <FiCompass />
              Explore posts
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default Bookmarks;
