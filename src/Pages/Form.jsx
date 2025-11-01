import { useState } from "react";

export default function Form({ onSubmit }) {
  const [username, setUsername] = useState("");
  const [repository, setRepository] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!username || !repository) {
      setError("Please enter both username and repository.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`https://api.github.com/repos/${username}/${repository}`);
      if (res.ok) {
        setSuccess(true);
        setError("");
        if (onSubmit) onSubmit({ username, repository });
      } else if (res.status === 404) {
        setError("❌ Repository not found. Please check the username or repo name.");
      } else {
        setError(`⚠️ Unexpected error: ${res.status}`);
      }
    } catch (err) {
      setError("⚠️ Network error. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md bg-gray-900/70 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 shadow-xl text-center"
    >
      <h1 className="text-2xl font-semibold text-indigo-400 mb-2">
        Review Your Code
      </h1>
      <p className="text-gray-400 text-sm mb-8">
        Enter your GitHub username and repository to get started
      </p>

      <div className="text-left space-y-4">
        <div>
          <label
            htmlFor="username"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            GitHub Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g., facebook"
            required
            className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white placeholder:text-gray-500 shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="repository"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            GitHub Repository
          </label>
          <input
            id="repository"
            type="text"
            value={repository}
            onChange={(e) => setRepository(e.target.value)}
            placeholder="e.g., react"
            required
            className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white placeholder:text-gray-500 shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm"
          />
        </div>
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-400 bg-red-900/30 p-2 rounded-md">
          {error}
        </p>
      )}

      {success && (
        <p className="mt-4 text-sm text-green-400 bg-green-900/30 p-2 rounded-md">
          ✅ Repository found! Analyzing...
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className={`mt-8 rounded-md px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500
          ${loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-500 hover:bg-indigo-400"}
        `}
      >
        {loading ? "Checking..." : "Analyze your code"}
      </button>
    </form>
  );
}
