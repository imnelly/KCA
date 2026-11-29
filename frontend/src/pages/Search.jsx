import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  FiSearch,
  FiFileText,
  FiMessageCircle,
  FiImage,
  FiArrowUpRight,
  FiX,
} from 'react-icons/fi';

import {
  searchArticles,
  searchPosts,
  searchMedia,
} from '../data/searchData';

import '../css/Search.css';

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchInput, setSearchInput] = useState(query);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();

    if (!term) {
      return { articles: [], posts: [], media: [] };
    }

    const matches = (value) =>
      String(value || '').toLowerCase().includes(term);

    return {
      articles: searchArticles.filter((item) =>
        matches([
          item.title,
          item.excerpt,
          item.category,
          item.author,
          ...(item.content || []),
        ].join(' '))
      ),

      posts: searchPosts.filter((item) =>
        matches([
          item.title,
          item.content,
          item.category,
          item.author,
          item.role,
        ].join(' '))
      ),

      media: searchMedia.filter((item) =>
        matches([
          item.title,
          item.description,
          item.category,
          item.type,
        ].join(' '))
      ),
    };
  }, [query]);

  const totalResults =
    results.articles.length +
    results.posts.length +
    results.media.length;

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams(searchInput.trim() ? { q: searchInput.trim() } : {});
    setActiveFilter('All');
  };

  const filters = ['All', 'Articles', 'Posts', 'Media'];

  return (
    <main className="search-page">
      <div className="search-header">
        <span className="search-eyebrow">DISCOVER KCA</span>
        <h1>Search</h1>
        <p>
          Find articles, community conversations and media from
          the Kenya Correspondents Association.
        </p>

        <form className="search-main-form" onSubmit={handleSearch}>
          <FiSearch />
          <input
            type="search"
            placeholder="Search anything..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />

          {searchInput && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setSearchInput('')}
              aria-label="Clear search"
            >
              <FiX />
            </button>
          )}

          <button type="submit">Search</button>
        </form>
      </div>

      {query ? (
        <>
          <div className="search-results-heading">
            <div>
              <h2>Search results</h2>
              <p>
                {totalResults} result{totalResults !== 1 ? 's' : ''} for
                {' '}<strong>"{query}"</strong>
              </p>
            </div>
          </div>

          <div className="search-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
                {filter === 'Articles' && ` (${results.articles.length})`}
                {filter === 'Posts' && ` (${results.posts.length})`}
                {filter === 'Media' && ` (${results.media.length})`}
              </button>
            ))}
          </div>

          {totalResults === 0 ? (
            <div className="search-empty">
              <FiSearch />
              <h3>No results found</h3>
              <p>
                We couldn't find anything matching "{query}".
                Try another keyword or search phrase.
              </p>
            </div>
          ) : (
            <div className="search-results">
              {(activeFilter === 'All' || activeFilter === 'Articles') &&
                results.articles.length > 0 && (
                  <section className="search-result-section">
                    <div className="search-section-title">
                      <FiFileText />
                      <h3>Articles</h3>
                      <span>{results.articles.length}</span>
                    </div>

                    {results.articles.map((article) => (
                      <Link
                        to={`/blogs/${article.slug}`}
                        className="search-result-card"
                        key={article.id}
                      >
                        <div>
                          <span className="search-result-category">
                            {article.category}
                          </span>
                          <h4>{article.title}</h4>
                          <p>{article.excerpt}</p>
                          <small>{article.author} · {article.readTime}</small>
                        </div>
                        <FiArrowUpRight />
                      </Link>
                    ))}
                  </section>
                )}

              {(activeFilter === 'All' || activeFilter === 'Posts') &&
                results.posts.length > 0 && (
                  <section className="search-result-section">
                    <div className="search-section-title">
                      <FiMessageCircle />
                      <h3>Community posts</h3>
                      <span>{results.posts.length}</span>
                    </div>

                    {results.posts.map((post) => (
                      <Link
                        to="/explore"
                        className="search-result-card"
                        key={post.id}
                      >
                        <div>
                          <span className="search-result-category">
                            {post.category}
                          </span>
                          <h4>{post.title}</h4>
                          <p>{post.content}</p>
                          <small>{post.author} · {post.role}</small>
                        </div>
                        <FiArrowUpRight />
                      </Link>
                    ))}
                  </section>
                )}

              {(activeFilter === 'All' || activeFilter === 'Media') &&
                results.media.length > 0 && (
                  <section className="search-result-section">
                    <div className="search-section-title">
                      <FiImage />
                      <h3>Media</h3>
                      <span>{results.media.length}</span>
                    </div>

                    {results.media.map((item) => (
                      <Link
                        to="/media"
                        className="search-result-card"
                        key={item.id}
                      >
                        <div>
                          <span className="search-result-category">
                            {item.category} · {item.type}
                          </span>
                          <h4>{item.title}</h4>
                          <p>{item.description}</p>
                        </div>
                        <FiArrowUpRight />
                      </Link>
                    ))}
                  </section>
                )}
            </div>
          )}
        </>
      ) : (
        <div className="search-empty search-initial">
          <FiSearch />
          <h3>What are you looking for?</h3>
          <p>
            Search across KCA articles, community posts and media.
          </p>
        </div>
      )}
    </main>
  );
}

export default Search;