"use client";
import { useState } from "react";

export default function Home() {
  const [following, setFollowing] = useState(false);

  function handleClick() {
    // yahan aapka logic
    setFollowing(!following);

  }

  return (
    <main className="p-10 flex justify-center">
      <div className="border rounded-xl shadow-lg p-6 text-center">
        <h2 className="text-2xl font-bold">Aapka naam</h2>
        <p className="mt-2 text-gray-500">Future app builder</p>
        <button
          onClick={handleClick}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          {following ? "Following" : "Follow"}
        </button>
      </div>
    </main>
  );
}