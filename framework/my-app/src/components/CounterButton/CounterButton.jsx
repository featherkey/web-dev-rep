import { useState } from "react"

export const CounterButton = () => {
    const [count, setCount] = useState(0)

    let incMyCount = () => {
        setCount(count + 1)
    };

    return <button
          type="button"
          className="counter"
          onClick={incMyCount}
        >
          Накликал: {count}
        </button>
}

