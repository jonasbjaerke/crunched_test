import * as React from "react";
import { useState } from "react";

const App = ({ title }: { title: string }) => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const send = async () => {
    try {
      setOutput("Thinking...");

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await res.json();
      setOutput(data.reply);
    } catch (e: any) {
      setOutput("ERROR: " + e.message);
    }
  };

  return (
    <div style={{ padding: 16, fontFamily: "system-ui" }}>
      <h3>{title}</h3>

      <input
        style={{ width: "100%", marginBottom: 8 }}
        value={input}
        placeholder="Ask something and press Enter"
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && input.trim()) send();
        }}
      />

      <div
        style={{
          whiteSpace: "pre-wrap",
          background: "#f6f6f6",
          padding: 8,
          borderRadius: 4,
        }}
      >
        {output}
      </div>
    </div>
  );
};

export default App;
