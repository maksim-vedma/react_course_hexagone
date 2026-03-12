import { useState } from "react";
import { useCount } from "../hooks/useCount";

export const Counter = ({ initial = 0, min = -Infinity, max = Infinity }) => {
  // Logique ==================
  const [show, setShow] = useState(true);

  const {count, setCount, increment } = useCount(initial, min, max);

  const countStyle = count >= 10 ? "text-danger" : "";

  // Vue ==================
  return (
    <div>
      Counter component:
      <div>
        <button onClick={() => setShow(prev => !prev)}>Show/Hide</button>
        <button onClick={() => increment(-5)}>- 5</button>
        <button onClick={() => increment(-1)}>- 1</button>

        {show && 
          <span className={countStyle + " px-3 h3"}>{count}</span>}

        <button onClick={() => increment(+1)}>+ 1</button>
        <button onClick={() => increment(+5)}>+ 5</button>

        <button onClick={() => setCount(initial)}>Reset</button>
      </div>
    </div>
  )
}
