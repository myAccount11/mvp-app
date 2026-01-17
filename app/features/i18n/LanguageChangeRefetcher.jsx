import { useEffect, useRef } from "react";
import { useAppSelector, useAppDispatch } from "../../store/hooks";
import { selectTmdbCode } from "../../store/slices/languageSlice";
import { tmdbApi } from "../../store/api/tmdbApi";
import { store } from "../../store/store";

/**
 * Global component that listens to language changes and refetches all active TMDB queries
 * This ensures that when language changes, all displayed data is automatically refetched
 * with the new language, including detail pages, list pages, trending, and search.
 * 
 * This component should be mounted once at the app root level.
 * 
 * Strategy:
 * 1. Invalidate all TMDB tags to mark queries as stale
 * 2. Find all active queries (currently in cache and subscribed to)
 * 3. Force refetch all active queries - RTK Query will use the new language from baseQuery
 */
export function LanguageChangeRefetcher() {
  const dispatch = useAppDispatch();
  const currentTmdbCode = useAppSelector(selectTmdbCode);
  const previousTmdbCodeRef = useRef(currentTmdbCode);
  const isInitialMountRef = useRef(true);

  useEffect(() => {
    // Skip on initial mount
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      previousTmdbCodeRef.current = currentTmdbCode;
      return;
    }

    // Only refetch if language actually changed
    if (previousTmdbCodeRef.current !== currentTmdbCode) {
      // Step 1: Invalidate all TMDB query tags to mark queries as stale
      dispatch(tmdbApi.util.invalidateTags(["Movies", "TV", "Trending"]));

      // Step 2: Get current state to find all active queries
      const state = store.getState();
      const apiState = state?.[tmdbApi.reducerPath];
      
      if (apiState?.queries) {
        // Step 3: Find all queries that are both cached AND subscribed to, then refetch them
        Object.entries(apiState.queries).forEach(([queryCacheKey, queryState]) => {
          // queryCacheKey format: "endpointName(args)"
          // Example: "getMovieDetails(123)" or "getPopularMovies(1)"
          
          // Only refetch queries that have data (are cached)
          if (queryState && queryState.status === "fulfilled" && queryState.data) {
            const match = queryCacheKey.match(/^(.+?)\((.+)\)$/);
            if (match) {
              const [, endpointName, argsStr] = match;
              const endpoint = tmdbApi.endpoints[endpointName];
              
              if (endpoint) {
                try {
                  // Parse arguments
                  let args;
                  try {
                    // Try parsing as JSON first
                    args = JSON.parse(argsStr);
                  } catch {
                    // If JSON parse fails, try as primitive value
                    const trimmed = argsStr.trim();
                    if (trimmed === "undefined") args = undefined;
                    else if (trimmed === "null") args = null;
                    else if (trimmed === "true") args = true;
                    else if (trimmed === "false") args = false;
                    else if (!isNaN(Number(trimmed)) && trimmed !== "") args = Number(trimmed);
                    else args = trimmed.replace(/^["']|["']$/g, ""); // Remove quotes
                  }
                  
                  // Check if this query has active subscriptions (is being used by a component)
                  const subscriptionKey = queryCacheKey;
                  const hasSubscriptions = apiState.subscriptions?.[subscriptionKey] && 
                                         Object.keys(apiState.subscriptions[subscriptionKey]).length > 0;
                  
                  if (hasSubscriptions) {
                    // Force refetch this query
                    // The baseQuery will automatically use the new language from Redux state
                    dispatch(
                      endpoint.initiate(args, {
                        forceRefetch: true,
                      })
                    ).catch(() => {
                      // Ignore errors - queries handle their own errors
                    });
                  }
                } catch (e) {
                  // Ignore errors for individual queries
                }
              }
            }
          }
        });
      }

      // Update the previous language reference
      previousTmdbCodeRef.current = currentTmdbCode;
    }
  }, [currentTmdbCode, dispatch]);

  // This component doesn't render anything
  return null;
}

