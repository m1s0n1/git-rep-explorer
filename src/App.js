import { useEffect, useState } from "react";
import { useRepoSearch } from "./hooks/useRepoSearch";

function App() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("stars");

  // debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(input);
    }, 500);

    return () => clearTimeout(timer);
  }, [input]);

  const { data, loading, error } = useRepoSearch(query, sort);

  return (
    <div
      style={{ maxWidth: 800, margin: "40px auto", fontFamily: "sans-serif" }}
    >
      <h1>GitHub Repo Explorer</h1>

      <input
        type="text"
        placeholder="Search repo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="stars">Sort by stars</option>
        <option value="updated">Sort by last update</option>
      </select>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <div>
          {data.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </div>
      )}
    </div>
  );
}

function RepoCard({ repo }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: 16,
        marginTop: 12,
        borderRadius: 8,
      }}
    >
      <h3>{repo.name}</h3>

      <p>{repo.description}</p>

      <p>
        ⭐ {repo.stargazers_count} | {repo.language}
      </p>

      <a href={repo.html_url} target="_blank" rel="noreferrer">
        Open on GitHub
      </a>
    </div>
  );
}

export default App;
