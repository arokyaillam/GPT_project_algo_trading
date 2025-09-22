import { useEffect, useState } from "react";

function App() {
  const [status, setStatus] = useState("loading...");

  useEffect(() => {
    fetch("http://localhost:4000/health")
      .then((res) => res.json())
      .then((data) => setStatus(data.ok ? "Backend OK ✅" : "Error ❌"))
      .catch(() => setStatus("Error ❌"));
  }, []);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold">{status}</h1>
    </div>
  );
}

export default App;
