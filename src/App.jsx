import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-950">
      <div className="bg-blue-900 text-white p-8 rounded-xl shadow-lg w-80 text-center">
        
        <h1 className="text-2xl font-bold mb-4">
          Simple Counter App
        </h1>

        <p className="text-xl mb-6">
          Count: <span className="font-semibold">{count}</span>
        </p>

        <div className="flex justify-between mb-4">
          <button
            onClick={() => setCount(count + 1)}
            className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
          >
            Increment
          </button>

          <button
            onClick={() => setCount(count - 1)}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
          >
            Decrement
          </button>
        </div>

        <button
          onClick={() => setCount(0)}
          className="bg-gray-300 text-black hover:bg-gray-400 px-6 py-2 rounded"
        >
          Reset
        </button>

      </div>
    </div>
  );
}

export default App;
