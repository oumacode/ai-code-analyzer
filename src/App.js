function App() {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="p-10 bg-white rounded-xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          Tailwind is working! 🎉
        </h1>
        <p className="text-gray-700">
          This is a simple Tailwind test component in React.
        </p>
        <button className="mt-5 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
          Test Button
        </button>
      </div>
    </div>
  );
}

export default App;
