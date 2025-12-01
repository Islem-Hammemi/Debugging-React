import React, { useState } from 'react'

export default function Counter(props) {
  // Support both `initialCount` and legacy `start` prop, default to 0.
  const initial = props.initialCount ?? props.start ?? 0
  const [count, setCount] = useState(initial)

  function increment() {
    // Correctly increment by 1 and use functional update to avoid stale closures
    setCount((c) => c + 1)
  }

  function decrement() {
    setCount((c) => c - 1)
  }

  return (
    <div data-testid="counter">
      <h2>Counter</h2>
      <div>Value: <span data-testid="count-value">{count}</span></div>
      <button data-testid="decrement" onClick={decrement}>-</button>
      <button data-testid="increment" onClick={increment}>+</button>
    </div>
  )
}
