
import { createContext, useContext, useEffect, useState } from 'react';

const BookmarkContext = createContext(null);

const STORAGE_KEY = 'kca-bookmarks';

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const storedBookmarks = localStorage.getItem(STORAGE_KEY);
      return storedBookmarks ? JSON.parse(storedBookmarks) : [];
    } catch (error) {
      console.error('Unable to load bookmarks:', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch (error) {
      console.error('Unable to save bookmarks:', error);
    }
  }, [bookmarks]);

  const isBookmarked = (postId) =>
    bookmarks.some((post) => post.id === postId);

  const toggleBookmark = (post) => {
    setBookmarks((currentBookmarks) => {
      const alreadySaved = currentBookmarks.some(
        (savedPost) => savedPost.id === post.id
      );

      if (alreadySaved) {
        return currentBookmarks.filter(
          (savedPost) => savedPost.id !== post.id
        );
      }

      return [...currentBookmarks, post];
    });
  };

  return (
    <BookmarkContext.Provider
      value={{ bookmarks, isBookmarked, toggleBookmark }}
    >
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarkContext);

  if (!context) {
    throw new Error(
      'useBookmarks must be used inside a BookmarkProvider'
    );
  }

  return context;
}
