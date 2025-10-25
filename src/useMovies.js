import { useState, useEffect } from "react";

export function useMovies(query, KEY, callback) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, seterror] = useState("");
  useEffect(
    function () {
      callback?.();
      const controller = new AbortController();
      async function fetchMovies() {
        try {
          setIsLoading(true);
          seterror("");
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
            { signal: controller.signal }
            //to clean all the fetch requests for each letter anfd that make us download too mucch d=undeeded data
          );

          if (!res.ok)
            throw new Error("somthing went wrong when fetching movies");

          const data = await res.json();

          if (data.Response === "False") throw new Error("movies not found");

          setMovies(data.Search);
          seterror("");
        } catch (err) {
          if (err.name !== "AbortError") seterror(err.message);
        } finally {
          setIsLoading(false);
        }
      }
      if (!query.length) {
        setMovies([]);
        seterror("");

        return;
      }
      fetchMovies();
      return function () {
        controller.abort();
      };
    },
    [query]
  );
  return { isLoading, movies, error };
}
