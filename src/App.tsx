import { useEffect } from "react";
import "./App.css";

function App() {
  useEffect(() => {
    window.location.replace("./maple-pang/index.html");
  }, []);

  return (
    <main className="launch">
      <h1>Maple Pang</h1>
      <p>Loading...</p>
      <a href="./maple-pang/index.html">Start Game</a>
    </main>
  );
}

export default App;
