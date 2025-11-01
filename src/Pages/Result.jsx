import { useState, useEffect } from "react";
import { Copy } from "lucide-react";

export default function Result({ repoData }) {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState("");
  const [correctedCode, setCorrectedCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(null);

  // Fetch repo file list on mount
  useEffect(() => {
    async function fetchFiles() {
      if (!repoData || !repoData.username || !repoData.repository) return;
      try {
        const res = await fetch(
          `https://api.github.com/repos/${repoData.username}/${repoData.repository}/contents`
        );
        if (!res.ok) {
          throw new Error(`GitHub API error: ${res.status}`);
        }
        const data = await res.json();
        if (Array.isArray(data)) {
          setFiles(data.filter((f) => f.type === "file"));
        } else {
          console.error("Unexpected data format from GitHub:", data);
          setFiles([]); // Set to empty array on error
        }
      } catch (err) {
        console.error(err);
      }
    }
    fetchFiles();
  }, [repoData]);

  // --- THIS IS THE CORRECTED FUNCTION ---
  async function getCorrectedCode(code) {
    // This function now calls YOUR back-end, not a placeholder
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code: code }), // Send the code to your API
      });

      // This part is important for debugging
      if (!res.ok) {
        // We try to get the JSON error message from our API
        try {
          const errorData = await res.json();
          throw new Error(errorData.error || 'API request failed');
        } catch (jsonError) {
          // If it fails (because it's HTML), this error is thrown
          throw new Error(`Unexpected token '<', API route crashed.`);
        }
      }

      const data = await res.json();
      return data.correctedCode; // Return the corrected code from your API's response

    } catch (err) {
      console.error("Error fetching corrected code:", err);
      // Display the error in the code block
      return `// Error connecting to AI: ${err.message}`;
    }
  }

  const handleFileClick = async (file) => {
    setLoading(true);
    setSelectedFile(file);
    setFileContent("");
    setCorrectedCode("");

    try {
      const res = await fetch(file.download_url);
      const text = await res.text();
      setFileContent(text);

      const corrected = await getCorrectedCode(text);
      setCorrectedCode(corrected);
    } catch (err) {
      console.error(err);
      setFileContent("// Error loading file");
      setCorrectedCode("// Error correcting file");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, id) => {
    // Use this method for clipboard as navigator.clipboard might fail in iFrames
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);

      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="bg-gray-950 min-h-screen flex items-center justify-center text-white">
      <div
        className="backdrop-blur-md border border-[#3a3a5a] rounded-3xl shadow-2xl flex flex-col p-10"
        style={{
          width: "70vw",
          height: "80vh",
        }}
      >
        <header className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-indigo-300 mb-2">
            Your Analyzing Results
          </h1>
          <p className="text-gray-400 text-sm">
            Files analyzed from{" "}
            <span className="text-indigo-400 font-medium">
              {repoData.username}/{repoData.repository}
            </span>
          </p>
        </header>

        <div className="flex-1 flex gap-6 overflow-hidden">
          {/* Sidebar */}
          <aside className="w-1/5 border border-[#333355] rounded-xl p-5 overflow-y-auto">
            <h2 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wider">
              Files
            </h2>
            <ul className="space-y-2">
              {files.map((file) => (
                <li
                  key={file.path}
                  onClick={() => handleFileClick(file)}
                  className={`px-4 py-2 rounded-md cursor-pointer text-sm font-mono transition ${
                    selectedFile?.path === file.path
                      ? "bg-indigo-500/30 text-indigo-200 font-semibold"
                      : "hover:bg-[#333355] text-gray-300"
                  }`}
                >
                  {file.name}
                </li>
              ))}
            </ul>
          </aside>

          {/* Viewer */}
          {!selectedFile ? (
            <div className="h-full flex-1 flex items-center justify-center text-gray-400 italic">
              Select a file to view its results...
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6 h-full overflow-hidden w-full">
              {/* Old Code */}
              <div className="rounded-xl border border-[#3a3a5a] p-5 flex flex-col overflow-hidden">
                <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-3">
                  Old Code
                </h3>
                <pre className="text-[13px] text-gray-200 font-mono overflow-auto flex-1 rounded-md leading-relaxed">
                  <code className="whitespace-pre-wrap">
                    {loading ? "// Loading..." : fileContent}
                  </code>
                </pre>
              </div>

              {/* New Code */}
              <div className="rounded-xl border border-[#3a3a5a] p-5 flex flex-col overflow-hidden relative">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide">
                    New Code
                  </h3>
                  <button
                    onClick={() =>
                      handleCopy(correctedCode, `${selectedFile.path}-new`)
                    }
                    className="text-xs bg-indigo-500/40 hover:bg-indigo-500/70 px-3 py-1.5 rounded-md text-indigo-100 flex items-center gap-1 transition"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copied === `${selectedFile.path}-new` ? "Copied!" : "Copy"}
                  </button>
                </div>
                <pre className="text-[13px] text-gray-200 font-mono overflow-auto flex-1 rounded-md leading-relaxed">
                  <code className="whitespace-pre-wrap">
                    {loading ? "// AI generating..." : correctedCode}
                  </code>
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
