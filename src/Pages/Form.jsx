import { useState } from "react";

export default function Form({ onSubmit }) {
  const [username, setUsername] = useState("");
  const [repository, setRepository] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit({ username, repository });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md bg-gray-900/70 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 shadow-xl text-center"
    >
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-2xl">
            Review your code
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
            // Changed focus:ring-emerald-500 to focus:ring-indigo-500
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
            // Changed focus:ring-emerald-500 to focus:ring-indigo-500
          />
          <p className="text-xs text-gray-500 mt-1">
            Example: vercel / next.js
          </p>
        </div>
      </div>
                <div className="mt-10 flex items-center justify-center">
            <a
              href="#"
              className="rounded-md bg-[#fafafa] px-6 py-3 text-sm font-semibold text-black hover:scale-105  focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 rounded-full"
            >
              Analyse code
            </a>
          </div>
    </form>
  );
}