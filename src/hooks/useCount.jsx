import { useState } from "react";

export const useCount = (initialValue, min, max) => {
  const [count, setCount] = useState(initialValue);

  const increment = (value) => {
    setCount((prev) => Math.max(Math.min(prev + value, max), min));
  }

  return {
    count: count,
    setCount: setCount,
    increment: increment,
  }
}
