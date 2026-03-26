import { useRef, useEffect, useState } from "react";

function Task5() {
  const inputRef = useRef();
  const [currentInputState, setCurrentInputState] = useState("");

  useEffect(() => {
    console.log("here", currentInputState);
    inputRef.current = currentInputState;
  }, [currentInputState]);

  return (
    <>
      <input
        type="text"
        ref={inputRef}
        onChange={(e) => {
          setCurrentInputState(e.target.value);
        }}
      />
      <p>Valoarea curenta: {currentInputState}</p>
      <p>Valoarea precedenta: {inputRef.current}</p>
    </>
  );
}

export default Task5;
