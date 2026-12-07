"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [favorited, setFavorited] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={favorited}
      onClick={() => setFavorited((current) => !current)}
      className="mt-4 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
    >
      {favorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}