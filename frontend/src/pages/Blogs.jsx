
import { Link } from 'react-router-dom';
import { FiEdit3, FiArrowUpRight, FiClock, FiBookOpen } from 'react-icons/fi';

import articles from '../data/articles';
import '../css/Blogs.css';

function Blogs() {
  return (
    <main className="blogs-page">
      <header className="blogs-header">
        <div>
          <span className="blogs-eyebrow">KCA PUBLICATIONS</span>
          <h1>Stories that <span>matter.</span></h1>
          <p>
            Insights, perspectives and stories from Kenya's
            correspondent community.
          </p>
        </div>

        <Link to="/contribute" className="write-blog-button">
          <FiEdit3 />
          Write an article
        </Link>
      </header>

      <section className="blogs-feature">
        <div className="blogs-feature-content">
          <span className="feature-label">THE KCA BLOG</span>
          <h2>Your voice. Your story. Your platform.</h2>
          <p>
            KCA provides a platform for members and contributors to share
            ideas, experiences and perspectives on journalism and society.
          </p>
          <Link to="/contribute" className="feature-link">
            Contribute an article <FiArrowUpRight />
          </Link>
        </div>
      </section>

      <section className="articles-section">
        <div className="articles-heading">
          <div>
            <h2>Latest articles</h2>
            <p>Explore perspectives from our community.</p>
          </div>
          <span className="article-count">
            {String(articles.length).padStart(2, '0')} ARTICLES
          </span>
        </div>

        <div className="articles-list">
          {articles.map((article) => (
            <article className="article-card" key={article.id}>
              <div className="article-card-top">
                <span className="article-category">{article.category}</span>
                <span className="article-date">{article.date}</span>
              </div>

              <h3>
                <Link
                  to={`/blogs/${article.slug}`}
                  className="article-title-link"
                >
                  {article.title}
                </Link>
              </h3>

              <p className="article-excerpt">{article.excerpt}</p>

              <div className="article-card-footer">
                <span className="article-author">{article.author}</span>

                <span className="article-read-time">
                  <FiClock /> {article.readTime}
                </span>
              </div>

              <Link
                to={`/blogs/${article.slug}`}
                className="read-article-link"
              >
                Read article <FiArrowUpRight />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="blogs-contribute">
        <div>
          <h2>Have a story to tell?</h2>
          <p>
            Share your knowledge, experiences and ideas with the KCA
            community.
          </p>
        </div>

        <Link to="/contribute" className="contribute-link">
          Submit your article <FiArrowUpRight />
        </Link>
      </section>
    </main>
  );
}

export default Blogs;
