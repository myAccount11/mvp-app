import { createContext, useContext } from "react";
import { useSearchParams } from "react-router";

const MovieContext = createContext();

/**
 * MovieContext - Manages the state for Movies/TV switcher and category selection
 */
export function MovieProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();

  // Get type from URL or default to "movies"
  const type = searchParams.get("type") || "movies";
  // Get category from URL or default to "popular"
  const category = searchParams.get("category") || "popular";

  const setType = (newType) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("type", newType);
      // Reset category to popular when switching type
      newParams.set("category", "popular");
      return newParams;
    });
  };

  const setCategory = (newCategory) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("category", newCategory);
      return newParams;
    });
  };

  return (
    <MovieContext.Provider value={{ type, category, setType, setCategory }}>
      {children}
    </MovieContext.Provider>
  );
}

export function useMovieContext() {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovieContext must be used within MovieProvider");
  }
  return context;
}

