import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Anonymous");

  function handleShowName() {
    setName("John Doe")
    alert('hello, my name is ${name}');
  }

  return (
    <div>
      <h2>Count: {count}</h2>
      <h2>Name: {name}</h2>

      <button onClick={handleShowName}>
        Show Name
      </button>

      <button onClick={() => setCount((c) => c + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;