"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((current) => current + 1);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-fit rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
    >
      Count: {count}
    </button>
  );
}
