import { useEffect, useState } from "react";

export const useRepoSearch = (query, sort) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setData([]);
      return;
    }

    const controller = new AbortController();

    const fetchRepos = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `https://api.github.com/search/repositories?q=${query}&sort=${sort}`,
          { signal: controller.signal },
        );

        if (!res.ok) {
          throw new Error("GitHub API error");
        }

        const json = await res.json();
        setData(json.items);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Ошибка загрузки данных");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();

    return () => controller.abort();
  }, [query, sort]);

  return { data, loading, error };
};
