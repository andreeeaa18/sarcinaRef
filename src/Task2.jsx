import { useRef } from "react";
import { useState } from "react";

function Task2() {
  const renderCount = useRef(0);
  const [input, setInput] = useState(null);

  renderCount.current++;
  return (
    <>
      <h2>Rerandari: {renderCount.current}</h2>
      <input onChange={(e) => setInput(e.target.value)}></input>
      <p>{input}</p>
    </>
  );
}

export default Task2;
