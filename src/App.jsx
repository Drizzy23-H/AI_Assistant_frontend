import { useState } from "react";
import { askAI } from "./services/api";

function App() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async () => {
    const result = await askAI(prompt);
    setResponse(result);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>🤖 AI Code Helper</h1>

      <textarea
        rows="6"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Colle ton code ou pose ta question..."
        style={{ width: "100%" }}
      />

      <button onClick={handleSubmit}>Analyser</button>

      <pre>{response}</pre>
    </div>
  );
}

export default App;
