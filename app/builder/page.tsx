"use client";
import { useState } from "react";

export default function Builder() {
  const [prompt, setPrompt] = useState(""); // box mein likha text
  const [ideas, setIdeas] = useState<string[]>(["hello"]); // bheje hue ideas ki list

  function handleSend() {
    // aapka logic
    if (prompt.trim() === "") return; // khaali box ho toh kuch mat karo
    setIdeas([...ideas, prompt]);     // purani list + naya idea
    setPrompt("") ;
  }

  return (
    <main className="p-10 max-w-xl mx-auto">
      <input
        className="border rounded-lg p-2 w-full"
        placeholder="Kya banana hai?"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button onClick={handleSend} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg">
        Send
      </button>
      {ideas.map((idea, i) => (
        <p key={i} className="mt-2">{idea}</p>
      ))}
    </main>
  );
}