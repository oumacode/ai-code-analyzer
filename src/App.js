import { useState } from "react";
import Form from "./Pages/Form";
import Result from "./Pages/Result";

export default function App() {
  const [repoData, setRepoData] = useState(null);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-10">
      {!repoData ? (
        // Form sends username + repository to App
        <Form onSubmit={setRepoData} />
      ) : (
        // Pass repoData object directly
        <Result repoData={repoData} />
      )}
    </div>
  );
}
